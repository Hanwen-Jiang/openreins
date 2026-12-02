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
	"strconv"
	"strings"
	"sync"
	"time"
)

// ApprovalPrompt describes a pending HITL tool permission request or structured interactive question.
type ApprovalPrompt struct {
	ApprovalID string         `json:"approval_id"`
	Kind       string         `json:"kind,omitempty"` // "approval" | "question"
	RunID      string         `json:"run_id"`
	Harness    string         `json:"harness"`
	SessionID  string         `json:"session_id"`
	ToolName   string         `json:"tool_name"`
	ToolArgs   string         `json:"tool_args"`
	Questions  []QuestionItem `json:"questions,omitempty"`
	CreatedAt  int64          `json:"created_at"`
}

type pendingApproval struct {
	prompt         ApprovalPrompt
	ch             chan approvalDecision
	partialAnswers map[int]string
	multiSelected  map[int]map[int]bool
}

type approvalDecision struct {
	approved bool
	note     string
	answers  map[string]string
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
	approved, note, _, err := b.RequestDecision(ctx, prompt, onQueued)
	return approved, note, err
}

// RequestDecision registers a pending approval or question prompt, invokes onQueued, and returns answers if supplied.
func (b *ApprovalBroker) RequestDecision(
	ctx context.Context,
	prompt ApprovalPrompt,
	onQueued func(ApprovalPrompt),
) (bool, string, map[string]string, error) {
	if prompt.ApprovalID == "" {
		prompt.ApprovalID = "apr_" + randHex(6)
	}
	if prompt.Kind == "" {
		if len(prompt.Questions) > 0 {
			prompt.Kind = "question"
		} else {
			prompt.Kind = "approval"
		}
	}
	if prompt.CreatedAt == 0 {
		prompt.CreatedAt = time.Now().Unix()
	}
	pa := &pendingApproval{
		prompt:         prompt,
		ch:             make(chan approvalDecision, 1),
		partialAnswers: make(map[int]string),
		multiSelected:  make(map[int]map[int]bool),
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

	waitDur := 15 * time.Minute
	if prompt.Kind == "question" {
		waitDur = 30 * time.Minute
	}
	timer := time.NewTimer(waitDur)
	defer timer.Stop()
	select {
	case <-ctx.Done():
		return false, "cancelled", nil, ctx.Err()
	case <-timer.C:
		return false, "approval timed out", nil, errors.New("approval timeout")
	case dec, ok := <-pa.ch:
		if !ok {
			return false, "broker closed", nil, errors.New("broker closed")
		}
		return dec.approved, dec.note, dec.answers, nil
	}
}

// Resolve answers a pending approval request.
func (b *ApprovalBroker) Resolve(approvalID string, approved bool, note string) (ApprovalPrompt, bool) {
	return b.ResolveWithAnswers(approvalID, approved, note, nil)
}

// ResolveWithAnswers resolves a pending approval or structured question prompt with optional per-question answers.
func (b *ApprovalBroker) ResolveWithAnswers(approvalID string, approved bool, note string, answers map[string]string) (ApprovalPrompt, bool) {
	b.mu.Lock()
	pa, ok := b.pending[approvalID]
	if ok {
		delete(b.pending, approvalID)
	}
	b.mu.Unlock()
	if !ok {
		return ApprovalPrompt{}, false
	}
	var cloned map[string]string
	if len(answers) > 0 {
		cloned = make(map[string]string, len(answers))
		for k, v := range answers {
			cloned[k] = v
		}
	}
	select {
	case pa.ch <- approvalDecision{approved: approved, note: note, answers: cloned}:
	default:
	}
	return pa.prompt, true
}

// GetPendingState returns a snapshot of a pending prompt and its partial/multi-select answers.
func (b *ApprovalBroker) GetPendingState(approvalID string) (ApprovalPrompt, map[int]string, map[int]map[int]bool, bool) {
	b.mu.Lock()
	defer b.mu.Unlock()
	pa, ok := b.pending[approvalID]
	if !ok {
		return ApprovalPrompt{}, nil, nil, false
	}
	return pa.prompt, clonePartialMap(pa.partialAnswers), cloneMultiMap(pa.multiSelected), true
}

// StepQuestionChoice records an interactive option click or custom text for question qIdx and resolves when all questions are answered.
func (b *ApprovalBroker) StepQuestionChoice(
	approvalID string,
	qIdx, optIdx int,
	customText string,
	submitMulti bool,
) (ApprovalPrompt, map[int]string, map[int]map[int]bool, bool, map[string]string, bool) {
	b.mu.Lock()
	pa, exists := b.pending[approvalID]
	if !exists || qIdx < 0 || qIdx >= len(pa.prompt.Questions) {
		b.mu.Unlock()
		return ApprovalPrompt{}, nil, nil, false, nil, false
	}
	q := pa.prompt.Questions[qIdx]
	ct := strings.TrimSpace(customText)
	if q.MultiSelect && ct == "" && !submitMulti {
		if optIdx >= 0 && optIdx < len(q.Options) {
			if pa.multiSelected[qIdx] == nil {
				pa.multiSelected[qIdx] = make(map[int]bool)
			}
			pa.multiSelected[qIdx][optIdx] = !pa.multiSelected[qIdx][optIdx]
		}
		p := pa.prompt
		part := clonePartialMap(pa.partialAnswers)
		mult := cloneMultiMap(pa.multiSelected)
		b.mu.Unlock()
		return p, part, mult, false, nil, true
	}

	if q.MultiSelect && submitMulti && ct == "" {
		var picked []string
		sel := pa.multiSelected[qIdx]
		for i, opt := range q.Options {
			if sel[i] {
				picked = append(picked, opt.Label)
			}
		}
		if len(picked) == 0 && len(q.Options) > 0 {
			picked = append(picked, q.Options[0].Label)
		}
		pa.partialAnswers[qIdx] = strings.Join(picked, ", ")
	} else if ct != "" {
		pa.partialAnswers[qIdx] = ct
	} else if optIdx >= 0 && optIdx < len(q.Options) {
		pa.partialAnswers[qIdx] = q.Options[optIdx].Label
	}

	allAnswered := true
	for i := range pa.prompt.Questions {
		if strings.TrimSpace(pa.partialAnswers[i]) == "" {
			allAnswered = false
			break
		}
	}
	if !allAnswered {
		p := pa.prompt
		part := clonePartialMap(pa.partialAnswers)
		mult := cloneMultiMap(pa.multiSelected)
		b.mu.Unlock()
		return p, part, mult, false, nil, true
	}

	finalAnswers := make(map[string]string, len(pa.prompt.Questions))
	for i := range pa.prompt.Questions {
		finalAnswers[strconv.Itoa(i)] = pa.partialAnswers[i]
	}
	p := pa.prompt
	part := clonePartialMap(pa.partialAnswers)
	mult := cloneMultiMap(pa.multiSelected)
	delete(b.pending, approvalID)
	ch := pa.ch
	b.mu.Unlock()

	note := FormatQuestionAnswersForAgent(p.Questions, finalAnswers, "", true)
	select {
	case ch <- approvalDecision{approved: true, note: note, answers: finalAnswers}:
	default:
	}
	return p, part, mult, true, finalAnswers, true
}

// ApplyRecommendedAll selects the recommended (or first) option for every unanswered question and resolves immediately.
func (b *ApprovalBroker) ApplyRecommendedAll(approvalID string) (ApprovalPrompt, map[string]string, bool) {
	b.mu.Lock()
	pa, exists := b.pending[approvalID]
	if !exists {
		b.mu.Unlock()
		return ApprovalPrompt{}, nil, false
	}
	finalAnswers := make(map[string]string, len(pa.prompt.Questions))
	for i, q := range pa.prompt.Questions {
		if cur := strings.TrimSpace(pa.partialAnswers[i]); cur != "" {
			finalAnswers[strconv.Itoa(i)] = cur
			continue
		}
		chosen := ""
		for _, opt := range q.Options {
			if strings.Contains(strings.ToLower(opt.Label), "recommended") {
				chosen = opt.Label
				break
			}
		}
		if chosen == "" && len(q.Options) > 0 {
			chosen = q.Options[0].Label
		}
		if chosen == "" {
			chosen = "Proceed with your recommendation"
		}
		finalAnswers[strconv.Itoa(i)] = chosen
	}
	p := pa.prompt
	delete(b.pending, approvalID)
	ch := pa.ch
	b.mu.Unlock()

	note := FormatQuestionAnswersForAgent(p.Questions, finalAnswers, "", true)
	select {
	case ch <- approvalDecision{approved: true, note: note, answers: finalAnswers}:
	default:
	}
	return p, finalAnswers, true
}

func clonePartialMap(in map[int]string) map[int]string {
	out := make(map[int]string, len(in))
	for k, v := range in {
		out[k] = v
	}
	return out
}

func cloneMultiMap(in map[int]map[int]bool) map[int]map[int]bool {
	out := make(map[int]map[int]bool, len(in))
	for k, inner := range in {
		cp := make(map[int]bool, len(inner))
		for ik, iv := range inner {
			cp[ik] = iv
		}
		out[k] = cp
	}
	return out
}

// ParseToolQuestions extracts structured questions from ask_question, AskUserQuestion, or request_user_input payloads.
func ParseToolQuestions(toolName, rawArgs string) ([]QuestionItem, bool) {
	name := strings.ToLower(strings.TrimSpace(toolName))
	isQuestionTool := name == "ask_question" ||
		name == "askuserquestion" ||
		name == "request_user_input" ||
		name == "item/tool/requestuserinput" ||
		strings.HasSuffix(name, "__askuserquestion")
	if !isQuestionTool {
		return nil, false
	}
	var root map[string]any
	if err := json.Unmarshal([]byte(strings.TrimSpace(rawArgs)), &root); err != nil {
		return nil, false
	}
	qRaw, ok := root["questions"]
	if !ok || qRaw == nil {
		return nil, false
	}
	var rawItems []map[string]any
	switch v := qRaw.(type) {
	case string:
		_ = json.Unmarshal([]byte(strings.TrimSpace(v)), &rawItems)
	case []any:
		rawBytes, _ := json.Marshal(v)
		_ = json.Unmarshal(rawBytes, &rawItems)
	}
	if len(rawItems) == 0 {
		return nil, false
	}
	out := make([]QuestionItem, 0, len(rawItems))
	for _, rq := range rawItems {
		qText := strings.TrimSpace(strVal(rq["question"]))
		if qText == "" {
			continue
		}
		item := QuestionItem{
			ID:       strings.TrimSpace(strVal(rq["id"])),
			Header:   strings.TrimSpace(strVal(rq["header"])),
			Question: qText,
		}
		if ms, ok := rq["multiSelect"].(bool); ok {
			item.MultiSelect = ms
		} else if ms, ok := rq["is_multi_select"].(bool); ok {
			item.MultiSelect = ms
		}
		if optsRaw, ok := rq["options"].([]any); ok {
			for _, o := range optsRaw {
				switch ov := o.(type) {
				case string:
					if s := strings.TrimSpace(ov); s != "" {
						item.Options = append(item.Options, QuestionOption{Label: s})
					}
				case map[string]any:
					lbl := strings.TrimSpace(strVal(ov["label"]))
					if lbl == "" {
						lbl = strings.TrimSpace(strVal(ov["title"]))
					}
					if lbl != "" {
						item.Options = append(item.Options, QuestionOption{
							Label:       lbl,
							Description: strings.TrimSpace(strVal(ov["description"])),
						})
					}
				}
			}
		}
		out = append(out, item)
	}
	return out, len(out) > 0
}

// BuildClaudeUpdatedQuestionInput constructs updatedInput payloads expected by Claude Code's AskUserQuestion tool.
func BuildClaudeUpdatedQuestionInput(origInput any, answers map[string]string, fallbackNote string) map[string]any {
	out := map[string]any{}
	if m, ok := origInput.(map[string]any); ok {
		for k, v := range m {
			out[k] = v
		}
	}
	rawBytes, _ := json.Marshal(out)
	qs, _ := ParseToolQuestions("AskUserQuestion", string(rawBytes))
	ansMap := map[string]any{}
	for i, q := range qs {
		val := strings.TrimSpace(answers[strconv.Itoa(i)])
		if val == "" {
			val = strings.TrimSpace(fallbackNote)
		}
		if val == "" && len(q.Options) > 0 {
			val = q.Options[0].Label
		}
		if val != "" {
			if q.MultiSelect && strings.Contains(val, ", ") {
				parts := strings.Split(val, ", ")
				for pi := range parts {
					parts[pi] = strings.TrimSpace(parts[pi])
				}
				ansMap[q.Question] = parts
			} else {
				ansMap[q.Question] = val
			}
		}
	}
	out["answers"] = ansMap
	if strings.TrimSpace(fallbackNote) != "" {
		out["response"] = strings.TrimSpace(fallbackNote)
	}
	return out
}

// FormatQuestionAnswersForAgent formats structured answers into a concise prompt reply block for Antigravity / logs.
func FormatQuestionAnswersForAgent(questions []QuestionItem, answers map[string]string, fallbackNote string, approved bool) string {
	if !approved {
		if strings.TrimSpace(fallbackNote) != "" {
			return "User skipped/declined the question prompt: " + strings.TrimSpace(fallbackNote)
		}
		return "User skipped/declined the question prompt."
	}
	var lines []string
	for i, q := range questions {
		ans := strings.TrimSpace(answers[strconv.Itoa(i)])
		if ans != "" {
			lines = append(lines, fmt.Sprintf("A%d (%s): %s", i+1, q.Question, ans))
		}
	}
	if len(lines) == 0 && strings.TrimSpace(fallbackNote) != "" {
		return strings.TrimSpace(fallbackNote)
	}
	return strings.Join(lines, "\n")
}

// ParseFreeTextQuestionAnswer maps a free-text user reply (including numeric shortcuts "1".."N") onto unanswered questions.
func ParseFreeTextQuestionAnswer(questions []QuestionItem, partial map[int]string, text string) map[string]string {
	out := make(map[string]string, len(questions))
	var unanswered []int
	for i := range questions {
		if cur := strings.TrimSpace(partial[i]); cur != "" {
			out[strconv.Itoa(i)] = cur
		} else {
			unanswered = append(unanswered, i)
		}
	}
	trimmed := strings.TrimSpace(text)
	if trimmed == "" || len(unanswered) == 0 {
		return out
	}
	if len(unanswered) == 1 {
		qi := unanswered[0]
		if n, err := strconv.Atoi(trimmed); err == nil && n >= 1 && n <= len(questions[qi].Options) {
			trimmed = questions[qi].Options[n-1].Label
		}
		out[strconv.Itoa(qi)] = trimmed
		return out
	}
	for _, qi := range unanswered {
		out[strconv.Itoa(qi)] = trimmed
	}
	return out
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
	qs, isQ := ParseToolQuestions(req.ToolName, req.ToolArgs)
	kind := "approval"
	evKind := "approval_request"
	if isQ {
		kind = "question"
		evKind = "question_request"
	}
	prompt := ApprovalPrompt{
		ApprovalID: "apr_" + randHex(6),
		Kind:       kind,
		RunID:      req.RunID,
		Harness:    harnessName,
		SessionID:  req.SessionID,
		ToolName:   req.ToolName,
		ToolArgs:   req.ToolArgs,
		Questions:  qs,
		CreatedAt:  time.Now().Unix(),
	}
	approved, note, answers, err := b.RequestDecision(r.Context(), prompt, func(p ApprovalPrompt) {
		if ok && hk.emit != nil {
			hk.emit(LiveEvent{
				RunID:     p.RunID,
				Harness:   p.Harness,
				SessionID: p.SessionID,
				Status:    "waiting_approval",
				Event: TranscriptEvent{
					Kind:       evKind,
					ToolName:   p.ToolName,
					ToolArgs:   p.ToolArgs,
					Questions:  p.Questions,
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
	_ = json.NewEncoder(w).Encode(map[string]any{"approved": approved, "note": note, "answers": answers})
}

func randHex(n int) string {
	b := make([]byte, n)
	_, _ = rand.Read(b)
	return hex.EncodeToString(b)
}

// ParseOpenReinsQuestionsTag extracts structured questions from <OPENREINS_QUESTIONS>...</OPENREINS_QUESTIONS> blocks and returns cleaned prose.
func ParseOpenReinsQuestionsTag(raw string) (string, []QuestionItem, bool) {
	low := strings.ToLower(raw)
	const openTag = "<openreins_questions>"
	const closeTag = "</openreins_questions>"
	oi := strings.Index(low, openTag)
	if oi < 0 {
		return strings.TrimSpace(raw), nil, false
	}
	innerStart := oi + len(openTag)
	ciRel := strings.Index(low[innerStart:], closeTag)
	var inner string
	var after string
	if ciRel >= 0 {
		inner = raw[innerStart : innerStart+ciRel]
		after = raw[innerStart+ciRel+len(closeTag):]
	} else {
		inner = raw[innerStart:]
	}
	cleanText := strings.TrimSpace(strings.TrimSpace(raw[:oi]) + "\n\n" + strings.TrimSpace(after))
	inner = strings.TrimSpace(inner)
	if strings.HasPrefix(inner, "```") {
		if nl := strings.IndexByte(inner, '\n'); nl >= 0 {
			inner = inner[nl+1:]
		}
		if endFence := strings.LastIndex(inner, "```"); endFence >= 0 {
			inner = inner[:endFence]
		}
		inner = strings.TrimSpace(inner)
	}
	wrapped := inner
	if strings.HasPrefix(inner, "[") {
		wrapped = `{"questions":` + inner + `}`
	}
	qs, ok := ParseToolQuestions("ask_question", wrapped)
	if !ok {
		return strings.TrimSpace(raw), nil, false
	}
	return cleanText, qs, true
}
