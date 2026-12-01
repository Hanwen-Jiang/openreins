package harness

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"os"
	"os/exec"
	"path/filepath"
	"sort"
	"strings"
	"time"

	"github.com/Hanwen-Jiang/openreins/internal/scope"
)

type antigravityAdapter struct{}

func NewAntigravityAdapter() Adapter { return &antigravityAdapter{} }
func (a *antigravityAdapter) ID() string { return "antigravity" }
func (a *antigravityAdapter) Tier() int  { return 1 }

type agDaemon struct {
	addr string
	csrf string
}

func discoverAGDaemon(home string) (agDaemon, error) {
	daemonDir := filepath.Join(home, ".gemini", "antigravity", "daemon")
	files, _ := filepath.Glob(filepath.Join(daemonDir, "hub_*.json"))
	lsFiles, _ := filepath.Glob(filepath.Join(daemonDir, "ls_*.json"))
	files = append(files, lsFiles...)
	sort.Slice(files, func(i, j int) bool {
		si, _ := os.Stat(files[i])
		sj, _ := os.Stat(files[j])
		if si == nil || sj == nil {
			return false
		}
		return si.ModTime().After(sj.ModTime())
	})
	for _, f := range files {
		raw, err := os.ReadFile(f)
		if err != nil {
			continue
		}
		var meta struct {
			PID       int    `json:"pid"`
			HTTPPort  int    `json:"httpPort"`
			CSRFToken string `json:"csrfToken"`
		}
		if json.Unmarshal(raw, &meta) == nil && meta.HTTPPort > 0 && meta.CSRFToken != "" {
			if meta.PID == 0 || isProcessAlive(meta.PID) {
				return agDaemon{
					addr: fmt.Sprintf("http://127.0.0.1:%d", meta.HTTPPort),
					csrf: meta.CSRFToken,
				}, nil
			}
		}
	}
	return agDaemon{}, errors.New("antigravity language server not running")
}

func (d agDaemon) call(ctx context.Context, method string, payload any, out any) error {
	b, _ := json.Marshal(payload)
	req, err := http.NewRequestWithContext(ctx, http.MethodPost, d.addr+"/product.v1.ConversationService/"+method, bytes.NewReader(b))
	if err != nil {
		return err
	}
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Connect-Protocol-Version", "1")
	req.Header.Set("x-antigravity-csrf-token", d.csrf)
	resp, err := (&http.Client{Timeout: 12 * time.Second}).Do(req)
	if err != nil {
		return err
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(io.LimitReader(resp.Body, 4<<20))
	if resp.StatusCode >= 300 {
		return fmt.Errorf("antigravity %s (%d): %s", method, resp.StatusCode, strings.TrimSpace(string(body)))
	}
	if out != nil {
		return json.Unmarshal(body, out)
	}
	return nil
}

func (a *antigravityAdapter) ListSessions(ctx context.Context, scopes *scope.Manager, limit int) ([]SessionSummary, error) {
	home := scopes.WSLHome
	if home == "" {
		home, _ = os.UserHomeDir()
	}
	if limit <= 0 {
		limit = 30
	}
	brainDir := filepath.Join(home, ".gemini", "antigravity", "brain")
	entries, err := os.ReadDir(brainDir)
	if err != nil {
		return nil, nil
	}

	// Merge live run states if LS is running
	liveStates := map[string]struct {
		title string
		state string
	}{}
	if dm, derr := discoverAGDaemon(home); derr == nil {
		var lsOut struct {
			Conversations []struct {
				ID          string `json:"id"`
				Annotations struct {
					Title string `json:"title"`
				} `json:"annotations"`
				State struct {
					Summary  string `json:"summary"`
					RunState string `json:"runState"`
				} `json:"state"`
			} `json:"conversations"`
		}
		if dm.call(ctx, "ListConversations", map[string]any{"pageSize": 50, "includeArchived": false}, &lsOut) == nil {
			for _, c := range lsOut.Conversations {
				t := strings.TrimSpace(c.Annotations.Title)
				if t == "" {
					t = strings.TrimSpace(c.State.Summary)
				}
				st := "idle"
				if c.State.RunState == "RUN_STATE_RUNNING" {
					st = "running"
				}
				liveStates[c.ID] = struct {
					title string
					state string
				}{title: t, state: st}
			}
		}
	}

	var list []SessionSummary
	for _, de := range entries {
		if !de.IsDir() || len(de.Name()) < 8 {
			continue
		}
		cid := de.Name()
		tpath := filepath.Join(brainDir, cid, ".system_generated", "logs", "transcript.jsonl")
		st, serr := os.Stat(tpath)
		if serr != nil {
			continue
		}
		title := ""
		if ls, ok := liveStates[cid]; ok {
			title = ls.title
		}
		if title == "" {
			title = extractAGFirstPrompt(tpath)
		}
		if title == "" {
			title = "Session " + cid[:8]
		}
		status := "idle"
		if ls, ok := liveStates[cid]; ok {
			status = ls.state
		}
		list = append(list, SessionSummary{
			ID:        cid,
			Harness:   "antigravity",
			Scope:     scopes.DefaultScope(),
			Title:     title,
			Status:    status,
			UpdatedAt: st.ModTime().Unix(),
		})
	}
	sort.Slice(list, func(i, j int) bool { return list[i].UpdatedAt > list[j].UpdatedAt })
	if len(list) > limit {
		list = list[:limit]
	}
	return list, nil
}

func (a *antigravityAdapter) GetTranscript(ctx context.Context, scopes *scope.Manager, scopeName, sessionID string) ([]TranscriptEvent, error) {
	home := scopes.WSLHome
	if home == "" {
		home, _ = os.UserHomeDir()
	}
	logsDir := filepath.Join(home, ".gemini", "antigravity", "brain", filepath.Base(sessionID), ".system_generated", "logs")
	tpath := filepath.Join(logsDir, "transcript.jsonl")
	raw, err := os.ReadFile(tpath)
	if err != nil {
		return nil, err
	}
	fullByStep := map[int]map[string]any{}
	if fullRaw, ferr := os.ReadFile(filepath.Join(logsDir, "transcript_full.jsonl")); ferr == nil {
		for _, ln := range strings.Split(string(fullRaw), "\n") {
			if strings.TrimSpace(ln) == "" {
				continue
			}
			var obj map[string]any
			if json.Unmarshal([]byte(ln), &obj) == nil {
				if step, ok := asInt(obj["step_index"]); ok {
					fullByStep[step] = obj
				}
			}
		}
	}

	var events []TranscriptEvent
	idx := 0
	for _, ln := range strings.Split(string(raw), "\n") {
		if strings.TrimSpace(ln) == "" {
			continue
		}
		var obj map[string]any
		if json.Unmarshal([]byte(ln), &obj) != nil {
			continue
		}
		step, _ := asInt(obj["step_index"])
		if trunc, ok := obj["truncated_fields"].([]any); ok && len(trunc) > 0 {
			if full, ok := fullByStep[step]; ok {
				obj = full
			}
		}
		ts := parseTimestampUnix(strVal(obj["created_at"]))
		switch strVal(obj["type"]) {
		case "USER_INPUT":
			txt := extractUserRequestBody(strVal(obj["content"]))
			if txt != "" {
				events = append(events, TranscriptEvent{Index: idx, Kind: "user", Content: txt, Timestamp: ts})
				idx++
			}
		case "PLANNER_RESPONSE":
			if tcalls, ok := obj["tool_calls"].([]any); ok {
				for _, tc := range tcalls {
					m, ok := tc.(map[string]any)
					if !ok {
						continue
					}
					argsBytes, _ := json.Marshal(m["arguments"])
					events = append(events, TranscriptEvent{
						Index:      idx,
						Kind:       "tool_call",
						ToolName:   strVal(m["name"]),
						ToolID:     strVal(m["id"]),
						ToolStatus: "success",
						ToolArgs:   truncateStr(string(argsBytes), 600),
						Timestamp:  ts,
					})
					idx++
				}
			}
			if content := strings.TrimSpace(strVal(obj["content"])); content != "" {
				events = append(events, TranscriptEvent{Index: idx, Kind: "assistant_text", Content: content, Timestamp: ts})
				idx++
			}
		}
	}
	return events, nil
}

func (a *antigravityAdapter) StartRun(
	ctx context.Context,
	scopes *scope.Manager,
	hostCwd string,
	readOnly bool,
	req RunRequest,
	broker *ApprovalBroker,
	emit EventCallback,
) (string, func(), error) {
	home := scopes.WSLHome
	if home == "" {
		home, _ = os.UserHomeDir()
	}
	dm, err := discoverAGDaemon(home)
	if err != nil {
		return "", nil, err
	}

	prompt := req.Prompt
	if readOnly {
		prompt = "[READ-ONLY WORKSPACE: Do NOT modify files in this directory.]\n\n" + prompt
	}
	model := req.Model
	if model == "" {
		model = "pro"
	}

	convID := strings.TrimSpace(req.SessionID)
	baselineIdx := 0
	if convID == "" {
		var created struct {
			Conversation struct {
				ID string `json:"id"`
			} `json:"conversation"`
		}
		err := dm.call(ctx, "CreateConversation", map[string]any{
			"title":  truncateStr(strings.ReplaceAll(req.Prompt, "\n", " "), 48),
			"model":  model,
			"tags":   []string{"openreins"},
			"prompt": []map[string]string{{"text": prompt}},
		}, &created)
		if err != nil {
			return "", nil, err
		}
		convID = created.Conversation.ID
	} else {
		existing, _ := a.GetTranscript(ctx, scopes, scopes.DefaultScope(), convID)
		baselineIdx = len(existing)
		agentapi := findFirstExisting(
			filepath.Join(home, ".gemini", "antigravity", "bin", "agentapi"),
			filepath.Join(home, ".local", "bin", "agentapi"),
		)
		if agentapi == "" {
			return convID, nil, errors.New("agentapi binary not found for continuing antigravity conversation")
		}
		cmd := exec.CommandContext(ctx, agentapi, "send-message", convID, prompt)
		cmd.Stdin = strings.NewReader("")
		cmd.Env = append(os.Environ(),
			"ANTIGRAVITY_LS_ADDRESS="+strings.TrimPrefix(dm.addr, "http://"),
			"ANTIGRAVITY_CSRF_TOKEN="+dm.csrf,
		)
		if out, cerr := cmd.CombinedOutput(); cerr != nil {
			return convID, nil, fmt.Errorf("agentapi send-message: %w: %s", cerr, strings.TrimSpace(string(out)))
		}
	}

	runCtx, cancel := context.WithCancel(ctx)
	cancelFn := func() {
		cancel()
		cctx, ccancel := context.WithTimeout(context.Background(), 4*time.Second)
		defer ccancel()
		_ = dm.call(cctx, "CancelConversation", map[string]any{"conversationId": convID}, nil)
	}

	go func() {
		defer cancel()
		sentCount := baselineIdx
		ticker := time.NewTicker(1200 * time.Millisecond)
		defer ticker.Stop()
		deadline := time.Now().Add(30 * time.Minute)
		for time.Now().Before(deadline) {
			select {
			case <-runCtx.Done():
				emit(LiveEvent{RunID: req.RunID, Harness: "antigravity", Scope: scopes.DefaultScope(), SessionID: convID, Status: "cancelled"})
				return
			case <-ticker.C:
				evs, _ := a.GetTranscript(runCtx, scopes, scopes.DefaultScope(), convID)
				for i := sentCount; i < len(evs); i++ {
					emit(LiveEvent{RunID: req.RunID, Harness: "antigravity", Scope: scopes.DefaultScope(), SessionID: convID, Status: "running", Event: evs[i]})
				}
				sentCount = len(evs)

				var stOut struct {
					State struct {
						RunState string `json:"runState"`
					} `json:"state"`
				}
				if dm.call(runCtx, "GetConversation", map[string]any{"conversationId": convID}, &stOut) == nil {
					if stOut.State.RunState == "RUN_STATE_IDLE" && sentCount > baselineIdx {
						emit(LiveEvent{RunID: req.RunID, Harness: "antigravity", Scope: scopes.DefaultScope(), SessionID: convID, Status: "completed"})
						return
					}
				}
			}
		}
	}()

	return convID, cancelFn, nil
}

func extractAGFirstPrompt(tpath string) string {
	raw, err := os.ReadFile(tpath)
	if err != nil {
		return ""
	}
	for _, ln := range strings.Split(string(raw), "\n") {
		if strings.TrimSpace(ln) == "" {
			continue
		}
		var obj map[string]any
		if json.Unmarshal([]byte(ln), &obj) == nil && strVal(obj["type"]) == "USER_INPUT" {
			return truncateStr(strings.ReplaceAll(extractUserRequestBody(strVal(obj["content"])), "\n", " "), 72)
		}
	}
	return ""
}

func extractUserRequestBody(raw string) string {
	for _, tag := range []string{"USER_REQUEST", "USER_INSTRUCTION"} {
		openTag := "<" + tag + ">"
		closeTag := "</" + tag + ">"
		if i := strings.Index(raw, openTag); i >= 0 {
			rest := raw[i+len(openTag):]
			if j := strings.Index(rest, closeTag); j >= 0 {
				return strings.TrimSpace(rest[:j])
			}
		}
	}
	if idx := strings.Index(raw, "<ADDITIONAL_METADATA>"); idx >= 0 {
		raw = raw[:idx]
	}
	return strings.TrimSpace(raw)
}
