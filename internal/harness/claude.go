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

type claudeAdapter struct{}

func NewClaudeAdapter() Adapter { return &claudeAdapter{} }
func (c *claudeAdapter) ID() string { return "claude-code" }
func (c *claudeAdapter) Tier() int  { return 1 }

func claudeProjectDirs(scopes *scope.Manager) []struct {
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
		}{scopes.DefaultScope(), filepath.Join(scopes.WSLHome, ".claude", "projects")})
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
			}{"windows", filepath.Join(base, ".claude", "projects")})
		}
	}
	return out
}

func (c *claudeAdapter) ListSessions(ctx context.Context, scopes *scope.Manager, limit int) ([]SessionSummary, error) {
	if limit <= 0 {
		limit = 30
	}
	type candidate struct {
		scope string
		path  string
		mtime int64
	}
	var files []candidate
	for _, root := range claudeProjectDirs(scopes) {
		_ = filepath.WalkDir(root.dir, func(p string, d os.DirEntry, err error) error {
			if err != nil || d.IsDir() {
				return nil
			}
			if strings.HasSuffix(d.Name(), ".jsonl") && !strings.Contains(filepath.ToSlash(p), "/subagents/") {
				if info, ierr := d.Info(); ierr == nil {
					files = append(files, candidate{scope: root.scope, path: p, mtime: info.ModTime().Unix()})
				}
			}
			return nil
		})
	}
	sort.Slice(files, func(i, j int) bool { return files[i].mtime > files[j].mtime })
	if maxCand := limit*2 + 20; len(files) > maxCand {
		files = files[:maxCand]
	}

	out := make([]SessionSummary, 0, minInt(limit, len(files)))
	for _, f := range files {
		sid, cwd, title := summarizeClaudeJSONL(f.path)
		if title == "" {
			continue
		}
		if sid == "" {
			sid = strings.TrimSuffix(filepath.Base(f.path), ".jsonl")
		}
		out = append(out, SessionSummary{
			ID:        sid,
			Harness:   "claude-code",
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

func (c *claudeAdapter) GetTranscript(ctx context.Context, scopes *scope.Manager, scopeName, sessionID string) ([]TranscriptEvent, error) {
	target := c.findSessionFile(scopes, sessionID)
	if target == "" {
		return nil, fmt.Errorf("claude session %s not found", sessionID)
	}
	return ParseClaudeTranscriptFile(target)
}

func (c *claudeAdapter) findSessionFile(scopes *scope.Manager, sessionID string) string {
	cleanID := filepath.Base(sessionID)
	for _, root := range claudeProjectDirs(scopes) {
		found := ""
		_ = filepath.WalkDir(root.dir, func(p string, d os.DirEntry, err error) error {
			if err != nil || d.IsDir() || found != "" {
				return nil
			}
			if d.Name() == cleanID+".jsonl" {
				found = p
				return filepath.SkipAll
			}
			return nil
		})
		if found != "" {
			return found
		}
	}
	return ""
}

// ParseClaudeTranscriptFile parses a Claude Code .jsonl transcript into normalized events.
func ParseClaudeTranscriptFile(path string) ([]TranscriptEvent, error) {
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
		tp := strVal(obj["type"])
		if tp != "user" && tp != "assistant" {
			continue
		}
		ts := parseTimestampUnix(strVal(obj["timestamp"]))
		msg, _ := obj["message"].(map[string]any)
		if msg == nil {
			continue
		}
		if s, ok := msg["content"].(string); ok && strings.TrimSpace(s) != "" {
			kind := "user"
			clean := strings.TrimSpace(s)
			if tp == "assistant" {
				kind = "assistant_text"
			} else {
				clean = cleanClaudeUserText(clean)
			}
			if clean != "" {
				events = append(events, TranscriptEvent{Index: idx, Kind: kind, Content: clean, Timestamp: ts})
				idx++
			}
			continue
		}
		blocks, _ := msg["content"].([]any)
		for _, blk := range blocks {
			bm, ok := blk.(map[string]any)
			if !ok {
				continue
			}
			switch strVal(bm["type"]) {
			case "text":
				if txt := strings.TrimSpace(strVal(bm["text"])); txt != "" {
					kind := "user"
					if tp == "assistant" {
						kind = "assistant_text"
					} else {
						txt = cleanClaudeUserText(txt)
					}
					if txt != "" {
						events = append(events, TranscriptEvent{Index: idx, Kind: kind, Content: txt, Timestamp: ts})
						idx++
					}
				}
			case "tool_use":
				argsBytes, _ := json.Marshal(bm["input"])
				events = append(events, TranscriptEvent{
					Index:      idx,
					Kind:       "tool_call",
					ToolName:   strVal(bm["name"]),
					ToolID:     strVal(bm["id"]),
					ToolStatus: "success",
					ToolArgs:   truncateStr(string(argsBytes), 600),
					Timestamp:  ts,
				})
				idx++
			case "tool_result":
				outStr := extractToolResultText(bm["content"])
				if outStr != "" {
					events = append(events, TranscriptEvent{
						Index:      idx,
						Kind:       "tool_call",
						ToolID:     strVal(bm["tool_use_id"]),
						ToolName:   "tool_result",
						ToolStatus: "success",
						ToolOutput: truncateStr(outStr, 800),
						Timestamp:  ts,
					})
					idx++
				}
			}
		}
	}
	return events, nil
}

func (c *claudeAdapter) StartRun(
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
		base := scopes.WinUserWSLPath
		if scopes.HostOS == "windows" {
			base = scopes.WinUserProfile
		}
		bin = findClaudeWinExe(base)
		if scopes.HostOS == "linux" && bin != "" {
			if wp, ok := scope.ToWindowsPath(bin, scopes.Distro); ok {
				bin = wp
			}
		}
	} else {
		bin = findExec(scopes.WSLHome, "claude")
	}
	if bin == "" {
		return "", nil, fmt.Errorf("claude binary not found in scope %q", scopeName)
	}

	args := []string{
		"-p",
		"--output-format", "stream-json",
		"--input-format", "stream-json",
		"--verbose",
	}
	if req.Model != "" {
		args = append(args, "--model", req.Model)
	}
	if e := strings.ToLower(strings.TrimSpace(req.Effort)); e == "low" || e == "medium" || e == "high" || e == "max" {
		args = append(args, "--effort", e)
	}
	if req.SessionID != "" {
		args = append(args, "--resume", req.SessionID)
	}

	var mcpTmpFile string
	if readOnly {
		args = append(args, "--permission-mode", "plan")
	} else if req.PermissionMode == "plan" {
		args = append(args, "--permission-mode", "plan")
	} else if req.PermissionMode == "acceptEdits" {
		args = append(args, "--permission-mode", "acceptEdits")
	} else if req.PermissionMode == "auto" {
		args = append(args, "--dangerously-skip-permissions")
	} else if broker != nil && broker.LoopbackURL() != "" && scopeName != "windows" {
		// Wire OpenReins MCP permission bridge for real HITL tool approval
		if exe, err := os.Executable(); err == nil {
			cfgObj := map[string]any{
				"mcpServers": map[string]any{
					"reins_perm": map[string]any{
						"command": exe,
						"args": []string{
							"mcp-perm-bridge",
							"--broker-url", broker.LoopbackURL(),
							"--run-id", req.RunID,
						},
					},
				},
			}
			rawCfg, _ := json.Marshal(cfgObj)
			tmp, terr := os.CreateTemp("", "reins-claude-mcp-*.json")
			if terr == nil {
				_, _ = tmp.Write(rawCfg)
				_ = tmp.Close()
				mcpTmpFile = tmp.Name()
				args = append(args, "--mcp-config", mcpTmpFile, "--permission-prompt-tool", "mcp__reins_perm__approve")
			}
		}
	}

	runCtx, cancel := context.WithCancel(ctx)
	cmd := scopes.ExecInScope(runCtx, scopeName, hostCwd, bin, args...)
	stdin, err := cmd.StdinPipe()
	if err != nil {
		cancel()
		if mcpTmpFile != "" {
			_ = os.Remove(mcpTmpFile)
		}
		return "", nil, err
	}
	stdout, err := cmd.StdoutPipe()
	if err != nil {
		cancel()
		if mcpTmpFile != "" {
			_ = os.Remove(mcpTmpFile)
		}
		return "", nil, err
	}
	stderr, _ := cmd.StderrPipe()
	if err := cmd.Start(); err != nil {
		cancel()
		if mcpTmpFile != "" {
			_ = os.Remove(mcpTmpFile)
		}
		return "", nil, err
	}

	if broker != nil {
		broker.RegisterRunHook(req.RunID, "claude-code", emit)
	}

	// Send initial user turn over stream-json stdin
	var writeMu sync.Mutex
	writeLine := func(v any) error {
		b, err := json.Marshal(v)
		if err != nil {
			return err
		}
		writeMu.Lock()
		defer writeMu.Unlock()
		_, err = stdin.Write(append(b, '\n'))
		return err
	}
	_ = writeLine(map[string]any{
		"type": "user",
		"message": map[string]any{
			"role":    "user",
			"content": req.Prompt,
		},
	})

	sessID := req.SessionID
	if sessID == "" {
		sessID = "claude_" + randHex(4)
	}

	go func() {
		defer func() {
			_ = stdin.Close()
			if broker != nil {
				broker.UnregisterRunHook(req.RunID)
			}
			if mcpTmpFile != "" {
				_ = os.Remove(mcpTmpFile)
			}
			cancel()
		}()
		var stderrBuf strings.Builder
		if stderr != nil {
			go func() {
				esc := bufio.NewScanner(stderr)
				for esc.Scan() {
					if stderrBuf.Len() < 4096 {
						stderrBuf.WriteString(esc.Text() + "\n")
					}
				}
			}()
		}

		sc := bufio.NewScanner(stdout)
		sc.Buffer(make([]byte, 64*1024), 16*1024*1024)
		idx := 0
		curSession := sessID
		for sc.Scan() {
			var obj map[string]any
			if json.Unmarshal(sc.Bytes(), &obj) != nil {
				continue
			}
			if s := strVal(obj["session_id"]); s != "" {
				curSession = s
			}
			tp := strVal(obj["type"])
			switch tp {
			case "assistant":
				msg, _ := obj["message"].(map[string]any)
				if msg == nil {
					continue
				}
				blocks, _ := msg["content"].([]any)
				for _, blk := range blocks {
					bm, ok := blk.(map[string]any)
					if !ok {
						continue
					}
					switch strVal(bm["type"]) {
					case "text":
						if txt := strings.TrimSpace(strVal(bm["text"])); txt != "" {
							emit(LiveEvent{
								RunID: req.RunID, Harness: "claude-code", Scope: scopeName, SessionID: curSession, Status: "running",
								Event: TranscriptEvent{Index: idx, Kind: "assistant_text", Content: txt, Timestamp: time.Now().Unix()},
							})
							idx++
						}
					case "tool_use":
						ab, _ := json.Marshal(bm["input"])
						emit(LiveEvent{
							RunID: req.RunID, Harness: "claude-code", Scope: scopeName, SessionID: curSession, Status: "running",
							Event: TranscriptEvent{
								Index: idx, Kind: "tool_call", ToolName: strVal(bm["name"]), ToolID: strVal(bm["id"]),
								ToolStatus: "running", ToolArgs: truncateStr(string(ab), 600), Timestamp: time.Now().Unix(),
							},
						})
						idx++
					}
				}
			case "control_request":
				// Claude Code stream-json control_request HITL hook (approvals & AskUserQuestion)
				if broker != nil {
					reqID := strVal(obj["request_id"])
					reqBody, _ := obj["request"].(map[string]any)
					toolName := strVal(reqBody["tool_name"])
					ab, _ := json.Marshal(reqBody["input"])
					qs, isQ := ParseToolQuestions(toolName, string(ab))
					pKind := "approval"
					evKind := "approval_request"
					if isQ {
						pKind = "question"
						evKind = "question_request"
					}
					prompt := ApprovalPrompt{
						ApprovalID: "apr_" + randHex(6),
						Kind:       pKind,
						RunID:      req.RunID,
						Harness:    "claude-code",
						SessionID:  curSession,
						ToolName:   toolName,
						ToolArgs:   truncateStr(string(ab), 1600),
						Questions:  qs,
						CreatedAt:  time.Now().Unix(),
					}
					approved, note, answers, _ := broker.RequestDecision(runCtx, prompt, func(p ApprovalPrompt) {
						emit(LiveEvent{
							RunID: req.RunID, Harness: "claude-code", Scope: scopeName, SessionID: curSession, Status: "waiting_approval",
							Event: TranscriptEvent{Index: idx, Kind: evKind, ToolName: p.ToolName, ToolArgs: p.ToolArgs, Questions: p.Questions, ApprovalID: p.ApprovalID, Timestamp: p.CreatedAt},
						})
						idx++
					})
					ap := approved
					emit(LiveEvent{
						RunID: req.RunID, Harness: "claude-code", Scope: scopeName, SessionID: curSession, Status: "running",
						Event: TranscriptEvent{Index: idx, Kind: "approval_resolved", ToolName: toolName, ApprovalID: prompt.ApprovalID, Approved: &ap, Content: note, Timestamp: time.Now().Unix()},
					})
					idx++
					respPayload := map[string]any{"behavior": "deny", "message": "Denied by user"}
					if approved {
						updatedInput := reqBody["input"]
						if isQ {
							updatedInput = BuildClaudeUpdatedQuestionInput(reqBody["input"], answers, note)
						}
						respPayload = map[string]any{"behavior": "allow", "updatedInput": updatedInput}
					}
					_ = writeLine(map[string]any{
						"type": "control_response",
						"response": map[string]any{
							"subtype":    "success",
							"request_id": reqID,
							"response":   respPayload,
						},
					})
				}
			case "result":
				resTxt := strings.TrimSpace(strVal(obj["result"]))
				isErr, _ := obj["is_error"].(bool)
				status := "completed"
				if isErr {
					status = "error"
				}
				if resTxt != "" && isErr {
					emit(LiveEvent{
						RunID: req.RunID, Harness: "claude-code", Scope: scopeName, SessionID: curSession, Status: status,
						Event: TranscriptEvent{Index: idx, Kind: "error", Content: resTxt, Timestamp: time.Now().Unix()},
					})
				} else {
					emit(LiveEvent{RunID: req.RunID, Harness: "claude-code", Scope: scopeName, SessionID: curSession, Status: status})
				}
				_ = stdin.Close()
				_ = cmd.Wait()
				return
			}
		}
		if werr := cmd.Wait(); werr != nil {
			if runCtx.Err() != nil {
				emit(LiveEvent{RunID: req.RunID, Harness: "claude-code", Scope: scopeName, SessionID: curSession, Status: "cancelled"})
				return
			}
			msg := strings.TrimSpace(stderrBuf.String())
			if msg == "" {
				msg = werr.Error()
			}
			emit(LiveEvent{
				RunID: req.RunID, Harness: "claude-code", Scope: scopeName, SessionID: curSession, Status: "error",
				Event: TranscriptEvent{Index: idx, Kind: "error", Content: msg, Timestamp: time.Now().Unix()},
			})
			return
		}
		emit(LiveEvent{RunID: req.RunID, Harness: "claude-code", Scope: scopeName, SessionID: curSession, Status: "completed"})
	}()

	return sessID, cancel, nil
}

func cleanClaudeUserText(s string) string {
	for _, tag := range []string{
		"local-command-caveat",
		"system-reminder",
		"command-name",
		"command-message",
		"command-args",
		"local-command-stdout",
		"OPENREINS_FEISHU_DELIVERY",
	} {
		s = stripTagBlock(s, "<"+tag+">", "</"+tag+">")
	}
	return strings.TrimSpace(s)
}

func summarizeClaudeJSONL(path string) (sessionID, cwd, title string) {
	f, err := os.Open(path)
	if err != nil {
		return "", "", ""
	}
	defer f.Close()
	sc := bufio.NewScanner(f)
	sc.Buffer(make([]byte, 32*1024), 4*1024*1024)
	for i := 0; i < 60 && sc.Scan(); i++ {
		var obj map[string]any
		if json.Unmarshal(sc.Bytes(), &obj) != nil {
			continue
		}
		if sessionID == "" {
			sessionID = strVal(obj["sessionId"])
		}
		if cwd == "" {
			cwd = strVal(obj["cwd"])
		}
		if title == "" && strVal(obj["type"]) == "user" {
			if msg, ok := obj["message"].(map[string]any); ok {
				if s, ok := msg["content"].(string); ok {
					if cs := cleanClaudeUserText(s); cs != "" {
						title = truncateStr(strings.ReplaceAll(cs, "\n", " "), 80)
					}
				} else if arr, ok := msg["content"].([]any); ok {
					for _, blk := range arr {
						if bm, ok := blk.(map[string]any); ok && strVal(bm["type"]) == "text" {
							t := cleanClaudeUserText(strVal(bm["text"]))
							if t != "" {
								title = truncateStr(strings.ReplaceAll(t, "\n", " "), 80)
								break
							}
						}
					}
				}
			}
		}
		if sessionID != "" && cwd != "" && title != "" {
			break
		}
	}
	return sessionID, cwd, title
}

func extractToolResultText(v any) string {
	switch t := v.(type) {
	case string:
		return strings.TrimSpace(t)
	case []any:
		var parts []string
		for _, item := range t {
			if m, ok := item.(map[string]any); ok {
				if txt := strVal(m["text"]); txt != "" {
					parts = append(parts, txt)
				}
			}
		}
		return strings.TrimSpace(strings.Join(parts, "\n"))
	}
	return ""
}
