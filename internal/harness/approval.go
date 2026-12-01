package harness

import (
	"context"
	"crypto/rand"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"net"
	"net/http"
	"sync"
	"time"
)

// ApprovalPrompt describes a pending HITL tool permission request.
type ApprovalPrompt struct {
	ApprovalID string `json:"approval_id"`
	RunID      string `json:"run_id"`
	Harness    string `json:"harness"`
	SessionID  string `json:"session_id"`
	ToolName   string `json:"tool_name"`
	ToolArgs   string `json:"tool_args"`
	CreatedAt  int64  `json:"created_at"`
}

type pendingApproval struct {
	prompt ApprovalPrompt
	ch     chan approvalDecision
}

type approvalDecision struct {
	approved bool
	note     string
}

// ApprovalBroker coordinates remote HITL tool approvals across WebSocket & Feishu callbacks.
type ApprovalBroker struct {
	mu       sync.Mutex
	pending  map[string]*pendingApproval
	listener net.Listener
	url      string
}

// NewApprovalBroker starts a loopback-only HTTP broker used by mcp-perm-bridge subprocesses.
func NewApprovalBroker() *ApprovalBroker {
	b := &ApprovalBroker{
		pending: make(map[string]*pendingApproval),
	}
	ln, err := net.Listen("tcp", "127.0.0.1:0")
	if err == nil {
		b.listener = ln
		b.url = "http://" + ln.Addr().String()
		mux := http.NewServeMux()
		mux.HandleFunc("/approve", b.handleHTTPApprove)
		srv := &http.Server{Handler: mux}
		go func() { _ = srv.Serve(ln) }()
	}
	return b
}

// LoopbackURL returns the broker's local HTTP base URL.
func (b *ApprovalBroker) LoopbackURL() string {
	return b.url
}

// Close shuts down the loopback listener and cancels any pending approvals.
func (b *ApprovalBroker) Close() {
	if b.listener != nil {
		_ = b.listener.Close()
	}
	b.mu.Lock()
	for id, p := range b.pending {
		close(p.ch)
		delete(b.pending, id)
	}
	b.mu.Unlock()
}

// ListPending returns currently waiting HITL approval prompts.
func (b *ApprovalBroker) ListPending() []ApprovalPrompt {
	b.mu.Lock()
	defer b.mu.Unlock()
	out := make([]ApprovalPrompt, 0, len(b.pending))
	for _, p := range b.pending {
		out = append(out, p.prompt)
	}
	return out
}

// RequestApproval registers a pending prompt, invokes onQueued, and blocks until resolved or timeout.
func (b *ApprovalBroker) RequestApproval(
	ctx context.Context,
	prompt ApprovalPrompt,
	onQueued func(ApprovalPrompt),
) (bool, string, error) {
	if prompt.ApprovalID == "" {
		prompt.ApprovalID = "apr_" + randHex(6)
	}
	if prompt.CreatedAt == 0 {
		prompt.CreatedAt = time.Now().Unix()
	}
	pa := &pendingApproval{
		prompt: prompt,
		ch:     make(chan approvalDecision, 1),
	}
	b.mu.Lock()
	b.pending[prompt.ApprovalID] = pa
	b.mu.Unlock()

	defer func() {
		b.mu.Lock()
		delete(b.pending, prompt.ApprovalID)
		b.mu.Unlock()
	}()

	if onQueued != nil {
		onQueued(prompt)
	}

	timer := time.NewTimer(15 * time.Minute)
	defer timer.Stop()
	select {
	case <-ctx.Done():
		return false, "cancelled", ctx.Err()
	case <-timer.C:
		return false, "approval timed out", errors.New("approval timeout")
	case dec, ok := <-pa.ch:
		if !ok {
			return false, "broker closed", errors.New("broker closed")
		}
		return dec.approved, dec.note, nil
	}
}

// Resolve answers a pending approval request.
func (b *ApprovalBroker) Resolve(approvalID string, approved bool, note string) (ApprovalPrompt, bool) {
	b.mu.Lock()
	pa, ok := b.pending[approvalID]
	if ok {
		delete(b.pending, approvalID)
	}
	b.mu.Unlock()
	if !ok {
		return ApprovalPrompt{}, false
	}
	select {
	case pa.ch <- approvalDecision{approved: approved, note: note}:
	default:
	}
	return pa.prompt, true
}

// RegisterHook allows an external callback receiver (handleHTTPApprove) when run_id matches a live run.
type externalHook struct {
	runID   string
	harness string
	emit    EventCallback
}

var (
	hookMu sync.RWMutex
	hooks  = map[string]externalHook{}
)

func (b *ApprovalBroker) RegisterRunHook(runID, harnessName string, emit EventCallback) {
	hookMu.Lock()
	hooks[runID] = externalHook{runID: runID, harness: harnessName, emit: emit}
	hookMu.Unlock()
}

func (b *ApprovalBroker) UnregisterRunHook(runID string) {
	hookMu.Lock()
	delete(hooks, runID)
	hookMu.Unlock()
}

func (b *ApprovalBroker) handleHTTPApprove(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var req struct {
		RunID     string `json:"run_id"`
		SessionID string `json:"session_id"`
		ToolName  string `json:"tool_name"`
		ToolArgs  string `json:"tool_args"`
	}
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		http.Error(w, "bad json", http.StatusBadRequest)
		return
	}
	hookMu.RLock()
	hk, ok := hooks[req.RunID]
	hookMu.RUnlock()
	harnessName := "claude-code"
	if ok {
		harnessName = hk.harness
	}
	prompt := ApprovalPrompt{
		ApprovalID: "apr_" + randHex(6),
		RunID:      req.RunID,
		Harness:    harnessName,
		SessionID:  req.SessionID,
		ToolName:   req.ToolName,
		ToolArgs:   req.ToolArgs,
		CreatedAt:  time.Now().Unix(),
	}
	approved, note, err := b.RequestApproval(r.Context(), prompt, func(p ApprovalPrompt) {
		if ok && hk.emit != nil {
			hk.emit(LiveEvent{
				RunID:     p.RunID,
				Harness:   p.Harness,
				SessionID: p.SessionID,
				Status:    "waiting_approval",
				Event: TranscriptEvent{
					Kind:       "approval_request",
					ToolName:   p.ToolName,
					ToolArgs:   p.ToolArgs,
					ApprovalID: p.ApprovalID,
					Timestamp:  p.CreatedAt,
				},
			})
		}
	})
	if ok && hk.emit != nil {
		ap := approved
		hk.emit(LiveEvent{
			RunID:     prompt.RunID,
			Harness:   prompt.Harness,
			SessionID: prompt.SessionID,
			Status:    "running",
			Event: TranscriptEvent{
				Kind:       "approval_resolved",
				ToolName:   prompt.ToolName,
				ApprovalID: prompt.ApprovalID,
				Approved:   &ap,
				Content:    note,
				Timestamp:  time.Now().Unix(),
			},
		})
	}
	w.Header().Set("Content-Type", "application/json")
	if err != nil {
		_ = json.NewEncoder(w).Encode(map[string]any{"approved": false, "note": fmt.Sprintf("%v", err)})
		return
	}
	_ = json.NewEncoder(w).Encode(map[string]any{"approved": approved, "note": note})
}

func randHex(n int) string {
	b := make([]byte, n)
	_, _ = rand.Read(b)
	return hex.EncodeToString(b)
}
