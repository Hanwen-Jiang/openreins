package harness

import (
	"context"
	"encoding/base64"
	"encoding/json"
	"fmt"
	"os"
	"path/filepath"
	"sort"
	"strings"
	"sync"
	"time"

	"github.com/Hanwen-Jiang/openreins/internal/protocol"
	"github.com/Hanwen-Jiang/openreins/internal/scope"
	"github.com/Hanwen-Jiang/openreins/internal/workspace"
)

// ActiveRun describes a running or recently completed harness execution.
type ActiveRun struct {
	RunID           string            `json:"run_id"`
	Harness         string            `json:"harness"`
	Scope           string            `json:"scope"`
	RootID          string            `json:"root_id,omitempty"`
	SubPath         string            `json:"sub_path,omitempty"`
	SessionID       string            `json:"session_id"`
	CWD             string            `json:"cwd,omitempty"`
	Status          string            `json:"status"`
	Events          []TranscriptEvent `json:"events"`
	StartedAt       int64             `json:"started_at"`
	PipelineRole    string            `json:"pipeline_role,omitempty"`
	AutoReview      bool              `json:"auto_review,omitempty"`
	ReviewerHarness string            `json:"reviewer_harness,omitempty"`
	OriginHarness   string            `json:"origin_harness,omitempty"`
	OriginSessionID string            `json:"origin_session_id,omitempty"`
	OriginScope     string            `json:"origin_scope,omitempty"`
	LinkedRunID     string            `json:"linked_run_id,omitempty"`
	ReviewDismissed bool              `json:"review_dismissed,omitempty"`
	cancel          func()
}

// DefaultReviewerFor returns the cross-harness reviewer paired with writerHarness.
func DefaultReviewerFor(writerHarness string) string {
	if strings.EqualFold(strings.TrimSpace(writerHarness), "codex") {
		return "claude-code"
	}
	return "codex"
}

// HostAccessor is satisfied by *agent.Daemon without creating a circular package import.
type HostAccessor interface {
	HostInfo() protocol.HostInfo
	Scopes() *scope.Manager
	Emit(method string, params any)
}

// Manager coordinates session discovery, concurrent runs, HITL approvals, and cross-harness Handoff.
type Manager struct {
	host     HostAccessor
	broker   *ApprovalBroker
	adapters map[string]Adapter

	mu      sync.RWMutex
	runs    map[string]*ActiveRun
	runSubs map[string]map[int]func(LiveEvent)
	subSeq  int
}

// NewManager registers all Tier-1 and Tier-2 adapters and initializes the ApprovalBroker.
func NewManager(host HostAccessor) *Manager {
	m := &Manager{
		host:     host,
		broker:   NewApprovalBroker(),
		adapters: make(map[string]Adapter),
		runs:     make(map[string]*ActiveRun),
		runSubs:  make(map[string]map[int]func(LiveEvent)),
	}
	for _, a := range []Adapter{
		NewAntigravityAdapter(),
		NewClaudeAdapter(),
		NewCodexAdapter(),
		NewDSHAdapter(),
		NewOpenCodeAdapter(),
		NewCodeBuddyAdapter(),
		NewTraeAdapter(),
		NewQoderAdapter(),
	} {
		m.adapters[a.ID()] = a
	}
	if host != nil && host.Scopes() != nil {
		go m.CatalogsWithRefresh(false)
	}
	return m
}

// Close stops active runs and the loopback approval broker.
func (m *Manager) Close() {
	m.mu.Lock()
	for _, r := range m.runs {
		if r.cancel != nil {
			r.cancel()
		}
	}
	m.mu.Unlock()
	m.broker.Close()
}

// Broker returns the HITL approval broker.
func (m *Manager) Broker() *ApprovalBroker {
	return m.broker
}

// HostInfo returns the host metadata snapshot (CPU, RAM, GPUs, Roots, Scopes).
func (m *Manager) HostInfo() protocol.HostInfo {
	return m.host.HostInfo()
}

// Scopes returns the configured scope manager for host path translation.
func (m *Manager) Scopes() *scope.Manager {
	return m.host.Scopes()
}

// Catalogs returns discovered per-harness models, permissions, and CLI slash actions.
func (m *Manager) Catalogs() []HarnessCatalog {
	return m.CatalogsWithRefresh(false)
}

// CatalogsWithRefresh returns cached or freshly probed per-harness catalogs.
func (m *Manager) CatalogsWithRefresh(refresh bool) []HarnessCatalog {
	return BuildCatalogsCached(m.host.Scopes(), refresh)
}

// Quotas returns cached or freshly probed per-harness quota/rate-limit snapshots.
func (m *Manager) Quotas(ctx context.Context, harnessID, sessionID string, refresh bool) []HarnessQuota {
	return CollectQuotasCached(ctx, m.host.Scopes(), harnessID, sessionID, refresh)
}

// SubscribeRun attaches a live event listener for a specific runID, replays prior non-user events, and returns an unsubscribe closure.
func (m *Manager) SubscribeRun(runID string, fn func(LiveEvent)) func() {
	m.mu.Lock()
	m.subSeq++
	id := m.subSeq
	if m.runSubs[runID] == nil {
		m.runSubs[runID] = make(map[int]func(LiveEvent))
	}
	m.runSubs[runID][id] = fn
	var snapshot []LiveEvent
	if r, ok := m.runs[runID]; ok {
		for _, tev := range r.Events {
			if tev.Kind == "user" {
				continue
			}
			snapshot = append(snapshot, LiveEvent{
				RunID:           r.RunID,
				Harness:         r.Harness,
				Scope:           r.Scope,
				SessionID:       r.SessionID,
				Event:           tev,
				PipelineRole:    r.PipelineRole,
				AutoReview:      r.AutoReview,
				ReviewerHarness: r.ReviewerHarness,
				OriginHarness:   r.OriginHarness,
				OriginSessionID: r.OriginSessionID,
				OriginScope:     r.OriginScope,
				LinkedRunID:     r.LinkedRunID,
				ReviewDismissed: r.ReviewDismissed,
			})
		}
		if r.Status == "completed" || r.Status == "cancelled" || r.Status == "error" {
			snapshot = append(snapshot, LiveEvent{
				RunID:           r.RunID,
				Harness:         r.Harness,
				Scope:           r.Scope,
				SessionID:       r.SessionID,
				Status:          r.Status,
				PipelineRole:    r.PipelineRole,
				AutoReview:      r.AutoReview,
				ReviewerHarness: r.ReviewerHarness,
				OriginHarness:   r.OriginHarness,
				OriginSessionID: r.OriginSessionID,
				OriginScope:     r.OriginScope,
				LinkedRunID:     r.LinkedRunID,
				ReviewDismissed: r.ReviewDismissed,
			})
		}
	}
	m.mu.Unlock()
	for _, ev := range snapshot {
		fn(ev)
	}
	return func() {
		m.mu.Lock()
		if subs := m.runSubs[runID]; subs != nil {
			delete(subs, id)
			if len(subs) == 0 {
				delete(m.runSubs, runID)
			}
		}
		m.mu.Unlock()
	}
}

// ListSessions discovers sessions across one or all harnesses.
func (m *Manager) ListSessions(ctx context.Context, harnessFilter string, limit int) ([]SessionSummary, error) {
	if limit <= 0 {
		limit = 120
	} else if limit > 300 {
		limit = 300
	}
	sc := m.host.Scopes()
	if harnessFilter != "" {
		a, ok := m.adapters[harnessFilter]
		if !ok {
			return nil, fmt.Errorf("unknown harness %q", harnessFilter)
		}
		return a.ListSessions(ctx, sc, limit)
	}

	var mu sync.Mutex
	var wg sync.WaitGroup
	var all []SessionSummary
	perAdapter := 40
	for _, a := range m.adapters {
		wg.Add(1)
		go func(ad Adapter) {
			defer wg.Done()
			items, err := ad.ListSessions(ctx, sc, perAdapter)
			if err != nil || len(items) == 0 {
				return
			}
			mu.Lock()
			all = append(all, items...)
			mu.Unlock()
		}(a)
	}
	wg.Wait()

	sort.Slice(all, func(i, j int) bool { return all[i].UpdatedAt > all[j].UpdatedAt })
	if len(all) > limit {
		all = all[:limit]
	}
	return all, nil
}

// GetTranscript loads normalized transcript events for a session.
func (m *Manager) GetTranscript(ctx context.Context, harnessID, scopeName, sessionID string) ([]TranscriptEvent, error) {
	a, ok := m.adapters[harnessID]
	if !ok {
		return nil, fmt.Errorf("unknown harness %q", harnessID)
	}
	return a.GetTranscript(ctx, m.host.Scopes(), scopeName, sessionID)
}

// GetRun returns a thread-safe snapshot of a single run by runID.
func (m *Manager) GetRun(runID string) (*ActiveRun, bool) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	r, ok := m.runs[runID]
	if !ok {
		return nil, false
	}
	cp := *r
	cp.Events = append([]TranscriptEvent(nil), r.Events...)
	return &cp, true
}

func (m *Manager) resolveSessionPrefix(ctx context.Context, harnessID, rawID string) string {
	rawID = strings.TrimSpace(rawID)
	if rawID == "" || len(rawID) >= 32 {
		return rawID
	}
	sessions, err := m.ListSessions(ctx, harnessID, 80)
	if err != nil {
		return rawID
	}
	low := strings.ToLower(rawID)
	for _, s := range sessions {
		if s.ID == rawID {
			return s.ID
		}
	}
	for _, s := range sessions {
		if strings.HasPrefix(strings.ToLower(s.ID), low) {
			return s.ID
		}
	}
	return rawID
}

// StartRun launches a new or resumed harness run in parallel with any existing runs.
func (m *Manager) StartRun(ctx context.Context, req RunRequest) (*ActiveRun, error) {
	a, ok := m.adapters[req.Harness]
	if !ok {
		return nil, fmt.Errorf("unknown harness %q", req.Harness)
	}
	if strings.TrimSpace(req.Prompt) == "" && len(req.Attachments) == 0 {
		return nil, fmt.Errorf("prompt or attachment is required")
	}
	req.SessionID = m.resolveSessionPrefix(ctx, req.Harness, req.SessionID)
	if req.Prompt != "" {
		cleanP, pipeFlag := parsePipelineAndWorkflowPrompt(req.Prompt)
		req.Prompt = cleanP
		if pipeFlag {
			req.AutoReview = true
		}
	}
	if req.RunID == "" {
		req.RunID = "run_" + randHex(6)
	}
	if req.Scope == "" {
		req.Scope = m.host.Scopes().DefaultScope()
	}
	if req.AutoReview && req.PipelineRole == "" {
		req.PipelineRole = "writer"
		if strings.TrimSpace(req.ReviewerHarness) == "" {
			req.ReviewerHarness = DefaultReviewerFor(req.Harness)
		}
	}

	// Stage uploaded attachments and @file mentions for the harness prompt
	if len(req.Attachments) > 0 {
		stagedLines := stageRunAttachments(req.RunID, req.Scope, m.host.Scopes(), req.Attachments)
		if len(stagedLines) > 0 {
			prefix := "Attached context:\n" + strings.Join(stagedLines, "\n")
			if strings.TrimSpace(req.Prompt) != "" {
				req.Prompt = prefix + "\n\n" + strings.TrimSpace(req.Prompt)
			} else {
				req.Prompt = prefix + "\n\nPlease inspect the attached context."
			}
		}
	}

	info := m.host.HostInfo()
	var hostCwd string
	readOnly := false
	if req.RootID != "" {
		root, err := workspace.FindRoot(info.Roots, req.RootID)
		if err != nil {
			return nil, err
		}
		abs, err := workspace.CheckAccess(root, req.SubPath, false, false)
		if err != nil {
			return nil, err
		}
		hostCwd = abs
		readOnly = root.Mode != protocol.RootModeRW
	} else if len(info.Roots) > 0 {
		hostCwd = info.Roots[0].Path
		readOnly = info.Roots[0].Mode != protocol.RootModeRW
	}

	if req.Scope == "" {
		req.Scope = m.host.Scopes().DefaultScope()
	}

	run := &ActiveRun{
		RunID:           req.RunID,
		Harness:         req.Harness,
		Scope:           req.Scope,
		RootID:          req.RootID,
		SubPath:         req.SubPath,
		SessionID:       req.SessionID,
		CWD:             hostCwd,
		Status:          "running",
		PipelineRole:    req.PipelineRole,
		AutoReview:      req.AutoReview,
		ReviewerHarness: req.ReviewerHarness,
		OriginHarness:   req.OriginHarness,
		OriginSessionID: req.OriginSessionID,
		OriginScope:     req.OriginScope,
		Events: []TranscriptEvent{{
			Index:     0,
			Kind:      "user",
			Content:   req.Prompt,
			Timestamp: time.Now().Unix(),
		}},
		StartedAt: time.Now().Unix(),
	}
	m.mu.Lock()
	m.runs[run.RunID] = run
	m.mu.Unlock()

	var reviewOnce sync.Once
	emit := func(ev LiveEvent) {
		m.mu.Lock()
		var linked string
		var dismissed bool
		if r, ok := m.runs[req.RunID]; ok {
			if ev.SessionID != "" {
				r.SessionID = ev.SessionID
			}
			if ev.Status != "" {
				r.Status = ev.Status
			}
			if ev.Event.Kind == "user" && len(r.Events) > 0 && r.Events[len(r.Events)-1].Kind == "user" {
				m.mu.Unlock()
				return
			}
			if ev.Event.Kind != "" {
				ev.Event.Index = len(r.Events)
				r.Events = append(r.Events, ev.Event)
			}
			linked = r.LinkedRunID
			dismissed = r.ReviewDismissed
		}
		ev.PipelineRole = req.PipelineRole
		ev.AutoReview = req.AutoReview
		ev.ReviewerHarness = req.ReviewerHarness
		ev.OriginHarness = req.OriginHarness
		ev.OriginSessionID = req.OriginSessionID
		ev.OriginScope = req.OriginScope
		if ev.CWD == "" {
			ev.CWD = hostCwd
		}
		if ev.LinkedRunID == "" {
			ev.LinkedRunID = linked
		}
		if !ev.ReviewDismissed {
			ev.ReviewDismissed = dismissed
		}
		var subs []func(LiveEvent)
		if subMap := m.runSubs[req.RunID]; len(subMap) > 0 {
			subs = make([]func(LiveEvent), 0, len(subMap))
			for _, fn := range subMap {
				subs = append(subs, fn)
			}
		}
		m.mu.Unlock()
		for _, fn := range subs {
			fn(ev)
		}
		m.host.Emit("harness.event", ev)
		if req.AutoReview && req.PipelineRole == "writer" && ev.Status == "completed" {
			reviewOnce.Do(func() {
				go m.launchStage2Review(req, run.RunID)
			})
		}
	}

	// Emit initial user message event
	m.host.Emit("harness.event", LiveEvent{
		RunID:           run.RunID,
		Harness:         req.Harness,
		Scope:           req.Scope,
		SessionID:       run.SessionID,
		CWD:             hostCwd,
		Status:          "running",
		Event:           run.Events[0],
		PipelineRole:    run.PipelineRole,
		AutoReview:      run.AutoReview,
		ReviewerHarness: run.ReviewerHarness,
		OriginHarness:   run.OriginHarness,
		OriginSessionID: run.OriginSessionID,
		OriginScope:     run.OriginScope,
	})

	sessID, cancel, err := a.StartRun(context.Background(), m.host.Scopes(), hostCwd, readOnly, req, m.broker, emit)
	if err != nil {
		m.mu.Lock()
		run.Status = "error"
		m.mu.Unlock()
		return nil, err
	}
	m.mu.Lock()
	if sessID != "" {
		run.SessionID = sessID
	}
	run.cancel = cancel
	m.mu.Unlock()
	if sessID != "" && sessID != req.SessionID {
		m.host.Emit("harness.event", LiveEvent{
			RunID:           run.RunID,
			Harness:         req.Harness,
			Scope:           req.Scope,
			SessionID:       sessID,
			CWD:             hostCwd,
			Status:          "running",
			PipelineRole:    run.PipelineRole,
			AutoReview:      run.AutoReview,
			ReviewerHarness: run.ReviewerHarness,
			OriginHarness:   run.OriginHarness,
			OriginSessionID: run.OriginSessionID,
			OriginScope:     run.OriginScope,
		})
	}
	return run, nil
}

// CancelRun cancels a running harness execution.
func (m *Manager) CancelRun(runID string) bool {
	m.mu.Lock()
	r, ok := m.runs[runID]
	var cancel func()
	if ok {
		cancel = r.cancel
		r.Status = "cancelled"
	}
	m.mu.Unlock()
	if cancel != nil {
		cancel()
	}
	return ok
}

// ActiveRuns returns active and recent runs in this daemon process.
func (m *Manager) ActiveRuns() []*ActiveRun {
	m.mu.RLock()
	defer m.mu.RUnlock()
	out := make([]*ActiveRun, 0, len(m.runs))
	for _, r := range m.runs {
		cp := *r
		cp.Events = append([]TranscriptEvent(nil), r.Events...)
		out = append(out, &cp)
	}
	sort.Slice(out, func(i, j int) bool { return out[i].StartedAt > out[j].StartedAt })
	return out
}

// Handoff builds a structured context + git diff packet from source session and starts a run on target harness.
func (m *Manager) Handoff(ctx context.Context, req HandoffRequest) (*ActiveRun, error) {
	req.SourceSessionID = m.resolveSessionPrefix(ctx, req.SourceHarness, req.SourceSessionID)
	var transcript []TranscriptEvent
	if req.SourceHarness != "" && req.SourceSessionID != "" {
		transcript, _ = m.GetTranscript(ctx, req.SourceHarness, req.SourceScope, req.SourceSessionID)
	}
	var gitSt workspace.GitStatus
	var gitDiff string
	if req.RootID != "" {
		if root, err := workspace.FindRoot(m.host.HostInfo().Roots, req.RootID); err == nil {
			gitSt, _ = workspace.GitRepoStatus(ctx, root, req.SubPath)
			if gitSt.IsRepo {
				gitDiff, _ = workspace.GitDiff(ctx, root, req.SubPath, "", false)
			}
		}
	}
	prompt := ComposeHandoffPrompt(req, transcript, gitSt, gitDiff)
	origH := firstNonEmpty(req.OriginHarness, req.SourceHarness)
	origSID := firstNonEmpty(req.OriginSessionID, req.SourceSessionID)
	origSc := firstNonEmpty(req.OriginScope, req.SourceScope)
	runReq := RunRequest{
		Harness:         req.TargetHarness,
		Scope:           req.TargetScope,
		RootID:          req.RootID,
		SubPath:         req.SubPath,
		Prompt:          prompt,
		Model:           req.Model,
		OriginHarness:   origH,
		OriginSessionID: origSID,
		OriginScope:     origSc,
	}
	if req.Mode == "review" {
		runReq.PermissionMode = "plan"
		runReq.PipelineRole = "reviewer"
	}
	return m.StartRun(ctx, runReq)
}

func (m *Manager) emitStatusUpdate(runID string, linkedRunID string, dismissed bool, msg string) {
	m.mu.Lock()
	r, ok := m.runs[runID]
	if !ok {
		m.mu.Unlock()
		return
	}
	if linkedRunID != "" {
		r.LinkedRunID = linkedRunID
	}
	if dismissed {
		r.ReviewDismissed = true
	}
	stEv := TranscriptEvent{
		Index:     len(r.Events),
		Kind:      "status",
		Content:   msg,
		Timestamp: time.Now().Unix(),
	}
	r.Events = append(r.Events, stEv)
	ev := LiveEvent{
		RunID:           r.RunID,
		Harness:         r.Harness,
		Scope:           r.Scope,
		SessionID:       r.SessionID,
		Status:          r.Status,
		Event:           stEv,
		PipelineRole:    r.PipelineRole,
		AutoReview:      r.AutoReview,
		ReviewerHarness: r.ReviewerHarness,
		OriginHarness:   r.OriginHarness,
		OriginSessionID: r.OriginSessionID,
		OriginScope:     r.OriginScope,
		LinkedRunID:     r.LinkedRunID,
		ReviewDismissed: r.ReviewDismissed,
	}
	var subs []func(LiveEvent)
	if subMap := m.runSubs[runID]; len(subMap) > 0 {
		subs = make([]func(LiveEvent), 0, len(subMap))
		for _, fn := range subMap {
			subs = append(subs, fn)
		}
	}
	m.mu.Unlock()
	for _, fn := range subs {
		fn(ev)
	}
	m.host.Emit("harness.event", ev)
}

func (m *Manager) launchStage2Review(writerReq RunRequest, writerRunID string) {
	writerSessionID := writerReq.SessionID
	if wr, ok := m.GetRun(writerRunID); ok && wr.SessionID != "" {
		writerSessionID = wr.SessionID
	}
	reviewerH := firstNonEmpty(writerReq.ReviewerHarness, DefaultReviewerFor(writerReq.Harness))
	reviewerScope := m.host.Scopes().DefaultScope()
	ctx, cancel := context.WithTimeout(context.Background(), 2*time.Minute)
	defer cancel()
	revRun, err := m.Handoff(ctx, HandoffRequest{
		SourceHarness:   writerReq.Harness,
		SourceSessionID: writerSessionID,
		SourceScope:     writerReq.Scope,
		TargetHarness:   reviewerH,
		TargetScope:     reviewerScope,
		RootID:          writerReq.RootID,
		SubPath:         writerReq.SubPath,
		Mode:            "review",
		OriginHarness:   writerReq.Harness,
		OriginSessionID: writerSessionID,
		OriginScope:     writerReq.Scope,
	})
	if err != nil {
		m.emitStatusUpdate(writerRunID, "", false, fmt.Sprintf("Auto-Review launch failed (%s): %v", reviewerH, err))
		return
	}
	m.emitStatusUpdate(writerRunID, revRun.RunID, false, fmt.Sprintf("Stage 2 Auto-Review started with %s (%s)", reviewerH, revRun.RunID))
}

// ApplyReviewFix injects review findings back into the original writer session for 1-click remediation.
func (m *Manager) ApplyReviewFix(ctx context.Context, req ReviewFixRequest) (*ActiveRun, error) {
	var revReviewer string
	if req.ReviewRunID != "" {
		if revRun, ok := m.GetRun(req.ReviewRunID); ok {
			revReviewer = revRun.Harness
			if req.WriterHarness == "" {
				req.WriterHarness = revRun.OriginHarness
			}
			if req.WriterSessionID == "" {
				req.WriterSessionID = revRun.OriginSessionID
			}
			if req.WriterScope == "" {
				req.WriterScope = revRun.OriginScope
			}
			if req.RootID == "" {
				req.RootID = revRun.RootID
			}
			if req.SubPath == "" {
				req.SubPath = revRun.SubPath
			}
			if strings.TrimSpace(req.ReviewText) == "" {
				var parts []string
				for _, ev := range revRun.Events {
					if ev.Kind == "assistant_text" && strings.TrimSpace(ev.Content) != "" {
						parts = append(parts, strings.TrimSpace(ev.Content))
					}
				}
				req.ReviewText = strings.Join(parts, "\n\n")
			}
		}
	}
	if strings.TrimSpace(req.WriterHarness) == "" {
		return nil, fmt.Errorf("writer_harness is required")
	}
	if strings.TrimSpace(req.ReviewText) == "" {
		return nil, fmt.Errorf("review_text is empty")
	}
	var sb strings.Builder
	sb.WriteString("<CROSS_HARNESS_REVIEW_FEEDBACK>\n")
	sb.WriteString(strings.TrimSpace(req.ReviewText))
	sb.WriteString("\n</CROSS_HARNESS_REVIEW_FEEDBACK>\n\n")
	sb.WriteString("Please address all valid issues identified in the cross-harness review above, run tests/build to verify your fixes, and summarize what changed.")
	if strings.TrimSpace(req.ExtraNote) != "" {
		sb.WriteString("\n\nAdditional user guidance: " + strings.TrimSpace(req.ExtraNote))
	}
	fixRun, err := m.StartRun(ctx, RunRequest{
		Harness:         req.WriterHarness,
		Scope:           req.WriterScope,
		RootID:          req.RootID,
		SubPath:         req.SubPath,
		SessionID:       req.WriterSessionID,
		Prompt:          sb.String(),
		Model:           req.Model,
		Effort:          req.Effort,
		PipelineRole:    "fixer",
		OriginHarness:   revReviewer,
		OriginSessionID: req.ReviewRunID,
	})
	if err == nil && req.ReviewRunID != "" {
		m.emitStatusUpdate(req.ReviewRunID, fixRun.RunID, false, fmt.Sprintf("Sent findings to %s for fixing (%s)", req.WriterHarness, fixRun.RunID))
	}
	return fixRun, err
}

// DismissReview marks a review run as dismissed/accepted by the user.
func (m *Manager) DismissReview(reviewRunID string) bool {
	if _, ok := m.GetRun(reviewRunID); !ok {
		return false
	}
	m.emitStatusUpdate(reviewRunID, "", true, "Review dismissed by user.")
	return true
}

// ComposeHandoffPrompt assembles a clean cross-harness Handoff prompt containing history digest and Git diff.
func ComposeHandoffPrompt(req HandoffRequest, transcript []TranscriptEvent, gitSt workspace.GitStatus, gitDiff string) string {
	var sb strings.Builder
	sb.WriteString("<HANDOFF_CONTEXT>\n")
	fmt.Fprintf(&sb, "- Source Harness: %s (session: %s)\n", req.SourceHarness, req.SourceSessionID)
	fmt.Fprintf(&sb, "- Target Mode: %s\n", firstNonEmpty(req.Mode, "continue"))
	if gitSt.IsRepo {
		fmt.Fprintf(&sb, "- Git Branch: %s (%s), staged=%d, unstaged=%d, untracked=%d\n",
			gitSt.Branch, truncateStr(gitSt.Head, 12), len(gitSt.Staged), len(gitSt.Unstaged), len(gitSt.Untracked))
	}
	sb.WriteString("\n### Recent Conversation Digest\n")
	start := 0
	if len(transcript) > 10 {
		start = len(transcript) - 10
	}
	for _, ev := range transcript[start:] {
		switch ev.Kind {
		case "user":
			fmt.Fprintf(&sb, "- **User**: %s\n", truncateStr(strings.ReplaceAll(ev.Content, "\n", " "), 300))
		case "assistant_text":
			fmt.Fprintf(&sb, "- **Assistant**: %s\n", truncateStr(strings.ReplaceAll(ev.Content, "\n", " "), 500))
		case "tool_call":
			if ev.ToolName != "" && ev.ToolName != "tool_result" {
				fmt.Fprintf(&sb, "- **Tool**: `%s` %s\n", ev.ToolName, truncateStr(ev.ToolArgs, 140))
			}
		}
	}
	if strings.TrimSpace(gitDiff) != "" {
		sb.WriteString("\n### Working Tree Unified Diff (truncated to 12 KiB)\n```diff\n")
		sb.WriteString(truncateStr(gitDiff, 12288))
		sb.WriteString("\n```\n")
	}
	sb.WriteString("</HANDOFF_CONTEXT>\n\n")
	if req.Mode == "review" {
		sb.WriteString("Please perform a strict, read-only code & architecture review of the handoff context and git diff above.\n" +
			"Format your review concisely using:\n" +
			"### Verdict\n`PASS` or `CHANGES_REQUESTED`\n" +
			"### Findings\nBullet each concrete bug, edge case, or missing verification with `[P1]` / `[P2]` / `[P3]` and `file:line`.\n" +
			"### Verification\nList checks that pass or still need to run.\n\n")
	}
	if strings.TrimSpace(req.Instruction) != "" {
		sb.WriteString(strings.TrimSpace(req.Instruction))
	} else {
		sb.WriteString("Please continue from the handoff context above.")
	}
	return sb.String()
}

func stageRunAttachments(runID, scopeName string, scopes *scope.Manager, atts []PromptAttachment) []string {
	var lines []string
	var stageDir string
	seenB64 := make(map[string]bool, len(atts))
	usedNames := make(map[string]int, len(atts))
	for _, att := range atts {
		if rel := strings.TrimSpace(att.RelPath); rel != "" {
			lines = append(lines, "- Workspace reference: @"+rel)
			continue
		}
		if strings.TrimSpace(att.DataB64) == "" {
			continue
		}
		b64 := strings.TrimSpace(att.DataB64)
		if seenB64[b64] {
			continue
		}
		seenB64[b64] = true
		if comma := strings.Index(b64, ","); comma > 0 && strings.HasPrefix(b64[:comma], "data:") {
			b64 = b64[comma+1:]
		}
		raw, err := base64.StdEncoding.DecodeString(b64)
		if err != nil || len(raw) == 0 {
			continue
		}
		if stageDir == "" {
			stageDir = filepath.Join(os.TempDir(), "openreins-uploads", filepath.Base(runID))
			if merr := os.MkdirAll(stageDir, 0o700); merr != nil {
				continue
			}
		}
		safeName := filepath.Base(strings.TrimSpace(att.Name))
		if safeName == "" || safeName == "." || safeName == ".." {
			safeName = "attachment-" + randHex(3)
		}
		usedNames[safeName]++
		if usedNames[safeName] > 1 {
			ext := filepath.Ext(safeName)
			stem := strings.TrimSuffix(safeName, ext)
			safeName = fmt.Sprintf("%s-%d%s", stem, usedNames[safeName], ext)
		}
		dst := filepath.Join(stageDir, safeName)
		if werr := os.WriteFile(dst, raw, 0o600); werr != nil {
			continue
		}
		disp := dst
		if scopes != nil {
			disp = scopes.TranslateForScope(dst, scopeName)
		}
		if strings.HasPrefix(strings.ToLower(strings.TrimSpace(att.MimeType)), "image/") {
			lines = append(lines, fmt.Sprintf("- Attached image (%s, %s): %s (use read_file on this path to view the image)", safeName, att.MimeType, disp))
		} else {
			lines = append(lines, fmt.Sprintf("- Staged file (%s): %s", safeName, disp))
		}
	}
	return lines
}

// HandleRPC processes harness.* JSON-RPC 2.0 requests registered on agent.Daemon.
func (m *Manager) HandleRPC(ctx context.Context, method string, params json.RawMessage) (any, *protocol.RPCError, bool) {
	switch method {
	case "harness.catalog":
		var p struct {
			Refresh bool `json:"refresh"`
		}
		_ = json.Unmarshal(params, &p)
		return map[string]any{"catalogs": m.CatalogsWithRefresh(p.Refresh)}, nil, true

	case "harness.quota":
		var p struct {
			Harness   string `json:"harness"`
			SessionID string `json:"session_id"`
			Refresh   bool   `json:"refresh"`
		}
		_ = json.Unmarshal(params, &p)
		return map[string]any{"quotas": m.Quotas(ctx, p.Harness, p.SessionID, p.Refresh)}, nil, true

	case "harness.sessions":
		var p struct {
			Harness string `json:"harness"`
			Limit   int    `json:"limit"`
		}
		_ = json.Unmarshal(params, &p)
		list, err := m.ListSessions(ctx, p.Harness, p.Limit)
		if err != nil {
			return nil, protocol.NewRPCError(protocol.CodeHarnessError, err.Error()), true
		}
		return map[string]any{"sessions": list}, nil, true

	case "harness.transcript":
		var p struct {
			Harness     string `json:"harness"`
			Scope       string `json:"scope"`
			SessionID   string `json:"session_id"`
			Limit       int    `json:"limit"`
			BeforeIndex *int   `json:"before_index"`
		}
		if err := json.Unmarshal(params, &p); err != nil || p.Harness == "" || p.SessionID == "" {
			return nil, protocol.NewRPCError(protocol.CodeInvalidParams, "harness and session_id are required"), true
		}
		evs, err := m.GetTranscript(ctx, p.Harness, p.Scope, p.SessionID)
		if err != nil {
			return nil, protocol.NewRPCError(protocol.CodeHarnessError, err.Error()), true
		}
		page, total, hasMore, nextBefore := paginateTranscriptForRPC(evs, p.Limit, p.BeforeIndex)
		return map[string]any{
			"events":      page,
			"total":       total,
			"has_more":    hasMore,
			"next_before": nextBefore,
		}, nil, true

	case "harness.run":
		var req RunRequest
		if err := json.Unmarshal(params, &req); err != nil || req.Harness == "" || (strings.TrimSpace(req.Prompt) == "" && len(req.Attachments) == 0) {
			return nil, protocol.NewRPCError(protocol.CodeInvalidParams, "harness and prompt or attachments are required"), true
		}
		run, err := m.StartRun(ctx, req)
		if err != nil {
			return nil, protocol.NewRPCError(protocol.CodeHarnessError, err.Error()), true
		}
		return map[string]any{"run": run}, nil, true

	case "harness.approve":
		var p struct {
			ApprovalID string            `json:"approval_id"`
			Approved   bool              `json:"approved"`
			Note       string            `json:"note"`
			Answers    map[string]string `json:"answers,omitempty"`
		}
		if err := json.Unmarshal(params, &p); err != nil || p.ApprovalID == "" {
			return nil, protocol.NewRPCError(protocol.CodeInvalidParams, "approval_id is required"), true
		}
		_, found := m.broker.ResolveWithAnswers(p.ApprovalID, p.Approved, p.Note, p.Answers)
		return map[string]any{"ok": true, "resolved": found}, nil, true

	case "harness.cancel":
		var p struct {
			RunID string `json:"run_id"`
		}
		if err := json.Unmarshal(params, &p); err != nil || p.RunID == "" {
			return nil, protocol.NewRPCError(protocol.CodeInvalidParams, "run_id is required"), true
		}
		return map[string]any{"cancelled": m.CancelRun(p.RunID)}, nil, true

	case "harness.active_runs":
		return map[string]any{
			"runs":      m.ActiveRuns(),
			"approvals": m.broker.ListPending(),
		}, nil, true

	case "harness.handoff":
		var req HandoffRequest
		if err := json.Unmarshal(params, &req); err != nil || req.TargetHarness == "" {
			return nil, protocol.NewRPCError(protocol.CodeInvalidParams, "target_harness is required"), true
		}
		run, err := m.Handoff(ctx, req)
		if err != nil {
			return nil, protocol.NewRPCError(protocol.CodeHarnessError, err.Error()), true
		}
		return map[string]any{"run": run}, nil, true

	case "harness.apply_review_fix":
		var req ReviewFixRequest
		if err := json.Unmarshal(params, &req); err != nil {
			return nil, protocol.NewRPCError(protocol.CodeInvalidParams, err.Error()), true
		}
		fixRun, err := m.ApplyReviewFix(ctx, req)
		if err != nil {
			return nil, protocol.NewRPCError(protocol.CodeHarnessError, err.Error()), true
		}
		return map[string]any{"run": fixRun}, nil, true

	case "harness.dismiss_review":
		var p struct {
			ReviewRunID string `json:"review_run_id"`
		}
		if err := json.Unmarshal(params, &p); err != nil || p.ReviewRunID == "" {
			return nil, protocol.NewRPCError(protocol.CodeInvalidParams, "review_run_id is required"), true
		}
		return map[string]any{"ok": m.DismissReview(p.ReviewRunID)}, nil, true
	}
	return nil, nil, false
}

func parsePipelineAndWorkflowPrompt(prompt string) (string, bool) {
	trimmed := strings.TrimSpace(prompt)
	low := strings.ToLower(trimmed)
	autoRev := false
	for _, pfx := range []string{"/pipeline", "/pipe"} {
		if low == pfx {
			trimmed = ""
			autoRev = true
			break
		}
		if strings.HasPrefix(low, pfx+" ") || strings.HasPrefix(low, pfx+"\n") || strings.HasPrefix(low, pfx+"\t") {
			trimmed = strings.TrimSpace(trimmed[len(pfx):])
			autoRev = true
			break
		}
	}
	return expandSlashWorkflowPrompt(trimmed), autoRev
}

func expandSlashWorkflowPrompt(prompt string) string {
	trimmed := strings.TrimSpace(prompt)
	low := strings.ToLower(trimmed)
	if low == "/grill-me" || strings.HasPrefix(low, "/grill-me ") || strings.HasPrefix(low, "/grill-me\n") || strings.HasPrefix(low, "/grill-me\t") {
		rest := strings.TrimSpace(trimmed[len("/grill-me"):])
		if rest == "" {
			rest = "the current project or task in this workspace"
		}
		return fmt.Sprintf(`/grill-me
[Interactive Design Interview Mode (/grill-me)]
Before writing implementation code, interview the user step-by-step to resolve ambiguities, design decisions, and edge cases for: %s
- Ask 1 to 3 concise, high-impact questions per round.
- Use your question mechanism (structured question tool in CLI harnesses, or <OPENREINS_QUESTIONS> JSON block if instructed by <OPENREINS_REMOTE_PROTOCOL>) with concrete options (putting (Recommended) first).
- Wait for the user's response after each round until design alignment is complete.`, rest)
	}
	return prompt
}

const maxTranscriptRPCPayloadBytes = 650 * 1024

func paginateTranscriptForRPC(evs []TranscriptEvent, limit int, beforeIdx *int) (page []TranscriptEvent, total int, hasMore bool, nextBefore int) {
	total = len(evs)
	if total == 0 {
		return []TranscriptEvent{}, 0, false, 0
	}
	for i := range evs {
		evs[i].Index = i
	}
	end := total
	if beforeIdx != nil && *beforeIdx >= 0 && *beforeIdx < end {
		end = *beforeIdx
	}
	if end == 0 {
		return []TranscriptEvent{}, total, false, 0
	}
	if limit <= 0 {
		limit = 220
	} else if limit > 400 {
		limit = 400
	}
	start := 0
	if end > limit {
		start = end - limit
	}
	page = make([]TranscriptEvent, end-start)
	for i := start; i < end; i++ {
		ev := evs[i]
		if len(ev.ToolArgs) > 1200 {
			ev.ToolArgs = truncateStr(ev.ToolArgs, 1200)
		}
		if len(ev.ToolOutput) > 2400 {
			ev.ToolOutput = truncateStr(ev.ToolOutput, 2400)
		}
		if len(ev.Content) > 32000 {
			ev.Content = truncateStr(ev.Content, 32000)
		}
		page[i-start] = ev
	}
	for len(page) > 1 {
		b, err := json.Marshal(page)
		if err != nil || len(b) <= maxTranscriptRPCPayloadBytes {
			break
		}
		drop := len(page) / 4
		if drop < 1 {
			drop = 1
		}
		page = page[drop:]
		start += drop
	}
	return page, total, start > 0, start
}
