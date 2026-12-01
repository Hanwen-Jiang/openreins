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
	"time"

	"github.com/Hanwen-Jiang/openreins/internal/scope"
)

// --- OpenCode Adapter (Tier-2) ---

type openCodeAdapter struct{}

func NewOpenCodeAdapter() Adapter { return &openCodeAdapter{} }
func (o *openCodeAdapter) ID() string { return "opencode" }
func (o *openCodeAdapter) Tier() int  { return 2 }

func (o *openCodeAdapter) ListSessions(ctx context.Context, scopes *scope.Manager, limit int) ([]SessionSummary, error) {
	if limit <= 0 {
		limit = 20
	}
	sessRoot := filepath.Join(scopes.WSLHome, ".local", "share", "opencode", "storage", "session")
	var out []SessionSummary
	_ = filepath.WalkDir(sessRoot, func(p string, d os.DirEntry, err error) error {
		if err != nil || d.IsDir() || !strings.HasSuffix(d.Name(), ".json") {
			return nil
		}
		raw, rerr := os.ReadFile(p)
		if rerr != nil {
			return nil
		}
		var m map[string]any
		if json.Unmarshal(raw, &m) == nil {
			id := firstNonEmpty(strVal(m["id"]), strings.TrimSuffix(d.Name(), ".json"))
			title := firstNonEmpty(strVal(m["title"]), "OpenCode "+id[:minInt(8, len(id))])
			info, _ := d.Info()
			var mt int64
			if info != nil {
				mt = info.ModTime().Unix()
			}
			out = append(out, SessionSummary{
				ID: id, Harness: "opencode", Scope: scopes.DefaultScope(), Title: title,
				CWD: strVal(m["directory"]), Status: "idle", UpdatedAt: mt,
			})
		}
		return nil
	})
	sort.Slice(out, func(i, j int) bool { return out[i].UpdatedAt > out[j].UpdatedAt })
	if len(out) > limit {
		out = out[:limit]
	}
	return out, nil
}

func (o *openCodeAdapter) GetTranscript(ctx context.Context, scopes *scope.Manager, scopeName, sessionID string) ([]TranscriptEvent, error) {
	return []TranscriptEvent{{Index: 0, Kind: "status", Content: "OpenCode session " + sessionID + " ready to continue via `opencode run --session`."}}, nil
}

func (o *openCodeAdapter) StartRun(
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
	bin := findExec(scopes.WSLHome, "opencode")
	if scopeName == "windows" {
		bin = whereWindows(ctx, "opencode.cmd")
	}
	if bin == "" {
		return "", nil, fmt.Errorf("opencode not found in scope %q", scopeName)
	}
	args := []string{"run", "--format", "json"}
	if req.SessionID != "" {
		args = append(args, "--session", req.SessionID)
	}
	if req.Model != "" {
		args = append(args, "--model", req.Model)
	}
	prompt := req.Prompt
	if readOnly {
		prompt = "[READ-ONLY MODE: Do not modify files.]\n" + prompt
	}
	args = append(args, prompt)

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
	sid := firstNonEmpty(req.SessionID, "opencode_"+randHex(4))
	go func() {
		defer cancel()
		sc := bufio.NewScanner(stdout)
		sc.Buffer(make([]byte, 32*1024), 8*1024*1024)
		idx := 0
		curSid := sid
		for sc.Scan() {
			var obj map[string]any
			if json.Unmarshal(sc.Bytes(), &obj) == nil {
				if s := strVal(obj["sessionID"]); s != "" {
					curSid = s
				}
				if part, ok := obj["part"].(map[string]any); ok {
					if txt := strings.TrimSpace(strVal(part["text"])); txt != "" {
						emit(LiveEvent{
							RunID: req.RunID, Harness: "opencode", Scope: scopeName, SessionID: curSid, Status: "running",
							Event: TranscriptEvent{Index: idx, Kind: "assistant_text", Content: txt, Timestamp: time.Now().Unix()},
						})
						idx++
					}
				}
			} else if ln := strings.TrimSpace(sc.Text()); ln != "" {
				emit(LiveEvent{
					RunID: req.RunID, Harness: "opencode", Scope: scopeName, SessionID: curSid, Status: "running",
					Event: TranscriptEvent{Index: idx, Kind: "assistant_text", Content: ln, Timestamp: time.Now().Unix()},
				})
				idx++
			}
		}
		if werr := cmd.Wait(); werr != nil && runCtx.Err() == nil {
			emit(LiveEvent{
				RunID: req.RunID, Harness: "opencode", Scope: scopeName, SessionID: curSid, Status: "error",
				Event: TranscriptEvent{Index: idx, Kind: "error", Content: werr.Error(), Timestamp: time.Now().Unix()},
			})
			return
		}
		emit(LiveEvent{RunID: req.RunID, Harness: "opencode", Scope: scopeName, SessionID: curSid, Status: "completed"})
	}()
	return sid, cancel, nil
}

// --- WorkBuddy (CodeBuddy) Adapter (Tier-2) ---

type codeBuddyAdapter struct{}

func NewCodeBuddyAdapter() Adapter { return &codeBuddyAdapter{} }
func (c *codeBuddyAdapter) ID() string { return "codebuddy" }
func (c *codeBuddyAdapter) Tier() int  { return 2 }

func (c *codeBuddyAdapter) ListSessions(ctx context.Context, scopes *scope.Manager, limit int) ([]SessionSummary, error) {
	if limit <= 0 {
		limit = 30
	}
	var roots []struct {
		scope string
		dir   string
	}
	if scopes.WSLHome != "" {
		roots = append(roots, struct {
			scope string
			dir   string
		}{scopes.DefaultScope(), filepath.Join(scopes.WSLHome, ".codebuddy", "projects")})
	}
	if scopes.HasScope("windows") && scopes.WinUserWSLPath != "" {
		roots = append(roots, struct {
			scope string
			dir   string
		}{"windows", filepath.Join(scopes.WinUserWSLPath, ".codebuddy", "projects")})
	}
	type cand struct {
		scope string
		path  string
		mtime int64
	}
	var cands []cand
	for _, r := range roots {
		_ = filepath.WalkDir(r.dir, func(p string, d os.DirEntry, err error) error {
			if err != nil || d.IsDir() || !strings.HasSuffix(d.Name(), ".jsonl") {
				return nil
			}
			if info, ierr := d.Info(); ierr == nil {
				cands = append(cands, cand{scope: r.scope, path: p, mtime: info.ModTime().Unix()})
			}
			return nil
		})
	}
	sort.Slice(cands, func(i, j int) bool { return cands[i].mtime > cands[j].mtime })
	if maxCand := limit*2 + 20; len(cands) > maxCand {
		cands = cands[:maxCand]
	}

	out := make([]SessionSummary, 0, minInt(limit, len(cands)))
	for _, f := range cands {
		sid, cwd, title := summarizeCodeBuddyJSONL(f.path)
		if title == "" {
			continue
		}
		if sid == "" {
			sid = strings.TrimSuffix(filepath.Base(f.path), ".jsonl")
		}
		out = append(out, SessionSummary{
			ID:        sid,
			Harness:   "codebuddy",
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

func (c *codeBuddyAdapter) GetTranscript(ctx context.Context, scopes *scope.Manager, scopeName, sessionID string) ([]TranscriptEvent, error) {
	var dirs []string
	if scopes.WSLHome != "" {
		dirs = append(dirs, filepath.Join(scopes.WSLHome, ".codebuddy", "projects"))
	}
	if scopes.HasScope("windows") && scopes.WinUserWSLPath != "" {
		dirs = append(dirs, filepath.Join(scopes.WinUserWSLPath, ".codebuddy", "projects"))
	}
	clean := filepath.Base(sessionID)
	for _, dir := range dirs {
		found := ""
		_ = filepath.WalkDir(dir, func(p string, d os.DirEntry, err error) error {
			if err == nil && !d.IsDir() && d.Name() == clean+".jsonl" {
				found = p
				return filepath.SkipAll
			}
			return nil
		})
		if found != "" {
			return ParseCodeBuddyTranscriptFile(found)
		}
	}
	return nil, fmt.Errorf("codebuddy session %s not found", sessionID)
}

func extractCodeBuddyContent(v any) string {
	switch t := v.(type) {
	case string:
		return strings.TrimSpace(t)
	case []any:
		var parts []string
		for _, blk := range t {
			if m, ok := blk.(map[string]any); ok {
				tp := strVal(m["type"])
				if tp == "" || tp == "input_text" || tp == "output_text" || tp == "text" {
					if txt := strings.TrimSpace(strVal(m["text"])); txt != "" {
						parts = append(parts, txt)
					}
				}
			}
		}
		return strings.TrimSpace(strings.Join(parts, "\n"))
	}
	return ""
}

func stripCodeBuddyDSML(s string) string {
	s = stripTagBlock(s, "<｜DSML｜", "</｜DSML｜function_calls>")
	s = stripTagBlock(s, "<｜｜DSML｜｜", "</｜｜DSML｜｜function_calls>")
	s = stripTagBlock(s, "<|DSML|", "</|DSML|function_calls>")
	if idx := strings.Index(s, "<｜｜DSML｜｜"); idx >= 0 {
		s = s[:idx]
	}
	if idx := strings.Index(s, "<｜DSML｜"); idx >= 0 {
		s = s[:idx]
	}
	if idx := strings.Index(s, "<|DSML|"); idx >= 0 {
		s = s[:idx]
	}
	return strings.TrimSpace(s)
}

func summarizeCodeBuddyJSONL(path string) (sessionID, cwd, title string) {
	f, err := os.Open(path)
	if err != nil {
		return "", "", ""
	}
	defer f.Close()
	sessionID = strings.TrimSuffix(filepath.Base(path), ".jsonl")
	sc := bufio.NewScanner(f)
	sc.Buffer(make([]byte, 32*1024), 4*1024*1024)
	for i := 0; i < 60 && sc.Scan(); i++ {
		var obj map[string]any
		if json.Unmarshal(sc.Bytes(), &obj) != nil {
			continue
		}
		if cwd == "" {
			cwd = strVal(obj["cwd"])
		}
		if strVal(obj["type"]) == "message" && strVal(obj["role"]) == "user" && title == "" {
			txt := extractCodeBuddyContent(obj["content"])
			if txt == "" {
				if msg, ok := obj["message"].(map[string]any); ok {
					txt = extractCodeBuddyContent(msg["content"])
				}
			}
			if txt != "" {
				title = truncateStr(strings.ReplaceAll(txt, "\n", " "), 80)
			}
		}
		if cwd != "" && title != "" {
			break
		}
	}
	return sessionID, cwd, title
}

// ParseCodeBuddyTranscriptFile parses a WorkBuddy (.codebuddy) JSONL transcript into TranscriptEvents.
func ParseCodeBuddyTranscriptFile(path string) ([]TranscriptEvent, error) {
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
		ts := parseTimestampUnix(strVal(obj["timestamp"]))
		switch strVal(obj["type"]) {
		case "message":
			role := strVal(obj["role"])
			rawContent := obj["content"]
			if rawContent == nil {
				if msg, ok := obj["message"].(map[string]any); ok {
					rawContent = msg["content"]
					if role == "" {
						role = strVal(msg["role"])
					}
				}
			}
			txt := extractCodeBuddyContent(rawContent)
			if role == "assistant" {
				txt = stripCodeBuddyDSML(txt)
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
		case "function_call":
			var argStr string
			if s, ok := obj["arguments"].(string); ok {
				argStr = s
			} else if obj["arguments"] != nil {
				ab, _ := json.Marshal(obj["arguments"])
				argStr = string(ab)
			}
			if argStr == "null" {
				argStr = ""
			}
			events = append(events, TranscriptEvent{
				Index:      idx,
				Kind:       "tool_call",
				ToolName:   strVal(obj["name"]),
				ToolID:     strVal(obj["callId"]),
				ToolStatus: "success",
				ToolArgs:   truncateStr(argStr, 600),
				Timestamp:  ts,
			})
			idx++
		case "function_call_output":
			if outTxt := strings.TrimSpace(strVal(obj["output"])); outTxt != "" {
				events = append(events, TranscriptEvent{
					Index:      idx,
					Kind:       "tool_call",
					ToolName:   "tool_result",
					ToolID:     strVal(obj["callId"]),
					ToolStatus: "success",
					ToolOutput: truncateStr(outTxt, 800),
					Timestamp:  ts,
				})
				idx++
			}
		}
	}
	return events, nil
}

func (c *codeBuddyAdapter) StartRun(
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
	bin := findExec(scopes.WSLHome, "codebuddy")
	if scopeName == "windows" {
		bin = whereWindows(ctx, "codebuddy.cmd")
	}
	if bin == "" {
		return "", nil, fmt.Errorf("codebuddy not found in scope %q", scopeName)
	}
	args := []string{"-p", "--output-format", "stream-json", req.Prompt}
	if readOnly || req.PermissionMode == "plan" {
		args = append([]string{"--permission-mode", "plan"}, args...)
	} else if req.PermissionMode == "auto" {
		args = append([]string{"-y"}, args...)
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
	sid := firstNonEmpty(req.SessionID, "cb_"+randHex(4))
	go func() {
		defer cancel()
		sc := bufio.NewScanner(stdout)
		sc.Buffer(make([]byte, 32*1024), 8*1024*1024)
		idx := 0
		for sc.Scan() {
			var obj map[string]any
			if json.Unmarshal(sc.Bytes(), &obj) == nil {
				if msg, ok := obj["message"].(map[string]any); ok {
					if arr, ok := msg["content"].([]any); ok {
						for _, blk := range arr {
							if bm, ok := blk.(map[string]any); ok && strVal(bm["type"]) == "text" {
								if txt := strings.TrimSpace(strVal(bm["text"])); txt != "" {
									emit(LiveEvent{
										RunID: req.RunID, Harness: "codebuddy", Scope: scopeName, SessionID: sid, Status: "running",
										Event: TranscriptEvent{Index: idx, Kind: "assistant_text", Content: txt, Timestamp: time.Now().Unix()},
									})
									idx++
								}
							}
						}
					}
				}
			}
		}
		_ = cmd.Wait()
		emit(LiveEvent{RunID: req.RunID, Harness: "codebuddy", Scope: scopeName, SessionID: sid, Status: "completed"})
	}()
	return sid, cancel, nil
}

// --- Trae & Qoder Adapters (Tier-2) ---

type genericDotDirAdapter struct {
	id      string
	dirName string
	cliName string
}

func NewTraeAdapter() Adapter  { return &genericDotDirAdapter{id: "trae", dirName: ".trae-cn", cliName: "trae"} }
func NewQoderAdapter() Adapter { return &genericDotDirAdapter{id: "qoder", dirName: ".qoder", cliName: "qoder"} }
func (g *genericDotDirAdapter) ID() string { return g.id }
func (g *genericDotDirAdapter) Tier() int  { return 2 }

func (g *genericDotDirAdapter) ListSessions(ctx context.Context, scopes *scope.Manager, limit int) ([]SessionSummary, error) {
	var dirs []struct {
		scope string
		dir   string
	}
	if scopes.WSLHome != "" {
		dirs = append(dirs, struct {
			scope string
			dir   string
		}{scopes.DefaultScope(), filepath.Join(scopes.WSLHome, g.dirName, "projects")})
	}
	if scopes.HasScope("windows") && scopes.WinUserWSLPath != "" {
		dirs = append(dirs, struct {
			scope string
			dir   string
		}{"windows", filepath.Join(scopes.WinUserWSLPath, g.dirName, "projects")})
	}
	var out []SessionSummary
	for _, d := range dirs {
		entries, err := os.ReadDir(d.dir)
		if err != nil {
			continue
		}
		for _, de := range entries {
			if !de.IsDir() {
				continue
			}
			info, _ := de.Info()
			var mt int64
			if info != nil {
				mt = info.ModTime().Unix()
			}
			out = append(out, SessionSummary{
				ID:        de.Name(),
				Harness:   g.id,
				Scope:     d.scope,
				Title:     g.id + " workspace: " + de.Name(),
				Status:    "idle",
				UpdatedAt: mt,
			})
		}
	}
	sort.Slice(out, func(i, j int) bool { return out[i].UpdatedAt > out[j].UpdatedAt })
	if limit > 0 && len(out) > limit {
		out = out[:limit]
	}
	return out, nil
}

func (g *genericDotDirAdapter) GetTranscript(ctx context.Context, scopes *scope.Manager, scopeName, sessionID string) ([]TranscriptEvent, error) {
	return []TranscriptEvent{{Index: 0, Kind: "status", Content: g.id + " project workspace metadata (" + sessionID + ")."}}, nil
}

func (g *genericDotDirAdapter) StartRun(
	ctx context.Context,
	scopes *scope.Manager,
	hostCwd string,
	readOnly bool,
	req RunRequest,
	broker *ApprovalBroker,
	emit EventCallback,
) (string, func(), error) {
	bin := findExec(scopes.WSLHome, g.cliName)
	if bin == "" && scopes.HasScope("windows") {
		bin = whereWindows(ctx, g.cliName)
	}
	if bin == "" {
		return "", nil, fmt.Errorf("%s CLI not installed; install CLI or use Handoff to Antigravity/Codex/Claude", g.id)
	}
	runCtx, cancel := context.WithCancel(ctx)
	cmd := scopes.ExecInScope(runCtx, scopes.DefaultScope(), hostCwd, bin, req.Prompt)
	out, err := cmd.CombinedOutput()
	if err != nil {
		cancel()
		return "", nil, err
	}
	sid := g.id + "_" + randHex(4)
	go func() {
		defer cancel()
		emit(LiveEvent{
			RunID: req.RunID, Harness: g.id, Scope: scopes.DefaultScope(), SessionID: sid, Status: "completed",
			Event: TranscriptEvent{Index: 0, Kind: "assistant_text", Content: strings.TrimSpace(string(out)), Timestamp: time.Now().Unix()},
		})
	}()
	return sid, cancel, nil
}
