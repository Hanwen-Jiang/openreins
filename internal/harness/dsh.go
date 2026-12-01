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
	"github.com/klauspost/compress/zstd"
)

type dshAdapter struct{}

func NewDSHAdapter() Adapter { return &dshAdapter{} }
func (d *dshAdapter) ID() string { return "dsh" }
func (d *dshAdapter) Tier() int  { return 1 }

func dshSessionsRoot(scopes *scope.Manager) string {
	if !scopes.HasScope("windows") {
		return ""
	}
	base := scopes.WinUserWSLPath
	if scopes.HostOS == "windows" {
		base = scopes.WinUserProfile
	}
	if base == "" {
		return ""
	}
	return filepath.Join(base, ".dsh", "sessions")
}

func (d *dshAdapter) ListSessions(ctx context.Context, scopes *scope.Manager, limit int) ([]SessionSummary, error) {
	root := dshSessionsRoot(scopes)
	if root == "" {
		return nil, nil
	}
	if limit <= 0 {
		limit = 30
	}
	type cand struct {
		path  string
		mtime int64
	}
	var files []cand
	_ = filepath.WalkDir(root, func(p string, de os.DirEntry, err error) error {
		if err != nil || de.IsDir() {
			return nil
		}
		if de.Name() == "session.v4.jsonl.zstd" {
			if info, ierr := de.Info(); ierr == nil {
				files = append(files, cand{path: p, mtime: info.ModTime().Unix()})
			}
		}
		return nil
	})
	sort.Slice(files, func(i, j int) bool { return files[i].mtime > files[j].mtime })
	if maxCand := limit*2 + 20; len(files) > maxCand {
		files = files[:maxCand]
	}

	out := make([]SessionSummary, 0, minInt(limit, len(files)))
	for _, f := range files {
		sid, cwd, title := summarizeDSHZstd(f.path)
		if title == "" {
			continue
		}
		if sid == "" {
			sid = strings.TrimPrefix(filepath.Base(filepath.Dir(f.path)), "session-")
		}
		out = append(out, SessionSummary{
			ID:        sid,
			Harness:   "dsh",
			Scope:     "windows",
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

func (d *dshAdapter) GetTranscript(ctx context.Context, scopes *scope.Manager, scopeName, sessionID string) ([]TranscriptEvent, error) {
	root := dshSessionsRoot(scopes)
	if root == "" {
		return nil, fmt.Errorf("dsh sessions directory unavailable")
	}
	cleanID := strings.TrimPrefix(filepath.Base(sessionID), "session-")
	var target string
	_ = filepath.WalkDir(root, func(p string, de os.DirEntry, err error) error {
		if err != nil || de.IsDir() || target != "" {
			return nil
		}
		if de.Name() == "session.v4.jsonl.zstd" && strings.Contains(filepath.Base(filepath.Dir(p)), cleanID) {
			target = p
			return filepath.SkipAll
		}
		return nil
	})
	if target == "" {
		return nil, fmt.Errorf("dsh session %s not found", sessionID)
	}
	return ParseDSHZstdFile(target)
}

// ParseDSHZstdFile decompresses a DeepSeek Harness session.v4.jsonl.zstd file into TranscriptEvents.
func ParseDSHZstdFile(path string) ([]TranscriptEvent, error) {
	f, err := os.Open(path)
	if err != nil {
		return nil, err
	}
	defer f.Close()
	zr, err := zstd.NewReader(f)
	if err != nil {
		return nil, err
	}
	defer zr.Close()

	sc := bufio.NewScanner(zr)
	sc.Buffer(make([]byte, 64*1024), 16*1024*1024)

	var events []TranscriptEvent
	idx := 0
	for sc.Scan() {
		var obj map[string]any
		if json.Unmarshal(sc.Bytes(), &obj) != nil {
			continue
		}
		tp := strVal(obj["type"])
		ts := parseTimestampUnix(strVal(obj["time"]))
		data, _ := obj["data"].(map[string]any)
		if data == nil {
			continue
		}
		switch tp {
		case "user/message":
			txt := extractDSHContent(data["content"])
			if txt != "" {
				events = append(events, TranscriptEvent{Index: idx, Kind: "user", Content: txt, Timestamp: ts})
				idx++
			}
		case "assistant/message":
			txt := extractDSHAssistantText(data["message"])
			if txt != "" {
				events = append(events, TranscriptEvent{Index: idx, Kind: "assistant_text", Content: txt, Timestamp: ts})
				idx++
			}
		case "tool/call":
			ab, _ := json.Marshal(data["arguments"])
			argStr := string(ab)
			if argStr == "null" {
				argStr = ""
			}
			events = append(events, TranscriptEvent{
				Index:      idx,
				Kind:       "tool_call",
				ToolName:   strVal(data["name"]),
				ToolID:     strVal(data["callId"]),
				ToolStatus: "success",
				ToolArgs:   truncateStr(argStr, 600),
				Timestamp:  ts,
			})
			idx++
		case "tool/result":
			outTxt := extractDSHAssistantText(data["message"])
			if outTxt != "" {
				events = append(events, TranscriptEvent{
					Index:      idx,
					Kind:       "tool_call",
					ToolName:   "tool_result",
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

func (d *dshAdapter) StartRun(
	ctx context.Context,
	scopes *scope.Manager,
	hostCwd string,
	readOnly bool,
	req RunRequest,
	broker *ApprovalBroker,
	emit EventCallback,
) (string, func(), error) {
	if !scopes.HasScope("windows") {
		return "", nil, fmt.Errorf("dsh requires windows scope")
	}
	winBase := scopes.WinUserWSLPath
	if scopes.HostOS == "windows" {
		winBase = scopes.WinUserProfile
	}
	binHost := findFirstExisting(
		scopes.WinPathToHostFS(`D:\Users\Lou\AppData\Local\Programs\DeepSeek Harness\resources\runtime\cli\bin\dsh.cmd`),
		scopes.WinPathToHostFS(`D:\Users\Lou\AppData\Local\Programs\DeepSeek Harness\resources\app.asar.unpacked\bin\dsh.cmd`),
		filepath.Join(winBase, "AppData", "Local", "Programs", "DeepSeek Harness", "resources", "runtime", "cli", "bin", "dsh.cmd"),
		filepath.Join(winBase, "AppData", "Local", "Programs", "DeepSeek Harness", "resources", "app.asar.unpacked", "bin", "dsh.cmd"),
	)
	if binHost == "" {
		return "", nil, fmt.Errorf("dsh.cmd binary not found")
	}
	binWin := binHost
	if scopes.HostOS == "linux" {
		if wp, ok := scope.ToWindowsPath(binHost, scopes.Distro); ok {
			binWin = wp
		}
	}

	prompt := req.Prompt
	if readOnly {
		prompt = "[READ-ONLY MODE: Inspect and analyze only; do NOT modify files.]\n\n" + prompt
	}
	args := []string{"-p", prompt}
	if req.SessionID != "" {
		args = append([]string{"--resume", req.SessionID}, args...)
	}

	runCtx, cancel := context.WithCancel(ctx)
	cmd := scopes.ExecInScope(runCtx, "windows", hostCwd, binWin, args...)
	stdout, err := cmd.StdoutPipe()
	if err != nil {
		cancel()
		return "", nil, err
	}
	stderr, _ := cmd.StderrPipe()
	if err := cmd.Start(); err != nil {
		cancel()
		return "", nil, err
	}
	sessID := req.SessionID
	if sessID == "" {
		sessID = "dsh_" + randHex(4)
	}
	go func() {
		defer cancel()
		var errOut strings.Builder
		if stderr != nil {
			go func() {
				esc := bufio.NewScanner(stderr)
				for esc.Scan() {
					if errOut.Len() < 4096 {
						errOut.WriteString(esc.Text() + "\n")
					}
				}
			}()
		}
		sc := bufio.NewScanner(stdout)
		sc.Buffer(make([]byte, 32*1024), 4*1024*1024)
		idx := 0
		var chunkBuf strings.Builder
		for sc.Scan() {
			ln := sc.Text()
			if ln == "" && chunkBuf.Len() == 0 {
				continue
			}
			chunkBuf.WriteString(ln + "\n")
			if chunkBuf.Len() > 600 || ln == "" {
				emit(LiveEvent{
					RunID: req.RunID, Harness: "dsh", Scope: "windows", SessionID: sessID, Status: "running",
					Event: TranscriptEvent{Index: idx, Kind: "assistant_text", Content: strings.TrimSpace(chunkBuf.String()), Timestamp: time.Now().Unix()},
				})
				chunkBuf.Reset()
				idx++
			}
		}
		if chunkBuf.Len() > 0 {
			emit(LiveEvent{
				RunID: req.RunID, Harness: "dsh", Scope: "windows", SessionID: sessID, Status: "running",
				Event: TranscriptEvent{Index: idx, Kind: "assistant_text", Content: strings.TrimSpace(chunkBuf.String()), Timestamp: time.Now().Unix()},
			})
		}
		if werr := cmd.Wait(); werr != nil {
			if runCtx.Err() != nil {
				emit(LiveEvent{RunID: req.RunID, Harness: "dsh", Scope: "windows", SessionID: sessID, Status: "cancelled"})
				return
			}
			msg := strings.TrimSpace(errOut.String())
			if msg == "" {
				msg = werr.Error()
			}
			emit(LiveEvent{
				RunID: req.RunID, Harness: "dsh", Scope: "windows", SessionID: sessID, Status: "error",
				Event: TranscriptEvent{Index: idx + 1, Kind: "error", Content: msg, Timestamp: time.Now().Unix()},
			})
			return
		}
		emit(LiveEvent{RunID: req.RunID, Harness: "dsh", Scope: "windows", SessionID: sessID, Status: "completed"})
	}()
	return sessID, cancel, nil
}

func summarizeDSHZstd(path string) (sessionID, cwd, title string) {
	f, err := os.Open(path)
	if err != nil {
		return "", "", ""
	}
	defer f.Close()
	zr, err := zstd.NewReader(f)
	if err != nil {
		return "", "", ""
	}
	defer zr.Close()
	sc := bufio.NewScanner(zr)
	sc.Buffer(make([]byte, 32*1024), 8*1024*1024)
	for i := 0; i < 40 && sc.Scan(); i++ {
		var obj map[string]any
		if json.Unmarshal(sc.Bytes(), &obj) != nil {
			continue
		}
		tp := strVal(obj["type"])
		if tp == "session" {
			if strVal(obj["parentSessionId"]) != "" {
				return "", "", ""
			}
			sessionID = strVal(obj["id"])
			cwd = strVal(obj["cwd"])
		}
		data, _ := obj["data"].(map[string]any)
		if data == nil {
			continue
		}
		if strVal(data["parentSessionId"]) != "" {
			return "", "", ""
		}
		if tp == "session/title" && strVal(data["title"]) != "" {
			title = strVal(data["title"])
		} else if tp == "user/message" && title == "" {
			if txt := extractDSHContent(data["content"]); txt != "" {
				title = truncateStr(strings.ReplaceAll(txt, "\n", " "), 80)
			}
		}
		if sessionID != "" && cwd != "" && title != "" {
			break
		}
	}
	return sessionID, cwd, title
}

func extractDSHContent(v any) string {
	switch t := v.(type) {
	case string:
		return strings.TrimSpace(t)
	case []any:
		var parts []string
		for _, blk := range t {
			if m, ok := blk.(map[string]any); ok {
				if txt := firstNonEmpty(strVal(m["text"]), strVal(m["content"])); txt != "" {
					parts = append(parts, txt)
				}
			}
		}
		return strings.TrimSpace(strings.Join(parts, "\n"))
	}
	return ""
}

func extractDSHAssistantText(v any) string {
	m, ok := v.(map[string]any)
	if !ok {
		return extractDSHContent(v)
	}
	if s := extractDSHContent(m["content"]); s != "" {
		return s
	}
	return strings.TrimSpace(strVal(m["text"]))
}
