package harness

import (
	"bufio"
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"os"
	"os/exec"
	"path/filepath"
	"regexp"
	"sort"
	"strings"
	"sync"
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

type agDBRow struct {
	ConversationID string `json:"conversation_id"`
	Title          string `json:"title"`
	WorkspaceURIs  string `json:"workspace_uris"`
	ProjectID      string `json:"project_id"`
	ParentID       string `json:"parent_conversation_id"`
	NestingDepth   int    `json:"nesting_depth"`
	Killed         int    `json:"killed"`
}

var (
	agDBCacheMu    sync.RWMutex
	agDBCachePath  string
	agDBCacheMtime int64
	agDBCacheRows  map[string]agDBRow
	agPathExtract  = regexp.MustCompile(`(/mnt/[a-zA-Z]/[^\s"'` + "`" + `<>\\),;]+|/home/[^\s"'` + "`" + `<>\\),;]+|[A-Za-z]:[/\\][^\s"'` + "`" + `<>),;]+)`)
	agBgTaskIDRe   = regexp.MustCompile(`task id:\s*(\S+/task-\d+)`)
)

func loadAGSummariesDB(ctx context.Context, home string) map[string]agDBRow {
	dbPath := filepath.Join(home, ".gemini", "antigravity", "conversation_summaries.db")
	st, err := os.Stat(dbPath)
	if err != nil {
		return nil
	}
	mt := st.ModTime().UnixNano()
	agDBCacheMu.RLock()
	if agDBCachePath == dbPath && agDBCacheMtime == mt && agDBCacheRows != nil {
		rows := agDBCacheRows
		agDBCacheMu.RUnlock()
		return rows
	}
	agDBCacheMu.RUnlock()

	tctx, cancel := context.WithTimeout(ctx, 2500*time.Millisecond)
	defer cancel()

	var raw []byte
	if sqliteBin, err := exec.LookPath("sqlite3"); err == nil {
		cmd := exec.CommandContext(tctx, sqliteBin, "-readonly", "-json", dbPath,
			"SELECT conversation_id, title, workspace_uris, project_id, parent_conversation_id, nesting_depth, CAST(killed AS INTEGER) AS killed FROM conversation_summaries")
		cmd.Stdin = strings.NewReader("")
		raw, _ = cmd.Output()
		if len(raw) == 0 {
			// Fallback for older schemas without project_id
			cmd2 := exec.CommandContext(tctx, sqliteBin, "-readonly", "-json", dbPath,
				"SELECT conversation_id, title, workspace_uris, parent_conversation_id, nesting_depth, CAST(killed AS INTEGER) AS killed FROM conversation_summaries")
			cmd2.Stdin = strings.NewReader("")
			raw, _ = cmd2.Output()
		}
	}
	if len(raw) == 0 {
		if pyBin, err := exec.LookPath("python3"); err == nil {
			script := `import json, sqlite3, sys
c = sqlite3.connect(f"file:{sys.argv[1]}?mode=ro", uri=True)
cols = {r[1] for r in c.execute("PRAGMA table_info(conversation_summaries)")}
if "project_id" in cols:
    q = "SELECT conversation_id, title, workspace_uris, project_id, parent_conversation_id, nesting_depth, killed FROM conversation_summaries"
    rows = [{"conversation_id": r[0] or "", "title": r[1] or "", "workspace_uris": r[2] or "", "project_id": r[3] or "", "parent_conversation_id": r[4] or "", "nesting_depth": int(r[5] or 0), "killed": int(r[6] or 0)} for r in c.execute(q)]
else:
    q = "SELECT conversation_id, title, workspace_uris, parent_conversation_id, nesting_depth, killed FROM conversation_summaries"
    rows = [{"conversation_id": r[0] or "", "title": r[1] or "", "workspace_uris": r[2] or "", "project_id": "", "parent_conversation_id": r[3] or "", "nesting_depth": int(r[4] or 0), "killed": int(r[5] or 0)} for r in c.execute(q)]
print(json.dumps(rows))`
			cmd := exec.CommandContext(tctx, pyBin, "-c", script, dbPath)
			cmd.Stdin = strings.NewReader("")
			raw, _ = cmd.Output()
		}
	}
	if len(raw) == 0 {
		return nil
	}
	var list []agDBRow
	if json.Unmarshal(raw, &list) != nil {
		return nil
	}
	out := make(map[string]agDBRow, len(list))
	for _, r := range list {
		if r.ConversationID != "" {
			out[r.ConversationID] = r
		}
	}
	agDBCacheMu.Lock()
	agDBCachePath = dbPath
	agDBCacheMtime = mt
	agDBCacheRows = out
	agDBCacheMu.Unlock()
	return out
}

func decodeAGAllWorkspaceURIs(raw string, scopes *scope.Manager) []string {
	raw = strings.TrimSpace(raw)
	if raw == "" {
		return nil
	}
	var uris []string
	if json.Unmarshal([]byte(raw), &uris) != nil {
		return nil
	}
	var out []string
	seen := make(map[string]bool, len(uris))
	for _, u := range uris {
		if n := normalizeWorkspaceURIOrPath(u, scopes); n != "" && !seen[n] {
			seen[n] = true
			out = append(out, n)
		}
	}
	return out
}

func pickPreferredAGWorkspaceURI(uris []string) string {
	if len(uris) == 0 {
		return ""
	}
	for _, u := range uris {
		if strings.HasPrefix(strings.ToLower(u), "/mnt/") {
			return u
		}
	}
	for _, u := range uris {
		if !strings.HasPrefix(u, "/home/") {
			return u
		}
	}
	return uris[0]
}

func decodeAGWorkspaceURIs(raw string, scopes *scope.Manager) string {
	return pickPreferredAGWorkspaceURI(decodeAGAllWorkspaceURIs(raw, scopes))
}

func normalizeWorkspaceURIOrPath(raw string, scopes *scope.Manager) string {
	s := strings.TrimSpace(raw)
	if s == "" {
		return ""
	}
	if strings.HasPrefix(s, "file://") {
		s = strings.TrimPrefix(s, "file://")
		if dec, err := url.PathUnescape(s); err == nil {
			s = dec
		}
		// Handle file:///e:/foo -> e:/foo
		if len(s) >= 3 && s[0] == '/' && ((s[1] >= 'a' && s[1] <= 'z') || (s[1] >= 'A' && s[1] <= 'Z')) && s[2] == ':' {
			s = s[1:]
		}
	}
	s = strings.TrimRight(s, `/\`)
	if scopes != nil {
		s = scopes.WinPathToHostFS(s)
	}
	return s
}

func (a *antigravityAdapter) ListSessions(ctx context.Context, scopes *scope.Manager, limit int) ([]SessionSummary, error) {
	home := scopes.WSLHome
	if home == "" {
		home, _ = os.UserHomeDir()
	}
	if limit <= 0 {
		limit = 40
	}
	brainDir := filepath.Join(home, ".gemini", "antigravity", "brain")
	entries, err := os.ReadDir(brainDir)
	if err != nil {
		return nil, nil
	}

	type cand struct {
		cid   string
		tpath string
		mtime int64
	}
	var cands []cand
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
		cands = append(cands, cand{cid: cid, tpath: tpath, mtime: st.ModTime().Unix()})
	}
	sort.Slice(cands, func(i, j int) bool { return cands[i].mtime > cands[j].mtime })
	// Only inspect top candidates so large history stays fast
	if maxCand := limit*2 + 25; len(cands) > maxCand {
		cands = cands[:maxCand]
	}

	dbRows := loadAGSummariesDB(ctx, home)

	// Merge live run states if LS is running
	liveStates := map[string]struct {
		title      string
		state      string
		isSubagent bool
	}{}
	parentRunningSub := map[string]bool{}
	if dm, derr := discoverAGDaemon(home); derr == nil {
		var lsOut struct {
			Conversations []struct {
				ID       string `json:"id"`
				Metadata struct {
					ParentConversationID string `json:"parentConversationId"`
					RootConversationID   string `json:"rootConversationId"`
				} `json:"metadata"`
				Annotations struct {
					Title string `json:"title"`
				} `json:"annotations"`
				State struct {
					Summary  string `json:"summary"`
					RunState string `json:"runState"`
				} `json:"state"`
			} `json:"conversations"`
		}
		if dm.call(ctx, "ListConversations", map[string]any{"pageSize": 80, "includeArchived": false}, &lsOut) == nil {
			for _, c := range lsOut.Conversations {
				t := strings.TrimSpace(c.Annotations.Title)
				if t == "" {
					t = strings.TrimSpace(c.State.Summary)
				}
				st := "idle"
				if c.State.RunState == "RUN_STATE_RUNNING" {
					st = "running"
					if p := strings.TrimSpace(c.Metadata.ParentConversationID); p != "" && p != c.ID {
						parentRunningSub[p] = true
					}
					if r := strings.TrimSpace(c.Metadata.RootConversationID); r != "" && r != c.ID {
						parentRunningSub[r] = true
					}
				}
				isSub := c.Metadata.ParentConversationID != "" || (c.Metadata.RootConversationID != "" && c.Metadata.RootConversationID != c.ID)
				liveStates[c.ID] = struct {
					title      string
					state      string
					isSubagent bool
				}{title: t, state: st, isSubagent: isSub}
			}
		}
	}

	var list []SessionSummary
	for _, c := range cands {
		dbRow, hasDB := dbRows[c.cid]
		if hasDB && (dbRow.ParentID != "" || dbRow.NestingDepth > 0 || dbRow.Killed != 0) {
			continue
		}
		ls, hasLS := liveStates[c.cid]
		if hasLS && ls.isSubagent {
			continue
		}

		title := ""
		cwd := ""
		if hasLS {
			title = ls.title
		}
		var dbURIs []string
		if hasDB {
			if title == "" {
				title = strings.TrimSpace(dbRow.Title)
			}
			dbURIs = decodeAGAllWorkspaceURIs(dbRow.WorkspaceURIs, scopes)
			cwd = pickPreferredAGWorkspaceURI(dbURIs)
		}

		if title == "" || cwd == "" || !hasDB || len(dbURIs) > 1 {
			tTitle, tCWD, isSub := extractAGMetaFromTranscript(c.tpath, scopes)
			if isSub {
				continue
			}
			if title == "" {
				title = tTitle
			}
			if tCWD != "" {
				if cwd == "" {
					cwd = tCWD
				} else {
					lt := strings.ToLower(tCWD)
					for _, u := range dbURIs {
						lu := strings.ToLower(u)
						if strings.EqualFold(lt, lu) || strings.HasPrefix(lt, lu+"/") {
							cwd = tCWD
							break
						}
					}
				}
			}
		}

		status := "idle"
		if hasLS {
			status = ls.state
		}
		if status != "running" {
			if parentRunningSub[c.cid] {
				status = "running"
			} else if hasExec, hasSched := inspectAGBackgroundActivity(home, c.cid); hasExec || hasSched {
				status = "running"
			}
		}
		// Skip empty 0-prompt shell sessions unless currently active
		if strings.TrimSpace(title) == "" && status != "running" {
			continue
		}
		if title == "" {
			title = "Session " + c.cid[:8]
		}
		list = append(list, SessionSummary{
			ID:        c.cid,
			Harness:   "antigravity",
			Scope:     scopes.DefaultScope(),
			Title:     truncateStr(strings.ReplaceAll(strings.TrimSpace(title), "\n", " "), 80),
			CWD:       cwd,
			Status:    status,
			UpdatedAt: c.mtime,
		})
		if len(list) >= limit {
			break
		}
	}
	return list, nil
}

func (a *antigravityAdapter) GetTranscript(ctx context.Context, scopes *scope.Manager, scopeName, sessionID string) ([]TranscriptEvent, error) {
	home := scopes.WSLHome
	if home == "" {
		home, _ = os.UserHomeDir()
	}
	resolvedID := resolveAGConversationID(home, sessionID)
	logsDir := filepath.Join(home, ".gemini", "antigravity", "brain", filepath.Base(resolvedID), ".system_generated", "logs")
	tpath := filepath.Join(logsDir, "transcript.jsonl")

	f, err := os.Open(tpath)
	if err != nil {
		return nil, err
	}
	defer f.Close()

	var rawEntries []map[string]any
	neededFullSteps := map[int]bool{}

	sc := bufio.NewScanner(f)
	sc.Buffer(make([]byte, 64*1024), 16*1024*1024)
	for sc.Scan() {
		rawLine := sc.Bytes()
		if len(bytes.TrimSpace(rawLine)) == 0 {
			continue
		}
		if !bytes.Contains(rawLine, []byte(`"USER_INPUT"`)) &&
			!bytes.Contains(rawLine, []byte(`"SYSTEM_MESSAGE"`)) &&
			!bytes.Contains(rawLine, []byte(`"PLANNER_RESPONSE"`)) {
			continue
		}
		var obj map[string]any
		if json.Unmarshal(rawLine, &obj) != nil {
			continue
		}
		typ := strVal(obj["type"])
		if typ != "USER_INPUT" && typ != "SYSTEM_MESSAGE" && typ != "PLANNER_RESPONSE" {
			continue
		}
		if trunc, ok := obj["truncated_fields"].([]any); ok && len(trunc) > 0 {
			if step, sok := asInt(obj["step_index"]); sok {
				neededFullSteps[step] = true
			}
		}
		rawEntries = append(rawEntries, obj)
	}

	fullByStep := map[int]map[string]any{}
	if len(neededFullSteps) > 0 {
		if ff, ferr := os.Open(filepath.Join(logsDir, "transcript_full.jsonl")); ferr == nil {
			fsc := bufio.NewScanner(ff)
			fsc.Buffer(make([]byte, 64*1024), 16*1024*1024)
			for fsc.Scan() {
				fln := fsc.Bytes()
				if len(bytes.TrimSpace(fln)) == 0 {
					continue
				}
				if !bytes.Contains(fln, []byte(`"USER_INPUT"`)) &&
					!bytes.Contains(fln, []byte(`"SYSTEM_MESSAGE"`)) &&
					!bytes.Contains(fln, []byte(`"PLANNER_RESPONSE"`)) {
					continue
				}
				var stepHdr struct {
					StepIndex *int `json:"step_index"`
				}
				if json.Unmarshal(fln, &stepHdr) != nil || stepHdr.StepIndex == nil || !neededFullSteps[*stepHdr.StepIndex] {
					continue
				}
				var obj map[string]any
				if json.Unmarshal(fln, &obj) == nil {
					fullByStep[*stepHdr.StepIndex] = obj
				}
			}
			ff.Close()
		}
	}

	var events []TranscriptEvent
	idx := 0
	for _, obj := range rawEntries {
		if trunc, ok := obj["truncated_fields"].([]any); ok && len(trunc) > 0 {
			if step, sok := asInt(obj["step_index"]); sok {
				if full, ok := fullByStep[step]; ok {
					obj = full
				}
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
		case "SYSTEM_MESSAGE":
			txt := extractSystemMessageUserPrompt(strVal(obj["content"]))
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
					toolName := strVal(m["name"])
					if toolName == "update_focus" || toolName == "update_steps" {
						continue
					}
					rawArgs := m["args"]
					if rawArgs == nil {
						rawArgs = m["arguments"]
					}
					toolArgs := formatAGToolArgs(rawArgs)
					maxArgLen := 900
					if toolName == "ask_question" {
						maxArgLen = 2400
					}
					events = append(events, TranscriptEvent{
						Index:      idx,
						Kind:       "tool_call",
						ToolName:   toolName,
						ToolID:     strVal(m["id"]),
						ToolStatus: "success",
						ToolArgs:   truncateStr(toolArgs, maxArgLen),
						Timestamp:  ts,
					})
					idx++
				}
			}
			if content := strings.TrimSpace(strVal(obj["content"])); content != "" {
				cleanContent, _, hasQ := ParseOpenReinsQuestionsTag(content)
				if cleanContent != "" || !hasQ {
					if cleanContent == "" {
						cleanContent = content
					}
					events = append(events, TranscriptEvent{Index: idx, Kind: "assistant_text", Content: cleanContent, Timestamp: ts})
					idx++
				}
			}
		}
	}
	return events, nil
}

const agRemoteProtocolBlock = "\n\n<OPENREINS_REMOTE_PROTOCOL>\nThe user is interacting remotely via OpenReins (Web Workbench / Feishu). Do NOT invoke the local IDE-only `ask_question` tool (it blocks on a desktop modal). Whenever you need clarifying choices from the user (including `/grill-me`), write brief context in Markdown and end your message with:\n<OPENREINS_QUESTIONS>\n[{\"header\":\"Topic\",\"question\":\"Your question?\",\"multi_select\":false,\"options\":[\"(Recommended) Option A\",\"Option B\"]}]\n</OPENREINS_QUESTIONS>\nThen end your turn and wait for the user's reply.\n</OPENREINS_REMOTE_PROTOCOL>"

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
	} else if req.PermissionMode == "request_review" {
		prompt = "[PERMISSION MODE: Request review before running commands.]\n\n" + prompt
	}
	prompt += agRemoteProtocolBlock
	model := ResolveAntigravityModelID(req.Model, req.Effort)

	convID := resolveAGConversationID(home, strings.TrimSpace(req.SessionID))
	baselineIdx := 0
	startMaxStep := -1
	if convID == "" {
		var created struct {
			Conversation struct {
				ID string `json:"id"`
			} `json:"conversation"`
		}
		projID := resolveAGProjectIDForCWD(ctx, home, hostCwd, scopes)
		if projID == "" && strings.TrimSpace(hostCwd) != "" {
			prompt = fmt.Sprintf("[Active Project Workspace: %s]\n\n", strings.TrimSpace(hostCwd)) + prompt
		}
		createReq := map[string]any{
			"title":  truncateStr(strings.ReplaceAll(req.Prompt, "\n", " "), 48),
			"model":  model,
			"tags":   []string{"openreins"},
			"prompt": []map[string]string{{"text": prompt}},
		}
		if projID != "" {
			createReq["projectId"] = projID
		}
		err := dm.call(ctx, "CreateConversation", createReq, &created)
		if err != nil {
			return "", nil, err
		}
		convID = created.Conversation.ID
	} else {
		existing, _ := a.GetTranscript(ctx, scopes, scopes.DefaultScope(), convID)
		baselineIdx = len(existing)
		startMaxStep, _, _ = inspectAGStepProgress(home, convID, -1)
		agentapi := findFirstExisting(
			filepath.Join(home, ".gemini", "antigravity", "bin", "agentapi"),
			filepath.Join(home, ".local", "bin", "agentapi"),
		)
		if agentapi == "" {
			return convID, nil, errors.New("agentapi binary not found for continuing antigravity conversation")
		}
		cmd := exec.CommandContext(ctx, agentapi, "send-message", convID, prompt)
		cmd.Stdin = strings.NewReader("")
		cmd.Env = cleanAGClientEnv(os.Environ(), dm)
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
		var stateMu sync.Mutex
		sentCount := baselineIdx
		resumingAnswer := false
		handledAskSteps := make(map[int]string)
		idleStreak := 0
		sawRunning := false

		handleQuestionStep := func(step int, qItems []QuestionItem, argsStr, aprID string, isNativeModal bool) {
			promptObj := ApprovalPrompt{
				ApprovalID: aprID,
				Kind:       "question",
				RunID:      req.RunID,
				Harness:    "antigravity",
				SessionID:  convID,
				ToolName:   "ask_question",
				ToolArgs:   truncateStr(argsStr, 2400),
				Questions:  qItems,
				CreatedAt:  time.Now().Unix(),
			}
			approved, note, answers, qerr := broker.RequestDecision(runCtx, promptObj, func(p ApprovalPrompt) {
				stateMu.Lock()
				evIdx := sentCount
				sentCount++
				stateMu.Unlock()
				emit(LiveEvent{
					RunID:     req.RunID,
					Harness:   "antigravity",
					Scope:     scopes.DefaultScope(),
					SessionID: convID,
					Status:    "waiting_approval",
					Event: TranscriptEvent{
						Index:      evIdx,
						Kind:       "question_request",
						ToolName:   "ask_question",
						ToolArgs:   p.ToolArgs,
						Questions:  p.Questions,
						ApprovalID: p.ApprovalID,
						Timestamp:  p.CreatedAt,
					},
				})
			})
			if qerr != nil {
				return
			}
			var curStep int
			var still bool
			if isNativeModal {
				curStep, _, _, still = inspectAGPendingQuestion(home, convID)
			} else {
				curStep, _, _, still = inspectAGOpenReinsQuestion(home, convID)
			}
			if !still || curStep != step {
				return
			}

			ap := approved
			stateMu.Lock()
			evIdx := sentCount
			sentCount++
			resumingAnswer = true
			stateMu.Unlock()
			defer func() {
				stateMu.Lock()
				resumingAnswer = false
				stateMu.Unlock()
			}()

			emit(LiveEvent{
				RunID:     req.RunID,
				Harness:   "antigravity",
				Scope:     scopes.DefaultScope(),
				SessionID: convID,
				Status:    "running",
				Event: TranscriptEvent{
					Index:      evIdx,
					Kind:       "approval_resolved",
					ToolName:   "ask_question",
					ApprovalID: aprID,
					Approved:   &ap,
					Content:    note,
					Timestamp:  time.Now().Unix(),
				},
			})

			if isNativeModal {
				cctx, ccancel := context.WithTimeout(runCtx, 5*time.Second)
				_ = dm.call(cctx, "CancelConversation", map[string]any{"conversationId": convID}, nil)
				ccancel()
				for w := 0; w < 2; w++ {
					var chk struct {
						State struct {
							RunState string `json:"runState"`
						} `json:"state"`
					}
					if dm.call(runCtx, "GetConversation", map[string]any{"conversationId": convID}, &chk) == nil && chk.State.RunState != "RUN_STATE_RUNNING" {
						break
					}
					time.Sleep(150 * time.Millisecond)
				}
			} else {
				for w := 0; w < 10; w++ {
					var chk struct {
						State struct {
							RunState string `json:"runState"`
						} `json:"state"`
					}
					if dm.call(runCtx, "GetConversation", map[string]any{"conversationId": convID}, &chk) == nil && chk.State.RunState != "RUN_STATE_RUNNING" {
						break
					}
					time.Sleep(150 * time.Millisecond)
				}
			}

			curEvs, _ := a.GetTranscript(runCtx, scopes, scopes.DefaultScope(), convID)
			nextMaxStep, _, _ := inspectAGStepProgress(home, convID, -1)
			stateMu.Lock()
			baselineIdx = len(curEvs)
			sentCount = len(curEvs)
			startMaxStep = nextMaxStep
			idleStreak = 0
			stateMu.Unlock()

			replyMsg := FormatQuestionAnswersForAgent(qItems, answers, note, approved) + agRemoteProtocolBlock
			if agentapi := findFirstExisting(
				filepath.Join(home, ".gemini", "antigravity", "bin", "agentapi"),
				filepath.Join(home, ".local", "bin", "agentapi"),
			); agentapi != "" {
				cmd := exec.CommandContext(runCtx, agentapi, "send-message", convID, replyMsg)
				cmd.Stdin = strings.NewReader("")
				cmd.Env = cleanAGClientEnv(os.Environ(), dm)
				if out, cerr := cmd.CombinedOutput(); cerr != nil {
					emit(LiveEvent{
						RunID:     req.RunID,
						Harness:   "antigravity",
						Scope:     scopes.DefaultScope(),
						SessionID: convID,
						Status:    "running",
						Event:     TranscriptEvent{Kind: "error", Content: fmt.Sprintf("resume ask_question: %v: %s", cerr, strings.TrimSpace(string(out))), Timestamp: time.Now().Unix()},
					})
				}
			}
			time.Sleep(1200 * time.Millisecond)
		}

		ticker := time.NewTicker(1200 * time.Millisecond)
		defer ticker.Stop()
		lastActivity := time.Now()
		maxWall := time.Now().Add(6 * time.Hour)
		for time.Now().Before(maxWall) {
			select {
			case <-runCtx.Done():
				emit(LiveEvent{RunID: req.RunID, Harness: "antigravity", Scope: scopes.DefaultScope(), SessionID: convID, Status: "cancelled"})
				return
			case <-ticker.C:
				evs, _ := a.GetTranscript(runCtx, scopes, scopes.DefaultScope(), convID)
				stateMu.Lock()
				prevSent := sentCount
				curBaseline := baselineIdx
				for i := sentCount; i < len(evs); i++ {
					if i == curBaseline && evs[i].Kind == "user" {
						continue
					}
					emit(LiveEvent{RunID: req.RunID, Harness: "antigravity", Scope: scopes.DefaultScope(), SessionID: convID, Status: "running", Event: evs[i]})
				}
				sentCount = len(evs)
				isResuming := resumingAnswer
				stateMu.Unlock()
				if len(evs) > prevSent || isResuming {
					lastActivity = time.Now()
				}

				orStep, orQs, orRaw, orPending := inspectAGOpenReinsQuestion(home, convID)
				askStep, qs, rawArgs, askPending := inspectAGPendingQuestion(home, convID)
				if orPending || askPending {
					lastActivity = time.Now()
				}
				if !orPending && !askPending && broker != nil {
					stateMu.Lock()
					for sIdx, aid := range handledAskSteps {
						broker.ResolveWithAnswers(aid, true, "Answered in Antigravity IDE", nil)
						delete(handledAskSteps, sIdx)
					}
					stateMu.Unlock()
				}

				var stOut struct {
					State struct {
						RunState string `json:"runState"`
					} `json:"state"`
				}
				if dm.call(runCtx, "GetConversation", map[string]any{"conversationId": convID}, &stOut) == nil {
					runState := stOut.State.RunState
					if runState == "RUN_STATE_RUNNING" {
						lastActivity = time.Now()
						stateMu.Lock()
						sawRunning = true
						idleStreak = 0
						stateMu.Unlock()
					} else if time.Since(lastActivity) > 20*time.Minute && !isResuming && !orPending && !askPending {
						emit(LiveEvent{RunID: req.RunID, Harness: "antigravity", Scope: scopes.DefaultScope(), SessionID: convID, Status: "error", Event: TranscriptEvent{Kind: "error", Content: "Antigravity idle timeout after 20m", Timestamp: time.Now().Unix()}})
						return
					}
					if orPending && broker != nil {
						stateMu.Lock()
						_, already := handledAskSteps[orStep]
						if !already {
							aid := "apr_" + randHex(6)
							handledAskSteps[orStep] = aid
							stateMu.Unlock()
							go handleQuestionStep(orStep, orQs, orRaw, aid, false)
						} else {
							stateMu.Unlock()
						}
					} else if askPending && runState == "RUN_STATE_RUNNING" && broker != nil {
						stateMu.Lock()
						_, already := handledAskSteps[askStep]
						if !already {
							aid := "apr_" + randHex(6)
							handledAskSteps[askStep] = aid
							stateMu.Unlock()
							go handleQuestionStep(askStep, qs, rawArgs, aid, true)
						} else {
							stateMu.Unlock()
						}
					}

					stateMu.Lock()
					curStartStep := startMaxStep
					curIdleStreak := idleStreak
					curSawRunning := sawRunning
					stateMu.Unlock()
					_, sawModelStep, lastHasTools := inspectAGStepProgress(home, convID, curStartStep)
					hasExecBg, _ := inspectAGBackgroundActivity(home, convID)
					hasBgSub := false
					if runState == "RUN_STATE_IDLE" && !hasExecBg {
						hasBgSub = hasAGRunningSubagent(runCtx, dm, convID)
					}
					if runState == "RUN_STATE_IDLE" && (hasExecBg || hasBgSub) {
						lastActivity = time.Now()
						stateMu.Lock()
						idleStreak = 0
						stateMu.Unlock()
					}

					if runState == "RUN_STATE_IDLE" && !hasExecBg && !hasBgSub && !isResuming && !orPending && !askPending && (sawModelStep || (curSawRunning && (sentCount > curBaseline || curIdleStreak >= 4))) {
						curIdleStreak++
						reqStreak := 1
						if lastHasTools {
							reqStreak = 3
						}
						stateMu.Lock()
						idleStreak = curIdleStreak
						stateMu.Unlock()

						if curIdleStreak >= reqStreak {
							// Settle 300ms so final PLANNER_RESPONSE text & tool outputs flush to disk before draining.
							time.Sleep(300 * time.Millisecond)
							var stChk struct {
								State struct {
									RunState string `json:"runState"`
								} `json:"state"`
							}
							stillIdle := dm.call(runCtx, "GetConversation", map[string]any{"conversationId": convID}, &stChk) == nil && stChk.State.RunState == "RUN_STATE_IDLE"
							_, _, _, orAfter := inspectAGOpenReinsQuestion(home, convID)
							_, _, _, askAfter := inspectAGPendingQuestion(home, convID)
							afterExecBg, _ := inspectAGBackgroundActivity(home, convID)
							afterBgSub := false
							if stillIdle && !afterExecBg {
								afterBgSub = hasAGRunningSubagent(runCtx, dm, convID)
							}
							if !stillIdle || orAfter || askAfter || afterExecBg || afterBgSub {
								stateMu.Lock()
								idleStreak = 0
								stateMu.Unlock()
								continue
							}
							finalEvs, _ := a.GetTranscript(runCtx, scopes, scopes.DefaultScope(), convID)
							stateMu.Lock()
							curBase := baselineIdx
							for i := sentCount; i < len(finalEvs); i++ {
								if i == curBase && finalEvs[i].Kind == "user" {
									continue
								}
								emit(LiveEvent{RunID: req.RunID, Harness: "antigravity", Scope: scopes.DefaultScope(), SessionID: convID, Status: "running", Event: finalEvs[i]})
							}
							sentCount = len(finalEvs)
							stateMu.Unlock()
							emit(LiveEvent{RunID: req.RunID, Harness: "antigravity", Scope: scopes.DefaultScope(), SessionID: convID, Status: "completed"})
							return
						}
					} else if runState != "RUN_STATE_IDLE" {
						stateMu.Lock()
						idleStreak = 0
						stateMu.Unlock()
					}
				}
			}
		}
	}()

	return convID, cancelFn, nil
}

func formatAGToolArgs(raw any) string {
	if raw == nil {
		return ""
	}
	if s, ok := raw.(string); ok {
		return strings.TrimSpace(s)
	}
	if m, ok := raw.(map[string]any); ok {
		if len(m) == 0 {
			return ""
		}
		cleaned := make(map[string]any, len(m))
		for k, v := range m {
			if vs, ok := v.(string); ok && len(vs) >= 2 && vs[0] == '"' && vs[len(vs)-1] == '"' {
				var unq string
				if json.Unmarshal([]byte(vs), &unq) == nil {
					cleaned[k] = unq
					continue
				}
			}
			cleaned[k] = v
		}
		b, err := json.Marshal(cleaned)
		if err != nil {
			return ""
		}
		return string(b)
	}
	b, err := json.Marshal(raw)
	if err != nil || string(b) == "null" {
		return ""
	}
	return string(b)
}

func extractAGMetaFromTranscript(tpath string, scopes *scope.Manager) (title, cwd string, isSubagent bool) {
	f, err := os.Open(tpath)
	if err != nil {
		return "", "", false
	}
	defer f.Close()
	sc := bufio.NewScanner(f)
	sc.Buffer(make([]byte, 32*1024), 4*1024*1024)

	considerPath := func(raw string) {
		p := extractAGPathHint(raw, scopes)
		if p == "" {
			return
		}
		if cwd == "" || (!strings.HasPrefix(strings.ToLower(cwd), "/mnt/") && strings.HasPrefix(strings.ToLower(p), "/mnt/")) {
			cwd = p
		}
	}

	firstIsSystem := false
	hasUserInput := false
	for i := 0; i < 40 && sc.Scan(); i++ {
		var obj map[string]any
		if json.Unmarshal(sc.Bytes(), &obj) != nil {
			continue
		}
		tp := strVal(obj["type"])
		if i == 0 && tp == "SYSTEM_MESSAGE" {
			firstIsSystem = true
		}
		if tp == "USER_INPUT" {
			hasUserInput = true
			raw := strVal(obj["content"])
			if title == "" {
				body := extractUserRequestBody(raw)
				if body != "" {
					title = truncateStr(strings.ReplaceAll(body, "\n", " "), 80)
				}
			}
			considerPath(raw)
		} else if tp == "PLANNER_RESPONSE" {
			if tcalls, ok := obj["tool_calls"].([]any); ok {
				for _, tc := range tcalls {
					if m, ok := tc.(map[string]any); ok {
						args := formatAGToolArgs(m["args"])
						if args == "" {
							args = formatAGToolArgs(m["arguments"])
						}
						considerPath(args)
					}
				}
			}
		}
		if hasUserInput && title != "" && strings.HasPrefix(strings.ToLower(cwd), "/mnt/") {
			break
		}
	}
	if firstIsSystem && !hasUserInput {
		isSubagent = true
	}
	if !isSubagent && (cwd == "" || !strings.HasPrefix(strings.ToLower(cwd), "/mnt/")) {
		if st, serr := f.Stat(); serr == nil && st.Size() > 0 {
			offset := st.Size() - 65536
			if offset < 0 {
				offset = 0
			}
			if _, serr := f.Seek(offset, io.SeekStart); serr == nil {
				tsc := bufio.NewScanner(f)
				tsc.Buffer(make([]byte, 32*1024), 4*1024*1024)
				if offset > 0 {
					tsc.Scan()
				}
				for tsc.Scan() {
					ln := tsc.Bytes()
					if !bytes.Contains(ln, []byte(`"PLANNER_RESPONSE"`)) && !bytes.Contains(ln, []byte(`"USER_INPUT"`)) {
						continue
					}
					var obj map[string]any
					if json.Unmarshal(ln, &obj) != nil {
						continue
					}
					if strVal(obj["type"]) == "PLANNER_RESPONSE" {
						if tcalls, ok := obj["tool_calls"].([]any); ok {
							for _, tc := range tcalls {
								if m, ok := tc.(map[string]any); ok {
									args := formatAGToolArgs(m["args"])
									if args == "" {
										args = formatAGToolArgs(m["arguments"])
									}
									considerPath(args)
								}
							}
						}
					} else {
						considerPath(strVal(obj["content"]))
					}
				}
			}
		}
	}
	if cwd != "" {
		cwd = collapseToAGProjectDir(cwd)
	}
	return title, cwd, isSubagent
}

func collapseToAGProjectDir(p string) string {
	cur := filepath.Clean(strings.TrimSpace(p))
	for depth := 0; depth < 3; depth++ {
		if _, err := os.Stat(filepath.Join(cur, ".git")); err == nil {
			return cur
		}
		if _, err := os.Stat(filepath.Join(cur, "go.mod")); err == nil {
			return cur
		}
		if _, err := os.Stat(filepath.Join(cur, "pyproject.toml")); err == nil {
			return cur
		}
		if _, err := os.Stat(filepath.Join(cur, "package.json")); err == nil {
			return cur
		}
		parent := filepath.Dir(cur)
		if parent == cur || parent == "/" || parent == "/mnt" || len(strings.Split(strings.TrimPrefix(parent, "/"), "/")) <= 3 {
			break
		}
		cur = parent
	}
	return filepath.Clean(strings.TrimSpace(p))
}

func extractAGPathHint(raw string, scopes *scope.Manager) string {
	for _, m := range agPathExtract.FindAllString(raw, 8) {
		m = strings.TrimRight(m, ".,:;)]}'\"")
		if strings.Contains(m, "/.gemini/") || strings.Contains(m, "/.config/") || strings.Contains(m, "/.local/") {
			continue
		}
		if scopes != nil {
			m = scopes.WinPathToHostFS(m)
		}
		// Prefer project root or directory if path points to a file
		if idx := strings.LastIndexAny(m, `/\`); idx > 0 {
			// Check if last segment looks like a file with extension
			base := m[idx+1:]
			if strings.Contains(base, ".") && !strings.HasPrefix(base, ".") {
				m = m[:idx]
			}
		}
		if m != "" {
			return m
		}
	}
	return ""
}

func stripTagBlock(raw, openTag, closeTag string) string {
	for {
		i := strings.Index(raw, openTag)
		if i < 0 {
			return raw
		}
		j := strings.Index(raw[i+len(openTag):], closeTag)
		if j < 0 {
			return raw[:i]
		}
		raw = raw[:i] + raw[i+len(openTag)+j+len(closeTag):]
	}
}

func extractUserRequestBody(raw string) string {
	raw = stripTagBlock(raw, "<CONTEXT_SUMMARY>", "</CONTEXT_SUMMARY>")
	raw = stripTagBlock(raw, "<OPENREINS_REMOTE_PROTOCOL>", "</OPENREINS_REMOTE_PROTOCOL>")
	raw = stripTagBlock(raw, "<OPENREINS_FEISHU_DELIVERY>", "</OPENREINS_FEISHU_DELIVERY>")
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

func extractSystemMessageUserPrompt(raw string) string {
	if !strings.Contains(raw, "<SYSTEM_MESSAGE>") || !strings.Contains(raw, "sender=system") {
		return ""
	}
	// Accept [Message] ... priority=MESSAGE_PRIORITY_HIGH content=<user message> injected by agentapi send-message
	if !strings.Contains(raw, "priority=MESSAGE_PRIORITY_HIGH") {
		return ""
	}
	idx := strings.Index(raw, "content=")
	if idx < 0 {
		return ""
	}
	body := raw[idx+len("content="):]
	if end := strings.Index(body, "</SYSTEM_MESSAGE>"); end >= 0 {
		body = body[:end]
	}
	body = strings.TrimSpace(body)
	if body == "" {
		return ""
	}
	for _, skipPfx := range []string{"[Notice]", "[plan review", "Task id ", "Subagent ", "BROWSER_HOST_FACTS", "[Scheduled"} {
		if strings.HasPrefix(body, skipPfx) {
			return ""
		}
	}
	return extractUserRequestBody(body)
}

func inspectAGStepProgress(home, convID string, afterStep int) (maxStep int, sawModelStep bool, lastStepHasToolCalls bool) {
	rows, fullByStep := inspectAGTranscriptSteps(home, convID)
	maxStep = -1
	if len(rows) == 0 {
		return -1, false, false
	}
	var lastObj map[string]any
	for _, obj := range rows {
		step, _ := asInt(obj["step_index"])
		if trunc, ok := obj["truncated_fields"].([]any); ok && len(trunc) > 0 {
			if full, ok := fullByStep[step]; ok {
				obj = full
			}
		}
		if step >= maxStep {
			maxStep = step
			lastObj = obj
		}
		if step > afterStep && strVal(obj["type"]) == "PLANNER_RESPONSE" {
			sawModelStep = true
		}
	}
	if lastObj != nil && maxStep > afterStep && strVal(lastObj["type"]) == "PLANNER_RESPONSE" {
		if tcalls, ok := lastObj["tool_calls"].([]any); ok && len(tcalls) > 0 {
			lastStepHasToolCalls = true
		}
	}
	return maxStep, sawModelStep, lastStepHasToolCalls
}

func resolveAGConversationID(home, rawID string) string {
	rawID = strings.TrimSpace(rawID)
	if rawID == "" {
		return ""
	}
	brainDir := filepath.Join(home, ".gemini", "antigravity", "brain")
	hasTranscript := func(id string) bool {
		tp := filepath.Join(brainDir, filepath.Base(id), ".system_generated", "logs", "transcript.jsonl")
		st, err := os.Stat(tp)
		return err == nil && !st.IsDir()
	}
	if strings.Contains(rawID, "-") && hasTranscript(rawID) {
		return rawID
	}
	entries, err := os.ReadDir(brainDir)
	if err != nil {
		return rawID
	}
	prefix := strings.ToLower(rawID)
	var bestID string
	var bestHasHyphen bool
	var bestMod int64
	for _, de := range entries {
		if !de.IsDir() {
			continue
		}
		name := de.Name()
		if !strings.HasPrefix(strings.ToLower(name), prefix) {
			continue
		}
		tp := filepath.Join(brainDir, name, ".system_generated", "logs", "transcript.jsonl")
		st, serr := os.Stat(tp)
		if serr != nil || st.IsDir() {
			continue
		}
		hasHyphen := strings.Contains(name, "-")
		mod := st.ModTime().UnixNano()
		if bestID == "" || (hasHyphen && !bestHasHyphen) || (hasHyphen == bestHasHyphen && mod > bestMod) {
			bestID = name
			bestHasHyphen = hasHyphen
			bestMod = mod
		}
	}
	if bestID != "" {
		return bestID
	}
	return rawID
}

func resolveAGProjectIDForCWD(ctx context.Context, home, hostCwd string, scopes *scope.Manager) string {
	normCwd := strings.TrimRight(strings.TrimSpace(hostCwd), `/\`)
	if normCwd == "" {
		return ""
	}
	rows := loadAGSummariesDB(ctx, home)
	if len(rows) == 0 {
		return ""
	}
	var parentFallback string
	for _, r := range rows {
		pid := strings.TrimSpace(r.ProjectID)
		if pid == "" || pid == "outside-of-project" || strings.TrimSpace(r.WorkspaceURIs) == "" {
			continue
		}
		var uris []string
		if json.Unmarshal([]byte(r.WorkspaceURIs), &uris) != nil {
			continue
		}
		for _, u := range uris {
			p := normalizeWorkspaceURIOrPath(u, scopes)
			if p == "" {
				continue
			}
			if strings.EqualFold(p, normCwd) {
				return pid
			}
			if parentFallback == "" && (strings.HasPrefix(normCwd, p+"/") || strings.HasPrefix(p, normCwd+"/")) {
				parentFallback = pid
			}
		}
	}
	return parentFallback
}

func cleanAGClientEnv(base []string, dm agDaemon) []string {
	out := make([]string, 0, len(base)+2)
	for _, kv := range base {
		switch {
		case strings.HasPrefix(kv, "ANTIGRAVITY_CONVERSATION_ID="),
			strings.HasPrefix(kv, "ANTIGRAVITY_SOURCE_METADATA="),
			strings.HasPrefix(kv, "ANTIGRAVITY_TRAJECTORY_ID="),
			strings.HasPrefix(kv, "ANTIGRAVITY_AGENT="),
			strings.HasPrefix(kv, "ANTIGRAVITY_LS_ADDRESS="),
			strings.HasPrefix(kv, "ANTIGRAVITY_CSRF_TOKEN="):
			continue
		}
		out = append(out, kv)
	}
	out = append(out,
		"ANTIGRAVITY_LS_ADDRESS="+strings.TrimPrefix(dm.addr, "http://"),
		"ANTIGRAVITY_CSRF_TOKEN="+dm.csrf,
	)
	return out
}

func inspectAGTranscriptSteps(home, convID string) (steps []map[string]any, fullByStep map[int]map[string]any) {
	resolvedID := resolveAGConversationID(home, convID)
	if resolvedID == "" {
		return nil, nil
	}
	logsDir := filepath.Join(home, ".gemini", "antigravity", "brain", filepath.Base(resolvedID), ".system_generated", "logs")
	raw, err := os.ReadFile(filepath.Join(logsDir, "transcript.jsonl"))
	if err != nil {
		return nil, nil
	}
	fullByStep = map[int]map[string]any{}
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
	for _, ln := range strings.Split(string(raw), "\n") {
		if strings.TrimSpace(ln) == "" {
			continue
		}
		var obj map[string]any
		if json.Unmarshal([]byte(ln), &obj) != nil {
			continue
		}
		steps = append(steps, obj)
	}
	return steps, fullByStep
}

func inspectAGOpenReinsQuestion(home, convID string) (int, []QuestionItem, string, bool) {
	rows, fullByStep := inspectAGTranscriptSteps(home, convID)
	if len(rows) == 0 {
		return -1, nil, "", false
	}
	maxStep := -1
	qStep := -1
	var qItems []QuestionItem
	var qRaw string
	for _, obj := range rows {
		step, _ := asInt(obj["step_index"])
		if step > maxStep {
			maxStep = step
		}
		if trunc, ok := obj["truncated_fields"].([]any); ok && len(trunc) > 0 {
			if full, ok := fullByStep[step]; ok {
				obj = full
			}
		}
		if strVal(obj["type"]) == "PLANNER_RESPONSE" {
			content := strVal(obj["content"])
			if _, qs, ok := ParseOpenReinsQuestionsTag(content); ok {
				qStep = step
				qItems = qs
				qRaw = content
			}
		}
	}
	if qStep >= 0 && qStep == maxStep && len(qItems) > 0 {
		return qStep, qItems, qRaw, true
	}
	return -1, nil, "", false
}

func inspectAGPendingQuestion(home, convID string) (int, []QuestionItem, string, bool) {
	rows, fullByStep := inspectAGTranscriptSteps(home, convID)
	if len(rows) == 0 {
		return -1, nil, "", false
	}
	maxStep := -1
	askStep := -1
	askArgs := ""
	for _, obj := range rows {
		step, _ := asInt(obj["step_index"])
		if step > maxStep {
			maxStep = step
		}
		if trunc, ok := obj["truncated_fields"].([]any); ok && len(trunc) > 0 {
			if full, ok := fullByStep[step]; ok {
				obj = full
			}
		}
		if strVal(obj["type"]) == "PLANNER_RESPONSE" {
			if tcalls, ok := obj["tool_calls"].([]any); ok {
				for _, tc := range tcalls {
					m, ok := tc.(map[string]any)
					if !ok {
						continue
					}
					if strings.EqualFold(strVal(m["name"]), "ask_question") {
						rawArgs := m["args"]
						if rawArgs == nil {
							rawArgs = m["arguments"]
						}
						askStep = step
						askArgs = formatAGToolArgs(rawArgs)
					}
				}
			}
		}
	}
	if askStep >= 0 && askStep == maxStep && askArgs != "" {
		if qs, ok := ParseToolQuestions("ask_question", askArgs); ok {
			return askStep, qs, askArgs, true
		}
	}
	return -1, nil, "", false
}

type agBgTaskMeta struct {
	isDaemon       bool
	isLongSchedule bool
}

func agToolArgStr(m map[string]any, key string) string {
	if m == nil {
		return ""
	}
	v, ok := m[key]
	if !ok || v == nil {
		return ""
	}
	s, ok := v.(string)
	if !ok {
		return strings.TrimSpace(fmt.Sprintf("%v", v))
	}
	s = strings.TrimSpace(s)
	if len(s) >= 2 && s[0] == '"' && s[len(s)-1] == '"' {
		var unq string
		if json.Unmarshal([]byte(s), &unq) == nil {
			s = strings.TrimSpace(unq)
		}
	}
	return s
}

func agToolArgBool(m map[string]any, key string) bool {
	if m == nil {
		return false
	}
	v, ok := m[key]
	if !ok || v == nil {
		return false
	}
	if b, ok := v.(bool); ok {
		return b
	}
	return strings.EqualFold(agToolArgStr(m, key), "true")
}

func agToolArgInt(m map[string]any, key string) int64 {
	if m == nil {
		return 0
	}
	if n, ok := asInt(m[key]); ok {
		return int64(n)
	}
	s := agToolArgStr(m, key)
	if s == "" {
		return 0
	}
	var val int64
	_ = json.Unmarshal([]byte(s), &val)
	return val
}

func inspectAGBackgroundActivity(home, convID string) (hasExecBgTask bool, hasScheduleBgTask bool) {
	resolvedID := resolveAGConversationID(home, convID)
	if resolvedID == "" {
		return false, false
	}
	tpath := filepath.Join(home, ".gemini", "antigravity", "brain", filepath.Base(resolvedID), ".system_generated", "logs", "transcript.jsonl")
	return inspectAGBackgroundActivityFile(tpath, time.Now().Unix())
}

func inspectAGBackgroundActivityFile(tpath string, nowUnix int64) (hasExecBgTask bool, hasScheduleBgTask bool) {
	f, err := os.Open(tpath)
	if err != nil {
		return false, false
	}
	defer f.Close()

	sc := bufio.NewScanner(f)
	sc.Buffer(make([]byte, 64*1024), 16*1024*1024)

	stepCallMeta := map[int]agBgTaskMeta{}
	activeTasks := map[string]agBgTaskMeta{}

	for sc.Scan() {
		raw := sc.Bytes()
		if len(bytes.TrimSpace(raw)) == 0 {
			continue
		}
		if !bytes.Contains(raw, []byte(`"PLANNER_RESPONSE"`)) &&
			!bytes.Contains(raw, []byte(`"RUNNING"`)) &&
			!bytes.Contains(raw, []byte(`"SYSTEM_MESSAGE"`)) &&
			!bytes.Contains(raw, []byte(`currently running`)) {
			continue
		}
		var obj map[string]any
		if json.Unmarshal(raw, &obj) != nil {
			continue
		}
		tp := strVal(obj["type"])
		si, _ := asInt(obj["step_index"])
		status := strVal(obj["status"])

		switch tp {
		case "PLANNER_RESPONSE":
			tcalls, ok := obj["tool_calls"].([]any)
			if !ok {
				continue
			}
			for k, tc := range tcalls {
				m, ok := tc.(map[string]any)
				if !ok {
					continue
				}
				toolName := strVal(m["name"])
				argsMap, _ := m["args"].(map[string]any)
				if argsMap == nil {
					argsMap, _ = m["arguments"].(map[string]any)
				}
				meta := agBgTaskMeta{}
				if toolName == "run_command" && agToolArgBool(argsMap, "IsDaemon") {
					meta.isDaemon = true
				}
				if toolName == "schedule" {
					if agToolArgStr(argsMap, "CronExpression") != "" || agToolArgInt(argsMap, "DurationSeconds") > 120 {
						meta.isLongSchedule = true
					}
					if agToolArgBool(argsMap, "IsDaemon") {
						meta.isDaemon = true
					}
				}
				stepCallMeta[si+1+k] = meta
				if toolName == "manage_task" && agToolArgStr(argsMap, "Action") == "kill" {
					if tid := agToolArgStr(argsMap, "TaskId"); tid != "" {
						delete(activeTasks, tid)
					}
				}
			}

		case "GENERIC":
			content := strVal(obj["content"])
			if status == "RUNNING" {
				m := agBgTaskIDRe.FindStringSubmatch(content)
				if len(m) < 2 {
					continue
				}
				tid := strings.TrimSpace(m[1])
				ts := parseTimestampUnix(strVal(obj["created_at"]))
				if ts > 0 && nowUnix-ts > 12*3600 {
					continue
				}
				meta := stepCallMeta[si]
				if !meta.isDaemon {
					activeTasks[tid] = meta
				}
			} else if status == "DONE" {
				if strings.Contains(content, "You have no background tasks currently running") ||
					strings.Contains(content, "0 background task(s) currently running") {
					clear(activeTasks)
					continue
				}
				if idx := strings.Index(content, "background task(s) currently running:"); idx >= 0 {
					tail := content[idx:]
					l := strings.IndexByte(tail, '[')
					r := strings.LastIndexByte(tail, ']')
					if l >= 0 && r > l {
						var items []struct {
							TaskID   string `json:"taskId"`
							ToolName string `json:"toolName"`
							IsDaemon bool   `json:"isDaemon"`
						}
						if json.Unmarshal([]byte(tail[l:r+1]), &items) == nil {
							next := make(map[string]agBgTaskMeta, len(items))
							for _, it := range items {
								if it.TaskID == "" || it.IsDaemon {
									continue
								}
								if prev, ok := activeTasks[it.TaskID]; ok {
									next[it.TaskID] = prev
								} else {
									next[it.TaskID] = agBgTaskMeta{isLongSchedule: it.ToolName == "schedule"}
								}
							}
							activeTasks = next
						}
					}
				}
			}

		case "SYSTEM_MESSAGE":
			if len(activeTasks) == 0 {
				continue
			}
			content := strVal(obj["content"])
			for tid := range activeTasks {
				if strings.Contains(content, "sender="+tid) || strings.Contains(content, `Task id "`+tid+`"`) {
					delete(activeTasks, tid)
				}
			}
		}
	}

	for _, meta := range activeTasks {
		if meta.isLongSchedule {
			hasScheduleBgTask = true
		} else {
			hasExecBgTask = true
		}
	}
	return hasExecBgTask, hasScheduleBgTask
}

func hasAGRunningSubagent(ctx context.Context, dm agDaemon, convID string) bool {
	if convID == "" {
		return false
	}
	var lsOut struct {
		Conversations []struct {
			ID       string `json:"id"`
			Metadata struct {
				ParentConversationID string `json:"parentConversationId"`
				RootConversationID   string `json:"rootConversationId"`
			} `json:"metadata"`
			State struct {
				RunState string `json:"runState"`
			} `json:"state"`
		} `json:"conversations"`
	}
	if dm.call(ctx, "ListConversations", map[string]any{"pageSize": 80, "includeArchived": false}, &lsOut) != nil {
		return false
	}
	for _, c := range lsOut.Conversations {
		if c.ID == convID || c.State.RunState != "RUN_STATE_RUNNING" {
			continue
		}
		if c.Metadata.ParentConversationID == convID || c.Metadata.RootConversationID == convID {
			return true
		}
	}
	return false
}
