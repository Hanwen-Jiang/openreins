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
	RunID     string            `json:"run_id"`
	Harness   string            `json:"harness"`
	Scope     string            `json:"scope"`
	RootID    string            `json:"root_id,omitempty"`
	SessionID string            `json:"session_id"`
	Status    string            `json:"status"`
	Events    []TranscriptEvent `json:"events"`
	StartedAt int64             `json:"started_at"`
	cancel    func()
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

// Catalogs returns discovered per-harness models, permissions, and CLI slash actions.
func (m *Manager) Catalogs() []HarnessCatalog {
	return BuildCatalogs(m.host.Scopes())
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
				RunID:     r.RunID,
				Harness:   r.Harness,
				Scope:     r.Scope,
				SessionID: r.SessionID,
				Event:     tev,
			})
		}
		if r.Status == "completed" || r.Status == "cancelled" || r.Status == "error" {
			snapshot = append(snapshot, LiveEvent{
				RunID:     r.RunID,
				Harness:   r.Harness,
				Scope:     r.Scope,
				SessionID: r.SessionID,
				Status:    r.Status,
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
		req.Prompt = expandSlashWorkflowPrompt(req.Prompt)
	}
	if req.RunID == "" {
		req.RunID = "run_" + randHex(6)
	}
	if req.Scope == "" {
		req.Scope = m.host.Scopes().DefaultScope()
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
		RunID:     req.RunID,
		Harness:   req.Harness,
		Scope:     req.Scope,
		RootID:    req.RootID,
		SessionID: req.SessionID,
		Status:    "running",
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

	emit := func(ev LiveEvent) {
		m.mu.Lock()
		if r, ok := m.runs[req.RunID]; ok {
			if ev.SessionID != "" {
				r.SessionID = ev.SessionID
			}
			if ev.Status != "" {
				r.Status = ev.Status
			}
			if ev.Event.Kind != "" {
				ev.Event.Index = len(r.Events)
				r.Events = append(r.Events, ev.Event)
			}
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
	}

	// Emit initial user message event
	m.host.Emit("harness.event", LiveEvent{
		RunID:     run.RunID,
		Harness:   req.Harness,
		Scope:     req.Scope,
		SessionID: run.SessionID,
		Status:    "running",
		Event:     run.Events[0],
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
	return m.StartRun(ctx, RunRequest{
		Harness: req.TargetHarness,
		Scope:   req.TargetScope,
		RootID:  req.RootID,
		SubPath: req.SubPath,
		Prompt:  prompt,
		Model:   req.Model,
	})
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
		sb.WriteString("Please perform a thorough code & architecture review of the handoff context and git diff above.\n\n")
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
	for _, att := range atts {
		if rel := strings.TrimSpace(att.RelPath); rel != "" {
			lines = append(lines, "- Workspace reference: @"+rel)
			continue
		}
		if strings.TrimSpace(att.DataB64) == "" {
			continue
		}
		b64 := strings.TrimSpace(att.DataB64)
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
		return map[string]any{"catalogs": BuildCatalogs(m.host.Scopes())}, nil, true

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
			Harness   string `json:"harness"`
			Scope     string `json:"scope"`
			SessionID string `json:"session_id"`
		}
		if err := json.Unmarshal(params, &p); err != nil || p.Harness == "" || p.SessionID == "" {
			return nil, protocol.NewRPCError(protocol.CodeInvalidParams, "harness and session_id are required"), true
		}
		evs, err := m.GetTranscript(ctx, p.Harness, p.Scope, p.SessionID)
		if err != nil {
			return nil, protocol.NewRPCError(protocol.CodeHarnessError, err.Error()), true
		}
		return map[string]any{"events": evs}, nil, true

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
	}
	return nil, nil, false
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
- Prefer your structured question tool (ask_question / AskUserQuestion / request_user_input) with concrete options (putting (Recommended) first), or numbered options if no question tool is available.
- Wait for the user's response after each round until design alignment is complete.`, rest)
	}
	return prompt
}
