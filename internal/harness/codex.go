package harness

import (
	"bufio"
	"context"
	"encoding/json"
	"fmt"
	"os"
	"path/filepath"
	"sort"
	"strings"
	"sync"
	"time"

	"github.com/Hanwen-Jiang/openreins/internal/scope"
)

type codexAdapter struct{}

func NewCodexAdapter() Adapter { return &codexAdapter{} }
func (c *codexAdapter) ID() string { return "codex" }
func (c *codexAdapter) Tier() int  { return 1 }

func codexSessionRoots(scopes *scope.Manager) []struct {
	scope string
	dir   string
} {
	var out []struct {
		scope string
		dir   string
	}
	if scopes.HostOS != "windows" && scopes.WSLHome != "" {
		out = append(out, struct {
			scope string
			dir   string
		}{scopes.DefaultScope(), filepath.Join(scopes.WSLHome, ".codex", "sessions")})
	}
	if scopes.HasScope("windows") {
		base := scopes.WinUserWSLPath
		if scopes.HostOS == "windows" {
			base = scopes.WinUserProfile
		}
		if base != "" {
			out = append(out, struct {
				scope string
				dir   string
			}{"windows", filepath.Join(base, ".codex", "sessions")})
		}
	}
	return out
}

func (c *codexAdapter) ListSessions(ctx context.Context, scopes *scope.Manager, limit int) ([]SessionSummary, error) {
	if limit <= 0 {
		limit = 30
	}
	type cand struct {
		scope string
		path  string
		mtime int64
	}
	var files []cand
	for _, root := range codexSessionRoots(scopes) {
		_ = filepath.WalkDir(root.dir, func(p string, d os.DirEntry, err error) error {
			if err != nil || d.IsDir() {
				return nil
			}
			if strings.HasSuffix(d.Name(), ".jsonl") {
				if info, ierr := d.Info(); ierr == nil {
					files = append(files, cand{scope: root.scope, path: p, mtime: info.ModTime().Unix()})
				}
			}
			return nil
		})
	}
	sort.Slice(files, func(i, j int) bool { return files[i].mtime > files[j].mtime })
	if maxCand := limit*2 + 25; len(files) > maxCand {
		files = files[:maxCand]
	}

	out := make([]SessionSummary, 0, minInt(limit, len(files)))
	for _, f := range files {
		sid, cwd, title, skip := summarizeCodexRollout(f.path)
		if skip || title == "" {
			continue
		}
		if sid == "" {
			sid = strings.TrimSuffix(filepath.Base(f.path), ".jsonl")
		}
		out = append(out, SessionSummary{
			ID:        sid,
			Harness:   "codex",
			Scope:     f.scope,
			Title:     title,
			CWD:       cwd,
			Status:    "idle",
			UpdatedAt: f.mtime,
		})
		if len(out) >= limit {
			break
		}
	}
	return out, nil
}

func (c *codexAdapter) GetTranscript(ctx context.Context, scopes *scope.Manager, scopeName, sessionID string) ([]TranscriptEvent, error) {
	cleanID := filepath.Base(sessionID)
	var target string
	for _, root := range codexSessionRoots(scopes) {
		_ = filepath.WalkDir(root.dir, func(p string, d os.DirEntry, err error) error {
			if err != nil || d.IsDir() || target != "" {
				return nil
			}
			if strings.Contains(d.Name(), cleanID) && strings.HasSuffix(d.Name(), ".jsonl") {
				target = p
				return filepath.SkipAll
			}
			return nil
		})
		if target != "" {
			break
		}
	}
	if target == "" {
		return nil, fmt.Errorf("codex session %s not found", sessionID)
	}
	return ParseCodexRolloutFile(target)
}

// ParseCodexRolloutFile parses a Codex rollout JSONL into normalized transcript events.
func ParseCodexRolloutFile(path string) ([]TranscriptEvent, error) {
	f, err := os.Open(path)
	if err != nil {
		return nil, err
	}
	defer f.Close()
	sc := bufio.NewScanner(f)
	sc.Buffer(make([]byte, 64*1024), 16*1024*1024)

	var events []TranscriptEvent
	idx := 0
	for sc.Scan() {
		var obj map[string]any
		if json.Unmarshal(sc.Bytes(), &obj) != nil {
			continue
		}
		if strVal(obj["type"]) != "response_item" {
			continue
		}
		pl, _ := obj["payload"].(map[string]any)
		if pl == nil {
			continue
		}
		ts := parseTimestampUnix(strVal(obj["timestamp"]))
		switch strVal(pl["type"]) {
		case "message":
			role := strVal(pl["role"])
			if role != "user" && role != "assistant" {
				// Filter out internal developer/system blocks
				continue
			}
			txt := extractCodexContentText(pl["content"])
			if role == "user" {
				txt = cleanCodexUserMessage(txt)
			}
			if txt == "" {
				continue
			}
			kind := "user"
			if role == "assistant" {
				kind = "assistant_text"
			}
			events = append(events, TranscriptEvent{Index: idx, Kind: kind, Content: txt, Timestamp: ts})
			idx++
		case "function_call", "custom_tool_call", "local_shell_call":
			events = append(events, TranscriptEvent{
				Index:      idx,
				Kind:       "tool_call",
				ToolName:   firstNonEmpty(strVal(pl["name"]), strVal(pl["type"])),
				ToolID:     strVal(pl["call_id"]),
				ToolStatus: "success",
				ToolArgs:   truncateStr(firstNonEmpty(strVal(pl["arguments"]), strVal(pl["input"])), 600),
				Timestamp:  ts,
			})
			idx++
		case "function_call_output", "custom_tool_call_output":
			outStr := strVal(pl["output"])
			if outStr != "" {
				events = append(events, TranscriptEvent{
					Index:      idx,
					Kind:       "tool_call",
					ToolName:   "tool_output",
					ToolID:     strVal(pl["call_id"]),
					ToolStatus: "success",
					ToolOutput: truncateStr(outStr, 800),
					Timestamp:  ts,
				})
				idx++
			}
		}
	}
	return events, nil
}

func (c *codexAdapter) StartRun(
	ctx context.Context,
	scopes *scope.Manager,
	hostCwd string,
	readOnly bool,
	req RunRequest,
	broker *ApprovalBroker,
	emit EventCallback,
) (string, func(), error) {
	scopeName := req.Scope
	if scopeName == "" {
		scopeName = scopes.DefaultScope()
	}
	var bin string
	if scopeName == "windows" {
		bin = whereWindows(ctx, "codex.cmd")
		if bin == "" {
			bin = whereWindows(ctx, "codex")
		}
	} else {
		bin = findExec(scopes.WSLHome, "codex")
	}
	if bin == "" {
		return "", nil, fmt.Errorf("codex binary not found in scope %q", scopeName)
	}

	// Prefer codex app-server on POSIX for full-duplex HITL approval, requestUserInput & interrupt; fallback to codex exec --json
	if scopeName != "windows" && req.PermissionMode != "auto" {
		if sid, cancel, err := c.startAppServerRun(ctx, scopes, scopeName, bin, hostCwd, readOnly, req, broker, emit); err == nil {
			return sid, cancel, nil
		}
	}
	return c.startExecJSONRun(ctx, scopes, scopeName, bin, hostCwd, readOnly, req, emit)
}

func (c *codexAdapter) startAppServerRun(
	ctx context.Context,
	scopes *scope.Manager,
	scopeName, bin, hostCwd string,
	readOnly bool,
	req RunRequest,
	broker *ApprovalBroker,
	emit EventCallback,
) (string, func(), error) {
	runCtx, cancel := context.WithCancel(ctx)
	cmd := scopes.ExecInScope(runCtx, scopeName, hostCwd, bin, "app-server")
	stdin, err := cmd.StdinPipe()
	if err != nil {
		cancel()
		return "", nil, err
	}
	stdout, err := cmd.StdoutPipe()
	if err != nil {
		cancel()
		return "", nil, err
	}
	if err := cmd.Start(); err != nil {
		cancel()
		return "", nil, err
	}

	var writeMu sync.Mutex
	sendJSON := func(v any) error {
		b, err := json.Marshal(v)
		if err != nil {
			return err
		}
		writeMu.Lock()
		defer writeMu.Unlock()
		_, err = stdin.Write(append(b, '\n'))
		return err
	}

	sc := bufio.NewScanner(stdout)
	sc.Buffer(make([]byte, 64*1024), 16*1024*1024)

	// 1. Initialize handshake
	_ = sendJSON(map[string]any{
		"jsonrpc": "2.0",
		"id":      1,
		"method":  "initialize",
		"params": map[string]any{
			"clientInfo": map[string]string{"name": "openreins", "version": "0.1.0"},
		},
	})
	_ = sendJSON(map[string]any{"jsonrpc": "2.0", "method": "initialized", "params": map[string]any{}})

	// 2. Start or resume thread
	cwdArg := scopes.TranslateForScope(hostCwd, scopeName)
	sandboxMode := "workspace-write"
	if readOnly || req.PermissionMode == "plan" {
		sandboxMode = "read-only"
	}
	if req.SessionID != "" {
		_ = sendJSON(map[string]any{
			"jsonrpc": "2.0",
			"id":      2,
			"method":  "thread/resume",
			"params": map[string]any{
				"threadId": req.SessionID,
				"cwd":      cwdArg,
				"sandbox":  sandboxMode,
			},
		})
	} else {
		params := map[string]any{
			"cwd":     cwdArg,
			"sandbox": sandboxMode,
		}
		if req.Model != "" {
			params["model"] = req.Model
		}
		if req.Effort != "" {
			params["reasoningEffort"] = req.Effort
		}
		_ = sendJSON(map[string]any{"jsonrpc": "2.0", "id": 2, "method": "thread/start", "params": params})
	}

	threadID := req.SessionID
	turnSent := false
	if threadID == "" {
		threadID = "codex_" + randHex(4)
	}

	var curTurnID string
	cancelFn := func() {
		if curTurnID != "" {
			_ = sendJSON(map[string]any{
				"jsonrpc": "2.0",
				"id":      999,
				"method":  "turn/interrupt",
				"params":  map[string]any{"threadId": threadID, "turnId": curTurnID},
			})
		}
		cancel()
	}

	go func() {
		defer func() {
			_ = stdin.Close()
			_ = cmd.Wait()
			cancel()
		}()
		idx := 0
		for sc.Scan() {
			var msg map[string]any
			if json.Unmarshal(sc.Bytes(), &msg) != nil {
				continue
			}
			// Response to thread/start or thread/resume (id == 2)
			if idNum, ok := asInt(msg["id"]); ok && idNum == 2 {
				if errObj, hasErr := msg["error"].(map[string]any); hasErr {
					emit(LiveEvent{
						RunID: req.RunID, Harness: "codex", Scope: scopeName, SessionID: threadID, Status: "error",
						Event: TranscriptEvent{Index: idx, Kind: "error", Content: strVal(errObj["message"]), Timestamp: time.Now().Unix()},
					})
					return
				}
				if res, ok := msg["result"].(map[string]any); ok {
					if th, ok := res["thread"].(map[string]any); ok && strVal(th["id"]) != "" {
						threadID = strVal(th["id"])
					} else if strVal(res["threadId"]) != "" {
						threadID = strVal(res["threadId"])
					}
				}
				if !turnSent {
					turnSent = true
					_ = sendJSON(map[string]any{
						"jsonrpc": "2.0",
						"id":      3,
						"method":  "turn/start",
						"params": map[string]any{
							"threadId": threadID,
							"input":    []map[string]any{{"type": "text", "text": req.Prompt}},
						},
					})
				}
				continue
			}

			method := strVal(msg["method"])
			params, _ := msg["params"].(map[string]any)
			switch method {
			case "turn/started":
				if turn, ok := params["turn"].(map[string]any); ok {
					curTurnID = strVal(turn["id"])
				}
			case "item/agentMessage/delta":
				if delta := strVal(params["delta"]); delta != "" {
					emit(LiveEvent{
						RunID: req.RunID, Harness: "codex", Scope: scopeName, SessionID: threadID, Status: "running",
						Event: TranscriptEvent{Index: idx, Kind: "assistant_text", Content: delta, Timestamp: time.Now().Unix()},
					})
					idx++
				}
			case "item/completed":
				if item, ok := params["item"].(map[string]any); ok {
					it := strVal(item["type"])
					if it == "agentMessage" {
						if txt := strings.TrimSpace(strVal(item["text"])); txt != "" {
							emit(LiveEvent{
								RunID: req.RunID, Harness: "codex", Scope: scopeName, SessionID: threadID, Status: "running",
								Event: TranscriptEvent{Index: idx, Kind: "assistant_text", Content: txt, Timestamp: time.Now().Unix()},
							})
							idx++
						}
					} else if it == "commandExecution" || it == "fileChange" {
						ab, _ := json.Marshal(item)
						emit(LiveEvent{
							RunID: req.RunID, Harness: "codex", Scope: scopeName, SessionID: threadID, Status: "running",
							Event: TranscriptEvent{Index: idx, Kind: "tool_call", ToolName: it, ToolStatus: "success", ToolArgs: truncateStr(string(ab), 600), Timestamp: time.Now().Unix()},
						})
						idx++
					}
				}
			case "item/commandExecution/requestApproval", "item/fileChange/requestApproval":
				reqID := msg["id"]
				toolName := "commandExecution"
				if strings.Contains(method, "fileChange") {
					toolName = "fileChange"
				}
				ab, _ := json.Marshal(params)
				approved := false
				if broker != nil {
					prompt := ApprovalPrompt{
						ApprovalID: "apr_" + randHex(6),
						RunID:      req.RunID,
						Harness:    "codex",
						SessionID:  threadID,
						ToolName:   toolName,
						ToolArgs:   truncateStr(string(ab), 800),
						CreatedAt:  time.Now().Unix(),
					}
					approved, _, _ = broker.RequestApproval(runCtx, prompt, func(p ApprovalPrompt) {
						emit(LiveEvent{
							RunID: req.RunID, Harness: "codex", Scope: scopeName, SessionID: threadID, Status: "waiting_approval",
							Event: TranscriptEvent{Index: idx, Kind: "approval_request", ToolName: p.ToolName, ToolArgs: p.ToolArgs, ApprovalID: p.ApprovalID, Timestamp: p.CreatedAt},
						})
						idx++
					})
					ap := approved
					emit(LiveEvent{
						RunID: req.RunID, Harness: "codex", Scope: scopeName, SessionID: threadID, Status: "running",
						Event: TranscriptEvent{Index: idx, Kind: "approval_resolved", ToolName: toolName, ApprovalID: prompt.ApprovalID, Approved: &ap, Timestamp: time.Now().Unix()},
					})
					idx++
				}
				decision := "decline"
				if approved {
					decision = "accept"
				}
				_ = sendJSON(map[string]any{
					"jsonrpc": "2.0",
					"id":      reqID,
					"result":  map[string]any{"decision": decision},
				})
			case "item/tool/requestUserInput":
				reqID := msg["id"]
				ab, _ := json.Marshal(params)
				qs, _ := ParseToolQuestions("item/tool/requestUserInput", string(ab))
				approved := false
				note := ""
				var answers map[string]string
				if broker != nil && len(qs) > 0 {
					prompt := ApprovalPrompt{
						ApprovalID: "apr_" + randHex(6),
						Kind:       "question",
						RunID:      req.RunID,
						Harness:    "codex",
						SessionID:  threadID,
						ToolName:   "request_user_input",
						ToolArgs:   truncateStr(string(ab), 2000),
						Questions:  qs,
						CreatedAt:  time.Now().Unix(),
					}
					approved, note, answers, _ = broker.RequestDecision(runCtx, prompt, func(p ApprovalPrompt) {
						emit(LiveEvent{
							RunID: req.RunID, Harness: "codex", Scope: scopeName, SessionID: threadID, Status: "waiting_approval",
							Event: TranscriptEvent{Index: idx, Kind: "question_request", ToolName: p.ToolName, ToolArgs: p.ToolArgs, Questions: p.Questions, ApprovalID: p.ApprovalID, Timestamp: p.CreatedAt},
						})
						idx++
					})
					ap := approved
					emit(LiveEvent{
						RunID: req.RunID, Harness: "codex", Scope: scopeName, SessionID: threadID, Status: "running",
						Event: TranscriptEvent{Index: idx, Kind: "approval_resolved", ToolName: "request_user_input", ApprovalID: prompt.ApprovalID, Approved: &ap, Content: note, Timestamp: time.Now().Unix()},
					})
					idx++
				}
				ansObj := map[string]any{}
				for i, q := range qs {
					qid := firstNonEmpty(q.ID, fmt.Sprintf("%d", i))
					val := strings.TrimSpace(answers[fmt.Sprintf("%d", i)])
					if val == "" {
						val = strings.TrimSpace(note)
					}
					if !approved || val == "" {
						ansObj[qid] = map[string]any{"answers": []string{}}
					} else if q.MultiSelect && strings.Contains(val, ", ") {
						parts := strings.Split(val, ", ")
						for pi := range parts {
							parts[pi] = strings.TrimSpace(parts[pi])
						}
						ansObj[qid] = map[string]any{"answers": parts}
					} else {
						ansObj[qid] = map[string]any{"answers": []string{val}}
					}
				}
				_ = sendJSON(map[string]any{
					"jsonrpc": "2.0",
					"id":      reqID,
					"result":  map[string]any{"answers": ansObj},
				})
			case "turn/completed":
				emit(LiveEvent{RunID: req.RunID, Harness: "codex", Scope: scopeName, SessionID: threadID, Status: "completed"})
				return
			}
		}
		if runCtx.Err() != nil {
			emit(LiveEvent{RunID: req.RunID, Harness: "codex", Scope: scopeName, SessionID: threadID, Status: "cancelled"})
			return
		}
		emit(LiveEvent{RunID: req.RunID, Harness: "codex", Scope: scopeName, SessionID: threadID, Status: "completed"})
	}()

	return threadID, cancelFn, nil
}

func (c *codexAdapter) startExecJSONRun(
	ctx context.Context,
	scopes *scope.Manager,
	scopeName, bin, hostCwd string,
	readOnly bool,
	req RunRequest,
	emit EventCallback,
) (string, func(), error) {
	args := []string{"exec", "--json"}
	if readOnly || req.PermissionMode == "plan" {
		args = append(args, "-s", "read-only")
	} else if req.PermissionMode == "workspace-write" {
		args = append(args, "--full-auto")
	} else if req.PermissionMode == "auto" {
		args = append(args, "--dangerously-bypass-approvals-and-sandbox")
	}
	if req.Model != "" {
		args = append(args, "-m", req.Model)
	}
	if req.Effort != "" {
		args = append(args, "-c", "model_reasoning_effort="+req.Effort)
	}
	if req.SessionID != "" {
		args = append(args, "resume", req.SessionID, req.Prompt)
	} else {
		args = append(args, req.Prompt)
	}

	runCtx, cancel := context.WithCancel(ctx)
	cmd := scopes.ExecInScope(runCtx, scopeName, hostCwd, bin, args...)
	stdout, err := cmd.StdoutPipe()
	if err != nil {
		cancel()
		return "", nil, err
	}
	if err := cmd.Start(); err != nil {
		cancel()
		return "", nil, err
	}
	sessID := req.SessionID
	if sessID == "" {
		sessID = "codex_" + randHex(4)
	}
	go func() {
		defer cancel()
		sc := bufio.NewScanner(stdout)
		sc.Buffer(make([]byte, 64*1024), 16*1024*1024)
		idx := 0
		curSession := sessID
		for sc.Scan() {
			var obj map[string]any
			if json.Unmarshal(sc.Bytes(), &obj) != nil {
				continue
			}
			if tid := strVal(obj["thread_id"]); tid != "" {
				curSession = tid
			}
			if strVal(obj["type"]) == "item.completed" {
				if item, ok := obj["item"].(map[string]any); ok {
					if txt := strings.TrimSpace(strVal(item["text"])); txt != "" {
						emit(LiveEvent{
							RunID: req.RunID, Harness: "codex", Scope: scopeName, SessionID: curSession, Status: "running",
							Event: TranscriptEvent{Index: idx, Kind: "assistant_text", Content: txt, Timestamp: time.Now().Unix()},
						})
						idx++
					}
				}
			}
		}
		if werr := cmd.Wait(); werr != nil {
			if runCtx.Err() != nil {
				emit(LiveEvent{RunID: req.RunID, Harness: "codex", Scope: scopeName, SessionID: curSession, Status: "cancelled"})
				return
			}
			emit(LiveEvent{
				RunID: req.RunID, Harness: "codex", Scope: scopeName, SessionID: curSession, Status: "error",
				Event: TranscriptEvent{Index: idx, Kind: "error", Content: werr.Error(), Timestamp: time.Now().Unix()},
			})
			return
		}
		emit(LiveEvent{RunID: req.RunID, Harness: "codex", Scope: scopeName, SessionID: curSession, Status: "completed"})
	}()
	return sessID, cancel, nil
}

func cleanCodexUserMessage(raw string) string {
	s := strings.TrimSpace(raw)
	if s == "" {
		return ""
	}
	// Strip known XML/HTML-like harness injection tags
	for _, tag := range []string{
		"INSTRUCTIONS",
		"environment_context",
		"permissions instructions",
		"external_codex_apps_open_page",
		"external_codex_apps_close_page",
		"external_codex_apps",
		"collaboration_mode",
		"app-context",
		"subagent_notification",
		"turn_aborted",
		"OPENREINS_FEISHU_DELIVERY",
	} {
		s = stripTagBlock(s, "<"+tag+">", "</"+tag+">")
	}
	// Also strip `# AGENTS.md instructions for ...` leading header lines
	if strings.HasPrefix(s, "# AGENTS.md instructions") {
		if idx := strings.Index(s, "\n"); idx >= 0 {
			s = strings.TrimSpace(s[idx+1:])
		} else {
			return ""
		}
	}
	return strings.TrimSpace(s)
}

func summarizeCodexRollout(path string) (sessionID, cwd, title string, skip bool) {
	f, err := os.Open(path)
	if err != nil {
		return "", "", "", true
	}
	defer f.Close()
	sc := bufio.NewScanner(f)
	sc.Buffer(make([]byte, 32*1024), 8*1024*1024)
	for i := 0; i < 120 && sc.Scan(); i++ {
		var obj map[string]any
		if json.Unmarshal(sc.Bytes(), &obj) != nil {
			continue
		}
		tp := strVal(obj["type"])
		pl, _ := obj["payload"].(map[string]any)
		if pl == nil {
			continue
		}
		if tp == "session_meta" {
			if srcMap, ok := pl["source"].(map[string]any); ok {
				if _, isSub := srcMap["subagent"]; isSub {
					return "", "", "", true
				}
			}
			if sessionID == "" {
				sessionID = firstNonEmpty(strVal(pl["session_id"]), strVal(pl["id"]))
			}
			if cwd == "" {
				cwd = strVal(pl["cwd"])
			}
		}
		if tp == "response_item" && strVal(pl["type"]) == "message" && strVal(pl["role"]) == "user" && title == "" {
			txt := cleanCodexUserMessage(extractCodexContentText(pl["content"]))
			if txt != "" {
				title = truncateStr(strings.ReplaceAll(txt, "\n", " "), 80)
			}
		}
		if sessionID != "" && cwd != "" && title != "" {
			break
		}
	}
	if title == "" {
		skip = true
	}
	return sessionID, cwd, title, skip
}

func extractCodexContentText(v any) string {
	switch t := v.(type) {
	case string:
		return strings.TrimSpace(t)
	case []any:
		var parts []string
		for _, item := range t {
			if m, ok := item.(map[string]any); ok {
				if txt := firstNonEmpty(strVal(m["text"]), strVal(m["input_text"])); txt != "" {
					parts = append(parts, txt)
				}
			}
		}
		return strings.TrimSpace(strings.Join(parts, "\n"))
	}
	return ""
}
