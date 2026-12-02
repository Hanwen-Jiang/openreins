package harness

import (
	"bytes"
	"context"
	"encoding/json"
	"net/http"
	"os"
	"path/filepath"
	"strings"
	"testing"
	"time"

	"github.com/Hanwen-Jiang/openreins/internal/scope"
	"github.com/Hanwen-Jiang/openreins/internal/workspace"
	"github.com/klauspost/compress/zstd"
)

func TestDSHZstdSessionParsing(t *testing.T) {
	tmp := t.TempDir()
	zpath := filepath.Join(tmp, "session.v4.jsonl.zstd")

	lines := []string{
		`{"type":"session","id":"sess-dsh-1","cwd":"E:\\workspace\\demo","createdAt":"2026-12-01T10:00:00Z"}`,
		`{"type":"session/title","time":"2026-12-01T10:00:01Z","data":{"title":"Fix training loop"}}`,
		`{"type":"user/message","time":"2026-12-01T10:00:02Z","data":{"content":"Check loss curve"}}`,
		`{"type":"tool/call","time":"2026-12-01T10:00:03Z","data":{"callId":"c1","name":"read_file","arguments":{"path":"train.py"}}}`,
		`{"type":"assistant/message","time":"2026-12-01T10:00:04Z","data":{"message":{"content":"Loss stabilized at epoch 5."}}}`,
	}

	f, err := os.Create(zpath)
	if err != nil {
		t.Fatal(err)
	}
	zw, err := zstd.NewWriter(f)
	if err != nil {
		t.Fatal(err)
	}
	_, _ = zw.Write([]byte(strings.Join(lines, "\n") + "\n"))
	_ = zw.Close()
	_ = f.Close()

	sid, cwd, title := summarizeDSHZstd(zpath)
	if sid != "sess-dsh-1" || cwd != `E:\workspace\demo` || title != "Fix training loop" {
		t.Fatalf("unexpected DSH summary: sid=%q cwd=%q title=%q", sid, cwd, title)
	}

	evs, err := ParseDSHZstdFile(zpath)
	if err != nil {
		t.Fatal(err)
	}
	if len(evs) != 3 || evs[0].Kind != "user" || evs[1].Kind != "tool_call" || evs[2].Kind != "assistant_text" {
		t.Fatalf("unexpected DSH transcript events: %+v", evs)
	}
}

func TestCodexRolloutFiltersDeveloperAndParsesTools(t *testing.T) {
	tmp := t.TempDir()
	rpath := filepath.Join(tmp, "rollout-1.jsonl")
	lines := []string{
		`{"type":"session_meta","timestamp":"2026-12-01T10:00:00Z","payload":{"session_id":"cx-123","cwd":"/mnt/e/workspace"}}`,
		`{"type":"response_item","timestamp":"2026-12-01T10:00:01Z","payload":{"type":"message","role":"developer","content":[{"type":"input_text","text":"SECRET SYSTEM PROMPT"}]}}`,
		`{"type":"response_item","timestamp":"2026-12-01T10:00:02Z","payload":{"type":"message","role":"user","content":[{"type":"input_text","text":"Inspect main.go"}]}}`,
		`{"type":"response_item","timestamp":"2026-12-01T10:00:03Z","payload":{"type":"function_call","name":"shell","call_id":"fc1","arguments":"{\"cmd\":\"ls\"}"}}`,
		`{"type":"response_item","timestamp":"2026-12-01T10:00:04Z","payload":{"type":"message","role":"assistant","content":[{"type":"text","text":"Done inspecting."}]}}`,
	}
	if err := os.WriteFile(rpath, []byte(strings.Join(lines, "\n")+"\n"), 0o644); err != nil {
		t.Fatal(err)
	}
	evs, err := ParseCodexRolloutFile(rpath)
	if err != nil {
		t.Fatal(err)
	}
	if len(evs) != 3 {
		t.Fatalf("expected 3 events (developer filtered out), got %+v", evs)
	}
	for _, ev := range evs {
		if strings.Contains(ev.Content, "SECRET SYSTEM PROMPT") {
			t.Fatal("developer prompt leaked into transcript")
		}
	}
}

func TestApprovalBrokerHTTPAndRemoteResolve(t *testing.T) {
	broker := NewApprovalBroker()
	defer broker.Close()

	var events []LiveEvent
	broker.RegisterRunHook("run_1", "claude-code", func(ev LiveEvent) {
		events = append(events, ev)
	})
	defer broker.UnregisterRunHook("run_1")

	respCh := make(chan bool, 1)
	go func() {
		body, _ := json.Marshal(map[string]string{
			"run_id":    "run_1",
			"tool_name": "Bash",
			"tool_args": `{"command":"rm -rf build"}`,
		})
		resp, err := http.Post(broker.LoopbackURL()+"/approve", "application/json", bytes.NewReader(body))
		if err != nil {
			respCh <- false
			return
		}
		defer resp.Body.Close()
		var out struct {
			Approved bool `json:"approved"`
		}
		_ = json.NewDecoder(resp.Body).Decode(&out)
		respCh <- out.Approved
	}()

	var aprID string
	for i := 0; i < 40; i++ {
		pending := broker.ListPending()
		if len(pending) == 1 {
			aprID = pending[0].ApprovalID
			break
		}
		time.Sleep(25 * time.Millisecond)
	}
	if aprID == "" {
		t.Fatal("expected pending approval prompt")
	}
	if _, ok := broker.Resolve(aprID, true, "allowed by user"); !ok {
		t.Fatal("Resolve returned false")
	}
	if !<-respCh {
		t.Fatal("expected HTTP bridge to receive approved=true")
	}
}

func TestComposeHandoffPrompt(t *testing.T) {
	p := ComposeHandoffPrompt(
		HandoffRequest{
			SourceHarness:   "antigravity",
			SourceSessionID: "conv-1234",
			TargetHarness:   "codex",
			Mode:            "review",
			Instruction:     "Check edge cases in sandbox.go",
		},
		[]TranscriptEvent{
			{Kind: "user", Content: "Implement sandbox"},
			{Kind: "assistant_text", Content: "Implemented CheckAccess with EvalSymlinks"},
		},
		workspace.GitStatus{IsRepo: true, Branch: "main", Head: "abc1234"},
		"+func CheckAccess() {}",
	)
	if !strings.Contains(p, "<HANDOFF_CONTEXT>") || !strings.Contains(p, "+func CheckAccess() {}") || !strings.Contains(p, "Check edge cases") {
		t.Fatalf("unexpected handoff prompt: %s", p)
	}
}

func TestReadOnlyRealHostSessionDiscovery(t *testing.T) {
	ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()
	sc := scope.Detect(ctx)

	// Verify real read-only discovery never crashes across installed adapters
	for _, ad := range []Adapter{
		NewAntigravityAdapter(),
		NewClaudeAdapter(),
		NewCodexAdapter(),
		NewDSHAdapter(),
	} {
		items, err := ad.ListSessions(ctx, sc, 5)
		if err != nil {
			t.Errorf("adapter %s ListSessions error: %v", ad.ID(), err)
		}
		t.Logf("adapter %-12s discovered %d real sessions", ad.ID(), len(items))
	}
}

func TestCodexSubagentAndSystemBlockFiltering(t *testing.T) {
	tmp := t.TempDir()

	// 1. Child subagent rollout must be skipped
	subPath := filepath.Join(tmp, "rollout-sub.jsonl")
	subLines := []string{
		`{"type":"session_meta","timestamp":"2026-12-01T10:00:00Z","payload":{"id":"sub-1","cwd":"E:\\proj","source":{"subagent":{"thread_spawn":{"parent_thread_id":"root-1"}}}}}`,
		`{"type":"response_item","timestamp":"2026-12-01T10:00:01Z","payload":{"type":"message","role":"user","content":[{"type":"input_text","text":"Check git status"}]}}`,
	}
	if err := os.WriteFile(subPath, []byte(strings.Join(subLines, "\n")+"\n"), 0o644); err != nil {
		t.Fatal(err)
	}
	_, _, _, skip := summarizeCodexRollout(subPath)
	if !skip {
		t.Fatal("expected Codex subagent thread to be skipped")
	}

	// 2. Normal rollout with AGENTS.md & external_codex_apps_open_page wrapper picks real prompt
	mainPath := filepath.Join(tmp, "rollout-main.jsonl")
	mainLines := []string{
		`{"type":"session_meta","timestamp":"2026-12-01T10:00:00Z","payload":{"id":"main-1","cwd":"E:\\proj","source":"vscode"}}`,
		`{"type":"response_item","timestamp":"2026-12-01T10:00:01Z","payload":{"type":"message","role":"user","content":[{"type":"input_text","text":"# AGENTS.md instructions for E:\\proj\n<INSTRUCTIONS>Rule</INSTRUCTIONS>"}]}}`,
		`{"type":"response_item","timestamp":"2026-12-01T10:00:02Z","payload":{"type":"message","role":"user","content":[{"type":"input_text","text":"<external_codex_apps_open_page>{\"page_id\":null}</external_codex_apps_open_page>"}]}}`,
		`{"type":"response_item","timestamp":"2026-12-01T10:00:03Z","payload":{"type":"message","role":"user","content":[{"type":"input_text","text":"Refactor auth handler"}]}}`,
	}
	if err := os.WriteFile(mainPath, []byte(strings.Join(mainLines, "\n")+"\n"), 0o644); err != nil {
		t.Fatal(err)
	}
	sid, cwd, title, skipMain := summarizeCodexRollout(mainPath)
	if skipMain || sid != "main-1" || cwd != `E:\proj` || title != "Refactor auth handler" {
		t.Fatalf("unexpected Codex summary: skip=%v sid=%q cwd=%q title=%q", skipMain, sid, cwd, title)
	}
	evs, err := ParseCodexRolloutFile(mainPath)
	if err != nil {
		t.Fatal(err)
	}
	if len(evs) != 1 || evs[0].Content != "Refactor auth handler" {
		t.Fatalf("expected wrapped UI/system blocks stripped from transcript, got %+v", evs)
	}
}

func TestAntigravityArgsAndSubagentExtraction(t *testing.T) {
	tmp := t.TempDir()
	home := tmp
	brainDir := filepath.Join(home, ".gemini", "antigravity", "brain")

	// 1. Subagent transcript starting with SYSTEM_MESSAGE and zero USER_INPUT
	subLogs := filepath.Join(brainDir, "subagent-1234", ".system_generated", "logs")
	_ = os.MkdirAll(subLogs, 0o755)
	_ = os.WriteFile(filepath.Join(subLogs, "transcript.jsonl"), []byte(`{"type":"SYSTEM_MESSAGE","content":"Internal system"}`+"\n"), 0o644)
	_, _, isSub := extractAGMetaFromTranscript(filepath.Join(subLogs, "transcript.jsonl"), nil)
	if !isSub {
		t.Fatal("expected SYSTEM_MESSAGE-only Antigravity conversation to be flagged as subagent")
	}

	// 2. Normal conversation with compact "args" key and update_focus
	convID := "conv-abcd1234"
	convLogs := filepath.Join(brainDir, convID, ".system_generated", "logs")
	_ = os.MkdirAll(convLogs, 0o755)
	lines := []string{
		`{"step_index":0,"type":"USER_INPUT","created_at":"2026-12-01T10:00:00Z","content":"<CONTEXT_SUMMARY>Old context</CONTEXT_SUMMARY><USER_REQUEST>Check README in /mnt/e/workspace/demo</USER_REQUEST>"}`,
		`{"step_index":1,"type":"PLANNER_RESPONSE","created_at":"2026-12-01T10:00:01Z","tool_calls":[{"name":"update_focus","args":{"focus":"\"Testing\""}},{"name":"read_file","args":{"Path":"\"/mnt/e/workspace/demo/README.md\""}}],"content":"Updated README."} `,
	}
	_ = os.WriteFile(filepath.Join(convLogs, "transcript.jsonl"), []byte(strings.Join(lines, "\n")+"\n"), 0o644)

	sc := &scope.Manager{HostOS: "linux", WSLHome: home}
	ad := NewAntigravityAdapter()
	evs, err := ad.GetTranscript(context.Background(), sc, "wsl", convID)
	if err != nil {
		t.Fatal(err)
	}
	if len(evs) != 3 {
		t.Fatalf("expected 3 events (update_focus skipped), got %+v", evs)
	}
	if evs[0].Content != "Check README in /mnt/e/workspace/demo" {
		t.Fatalf("expected CONTEXT_SUMMARY stripped, got %q", evs[0].Content)
	}
	if evs[1].ToolName != "read_file" || evs[1].ToolArgs == "null" || !strings.Contains(evs[1].ToolArgs, "/mnt/e/workspace/demo/README.md") {
		t.Fatalf("unexpected tool call args: %+v", evs[1])
	}
}

func TestCodeBuddyJSONLParsing(t *testing.T) {
	tmp := t.TempDir()
	jpath := filepath.Join(tmp, "cb-session-1.jsonl")
	lines := []string{
		`{"type":"message","role":"user","cwd":"e:\\jhw\\demo","timestamp":"2026-12-01T10:00:00Z","content":[{"type":"input_text","text":"Run unit tests"}]}`,
		`{"type":"function_call","name":"Bash","callId":"call_1","arguments":"{\"command\":\"go test ./...\"}","timestamp":"2026-12-01T10:00:01Z"}`,
		`{"type":"function_call_output","callId":"call_1","output":"PASS","timestamp":"2026-12-01T10:00:02Z"}`,
		`{"type":"message","role":"assistant","timestamp":"2026-12-01T10:00:03Z","content":[{"type":"output_text","text":"All tests passed.<｜｜DSML｜｜function_calls><invoke/>"}]}`,
	}
	if err := os.WriteFile(jpath, []byte(strings.Join(lines, "\n")+"\n"), 0o644); err != nil {
		t.Fatal(err)
	}
	sid, cwd, title := summarizeCodeBuddyJSONL(jpath)
	if sid != "cb-session-1" || cwd != `e:\jhw\demo` || title != "Run unit tests" {
		t.Fatalf("unexpected CodeBuddy summary: sid=%q cwd=%q title=%q", sid, cwd, title)
	}
	evs, err := ParseCodeBuddyTranscriptFile(jpath)
	if err != nil {
		t.Fatal(err)
	}
	if len(evs) != 4 || evs[3].Content != "All tests passed." {
		t.Fatalf("unexpected CodeBuddy events: %+v", evs)
	}
}

func TestBuildCatalogsAndAttachmentStaging(t *testing.T) {
	sc := &scope.Manager{HostOS: "linux", WSLHome: t.TempDir()}
	cats := BuildCatalogs(sc)
	if len(cats) < 4 {
		t.Fatalf("expected catalogs for core harnesses, got %d", len(cats))
	}
	if got := ResolveAntigravityModelID("orchestrator:gemini-4-hydrogen", "high"); got != "gemini-4-hydrogen-high" {
		t.Fatalf("ResolveAntigravityModelID orchestrator failed: got %q", got)
	}
	if got := ResolveAntigravityModelID("gemini-4-hydrogen-tiered", "xhigh"); got != "gemini-4-hydrogen-tiered-xhigh" {
		t.Fatalf("ResolveAntigravityModelID hydrogen tiered failed: got %q", got)
	}
	if got := ResolveAntigravityModelID("flash", ""); got != "gemini-3.8-flash-tiered" {
		t.Fatalf("ResolveAntigravityModelID flash failed: got %q", got)
	}

	staged := stageRunAttachments("run_test1", "wsl", sc, []PromptAttachment{
		{Name: "shot.png", MimeType: "image/png", DataB64: "data:image/png;base64,iVBORw0KGgo="},
		{Name: "main.go", RelPath: "cmd/reins/main.go"},
	})
	if len(staged) != 2 || !strings.Contains(staged[0], "shot.png") || !strings.Contains(staged[1], "@cmd/reins/main.go") {
		t.Fatalf("unexpected staged attachment output: %+v", staged)
	}
}

func TestResolveAGConversationIDAndCleanEnv(t *testing.T) {
	tmpHome := t.TempDir()
	brainDir := filepath.Join(tmpHome, ".gemini", "antigravity", "brain")
	// Create orphan 8-char directory (no transcript.jsonl) + real UUID directory
	if err := os.MkdirAll(filepath.Join(brainDir, "fe819581", ".system_generated", "messages"), 0o755); err != nil {
		t.Fatal(err)
	}
	fullUUID := "fe819581-71c0-4cec-82dd-ad896b635225"
	logDir := filepath.Join(brainDir, fullUUID, ".system_generated", "logs")
	if err := os.MkdirAll(logDir, 0o755); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(filepath.Join(logDir, "transcript.jsonl"), []byte("{}\n"), 0o644); err != nil {
		t.Fatal(err)
	}

	got := resolveAGConversationID(tmpHome, "fe819581")
	if got != fullUUID {
		t.Fatalf("resolveAGConversationID failed: got=%q want=%q", got, fullUUID)
	}
	if got2 := resolveAGConversationID(tmpHome, fullUUID); got2 != fullUUID {
		t.Fatalf("resolveAGConversationID full failed: got=%q want=%q", got2, fullUUID)
	}

	env := cleanAGClientEnv([]string{
		"PATH=/usr/bin",
		"ANTIGRAVITY_CONVERSATION_ID=fe819581-old",
		"ANTIGRAVITY_SOURCE_METADATA={\"bad\":true}",
		"ANTIGRAVITY_LS_ADDRESS=127.0.0.1:999",
		"HOME=/home/user",
	}, agDaemon{addr: "http://127.0.0.1:12345", csrf: "csrf-xyz"})
	joined := strings.Join(env, "\n")
	if strings.Contains(joined, "ANTIGRAVITY_CONVERSATION_ID=") || strings.Contains(joined, "ANTIGRAVITY_SOURCE_METADATA=") {
		t.Fatalf("caller antigravity metadata leaked into env: %s", joined)
	}
	if !strings.Contains(joined, "ANTIGRAVITY_LS_ADDRESS=127.0.0.1:12345") || !strings.Contains(joined, "ANTIGRAVITY_CSRF_TOKEN=csrf-xyz") {
		t.Fatalf("missing refreshed LS env vars: %s", joined)
	}
}

func TestStructuredQuestionBrokerAndParsers(t *testing.T) {
	// 1. Antigravity stringified questions JSON
	agArgs := `{"questions":"[{\"is_multi_select\":false,\"options\":[\"(Recommended) SQLite\",\"Postgres\"],\"question\":\"Which database?\"},{\"is_multi_select\":true,\"options\":[\"Auth\",\"Metrics\",\"Webhooks\"],\"question\":\"Which modules?\"}]"}`
	qsAG, ok := ParseToolQuestions("ask_question", agArgs)
	if !ok || len(qsAG) != 2 || qsAG[0].Question != "Which database?" || len(qsAG[0].Options) != 2 || !qsAG[1].MultiSelect {
		t.Fatalf("ParseToolQuestions AG failed: ok=%v qs=%+v", ok, qsAG)
	}

	// 2. Claude AskUserQuestion structured options
	claudeArgs := `{"questions":[{"header":"Format","question":"How to output?","multiSelect":false,"options":[{"label":"Markdown","description":"Rich docs"},{"label":"JSON","description":"Machine readable"}]}]}`
	qsClaude, ok := ParseToolQuestions("AskUserQuestion", claudeArgs)
	if !ok || len(qsClaude) != 1 || qsClaude[0].Header != "Format" || qsClaude[0].Options[1].Label != "JSON" {
		t.Fatalf("ParseToolQuestions Claude failed: ok=%v qs=%+v", ok, qsClaude)
	}

	// 3. Codex requestUserInput
	codexArgs := `{"questions":[{"id":"q_lang","header":"Language","question":"Which language?","options":[{"label":"Go","description":"Compiled"}]}]}`
	qsCodex, ok := ParseToolQuestions("item/tool/requestUserInput", codexArgs)
	if !ok || len(qsCodex) != 1 || qsCodex[0].ID != "q_lang" {
		t.Fatalf("ParseToolQuestions Codex failed: ok=%v qs=%+v", ok, qsCodex)
	}

	// 4. Multi-step wizard + MultiSelect via ApprovalBroker
	broker := NewApprovalBroker()
	defer broker.Close()
	doneCh := make(chan map[string]string, 1)
	go func() {
		approved, _, answers, err := broker.RequestDecision(context.Background(), ApprovalPrompt{
			ApprovalID: "apr_qtest",
			Kind:       "question",
			Questions:  qsAG,
		}, nil)
		if err != nil || !approved {
			doneCh <- nil
			return
		}
		doneCh <- answers
	}()

	var alive bool
	for i := 0; i < 40; i++ {
		_, _, _, alive = broker.GetPendingState("apr_qtest")
		if alive {
			break
		}
		time.Sleep(15 * time.Millisecond)
	}
	if !alive {
		t.Fatal("question prompt was not registered")
	}

	// Step Q1 single select
	_, _, _, finished, _, ok := broker.StepQuestionChoice("apr_qtest", 0, 1, "", false)
	if !ok || finished {
		t.Fatalf("expected wizard step 1/2 incomplete, ok=%v finished=%v", ok, finished)
	}
	// Toggle MultiSelect option 0 and 2 on Q2
	_, _, multi, finished, _, ok := broker.StepQuestionChoice("apr_qtest", 1, 0, "", false)
	if !ok || finished || !multi[1][0] {
		t.Fatalf("expected multi toggle opt 0, ok=%v finished=%v multi=%+v", ok, finished, multi)
	}
	_, _, multi, finished, _, ok = broker.StepQuestionChoice("apr_qtest", 1, 2, "", false)
	if !ok || finished || !multi[1][2] {
		t.Fatalf("expected multi toggle opt 2")
	}
	// Submit MultiSelect Q2 -> completes prompt
	_, _, _, finished, finalAns, ok := broker.StepQuestionChoice("apr_qtest", 1, 0, "", true)
	if !ok || !finished || finalAns["0"] != "Postgres" || finalAns["1"] != "Auth, Webhooks" {
		t.Fatalf("unexpected wizard completion: ok=%v finished=%v ans=%+v", ok, finished, finalAns)
	}
	gotAsync := <-doneCh
	if gotAsync["0"] != "Postgres" || gotAsync["1"] != "Auth, Webhooks" {
		t.Fatalf("broker returned wrong answers: %+v", gotAsync)
	}

	// 5. inspectAGPendingQuestion detection & clearing
	tmpHome := t.TempDir()
	cid := "11111111-2222-3333-4444-555555555555"
	logDir := filepath.Join(tmpHome, ".gemini", "antigravity", "brain", cid, ".system_generated", "logs")
	if err := os.MkdirAll(logDir, 0o755); err != nil {
		t.Fatal(err)
	}
	tPath := filepath.Join(logDir, "transcript.jsonl")
	askLine := `{"step_index":5,"type":"PLANNER_RESPONSE","tool_calls":[{"name":"ask_question","args":{"questions":"[{\"question\":\"Proceed?\",\"options\":[\"Yes\",\"No\"]}]"}}]}` + "\n"
	if err := os.WriteFile(tPath, []byte(askLine), 0o644); err != nil {
		t.Fatal(err)
	}
	step, iq, _, pend := inspectAGPendingQuestion(tmpHome, cid)
	if !pend || step != 5 || len(iq) != 1 || iq[0].Question != "Proceed?" {
		t.Fatalf("expected pending AG question at step 5, got step=%d pend=%v iq=%+v", step, pend, iq)
	}
	// Append answer step -> no longer pending
	if err := os.WriteFile(tPath, []byte(askLine+`{"step_index":6,"type":"GENERIC","content":"A1: Yes"}`+"\n"), 0o644); err != nil {
		t.Fatal(err)
	}
	_, _, _, pend = inspectAGPendingQuestion(tmpHome, cid)
	if pend {
		t.Fatal("expected AG question to clear after step 6")
	}

	// 6. BuildClaudeUpdatedQuestionInput
	var orig map[string]any
	_ = json.Unmarshal([]byte(claudeArgs), &orig)
	updated := BuildClaudeUpdatedQuestionInput(orig, map[string]string{"0": "Markdown"}, "")
	ansMap, _ := updated["answers"].(map[string]any)
	if ansMap["How to output?"] != "Markdown" {
		t.Fatalf("unexpected Claude updatedInput answers: %+v", updated)
	}
}

func TestOpenReinsQuestionsTagAndPipelineHelpers(t *testing.T) {
	// 1. <OPENREINS_QUESTIONS> extraction (with and without ```json fence)
	raw1 := "Here are the options.\n\n<OPENREINS_QUESTIONS>\n```json\n[{\"header\":\"Scope\",\"question\":\"Which area?\",\"multi_select\":false,\"options\":[\"(Recommended) Feishu\",\"Web\"]}]\n```\n</OPENREINS_QUESTIONS>\n\nWaiting for choice."
	clean1, qs1, ok1 := ParseOpenReinsQuestionsTag(raw1)
	if !ok1 || len(qs1) != 1 || qs1[0].Question != "Which area?" || strings.Contains(clean1, "OPENREINS_QUESTIONS") || !strings.Contains(clean1, "Here are the options.") {
		t.Fatalf("ParseOpenReinsQuestionsTag fenced failed: ok=%v clean=%q qs=%+v", ok1, clean1, qs1)
	}

	raw2 := `<OPENREINS_QUESTIONS>[{"question":"Deploy now?","options":["Yes","No"]}]</OPENREINS_QUESTIONS>`
	clean2, qs2, ok2 := ParseOpenReinsQuestionsTag(raw2)
	if !ok2 || len(qs2) != 1 || qs2[0].Question != "Deploy now?" || clean2 != "" {
		t.Fatalf("ParseOpenReinsQuestionsTag bare failed: ok=%v clean=%q qs=%+v", ok2, clean2, qs2)
	}

	// 2. extractUserRequestBody strips <OPENREINS_REMOTE_PROTOCOL>
	reqBody := "Hello world" + agRemoteProtocolBlock
	if got := extractUserRequestBody(reqBody); got != "Hello world" {
		t.Fatalf("expected stripped remote protocol block, got %q", got)
	}

	// 3. inspectAGOpenReinsQuestion detection & clearing on USER_INPUT
	tmpHome := t.TempDir()
	cid := "22222222-3333-4444-5555-666666666666"
	logDir := filepath.Join(tmpHome, ".gemini", "antigravity", "brain", cid, ".system_generated", "logs")
	if err := os.MkdirAll(logDir, 0o755); err != nil {
		t.Fatal(err)
	}
	tPath := filepath.Join(logDir, "transcript.jsonl")
	lineQ := `{"step_index":2,"type":"PLANNER_RESPONSE","content":"Please pick:\n<OPENREINS_QUESTIONS>[{\"question\":\"Method?\",\"options\":[\"A\",\"B\"]}]</OPENREINS_QUESTIONS>"}` + "\n"
	if err := os.WriteFile(tPath, []byte(lineQ), 0o644); err != nil {
		t.Fatal(err)
	}
	step, iq, _, pend := inspectAGOpenReinsQuestion(tmpHome, cid)
	if !pend || step != 2 || len(iq) != 1 || iq[0].Question != "Method?" {
		t.Fatalf("expected pending OpenReins question at step 2, got step=%d pend=%v iq=%+v", step, pend, iq)
	}
	if err := os.WriteFile(tPath, []byte(lineQ+`{"step_index":3,"type":"USER_INPUT","content":"A1: A"}`+"\n"), 0o644); err != nil {
		t.Fatal(err)
	}
	_, _, _, pend = inspectAGOpenReinsQuestion(tmpHome, cid)
	if pend {
		t.Fatal("expected OpenReins question to clear after USER_INPUT step 3")
	}

	// 4. DefaultReviewerFor & parsePipelineAndWorkflowPrompt
	if DefaultReviewerFor("antigravity") != "codex" || DefaultReviewerFor("claude-code") != "codex" || DefaultReviewerFor("codex") != "claude-code" {
		t.Fatalf("unexpected DefaultReviewerFor mapping")
	}
	pTxt, autoRev := parsePipelineAndWorkflowPrompt("/pipeline /grill-me design auth")
	if !autoRev || !strings.Contains(pTxt, "[Interactive Design Interview Mode (/grill-me)]") || !strings.Contains(pTxt, "design auth") {
		t.Fatalf("unexpected pipeline+workflow expansion: autoRev=%v pTxt=%q", autoRev, pTxt)
	}
}

func TestModelCatalogOrchestratorsAndDynamicEfforts(t *testing.T) {
	avail := []string{
		"claude-opus-5-5-high",
		"claude-opus-5-5-low",
		"claude-opus-5-5-medium",
		"claude-sonnet-5-5-high",
		"claude-sonnet-5-5-low",
		"claude-sonnet-5-5-medium",
		"gemini-3.5-flash-lite",
		"gemini-3.8-flash-tiered",
		"gemini-4-carbon-high",
		"gemini-4-carbon-low",
		"gemini-4-carbon-medium",
		"gemini-4-hydrogen-high",
		"gemini-4-hydrogen-low",
		"gemini-4-hydrogen-medium",
		"gemini-4-hydrogen-tiered-high",
		"gemini-4-hydrogen-tiered-xhigh",
		"gemini-4-hydrogen-xhigh",
		"gemini-4-neon-high",
		"gemini-4-neon-low",
		"gemini-4-neon-medium",
		"gemini-4-neon-xhigh",
		"gemini-pro-orchestrator",
		"gemini-pro-orchestrator-argon",
		"gemini-pro-orchestrator-neon",
	}
	models, defModel, defEffort := buildAntigravityModelCatalog(avail)
	if defModel != "gemini-4-hydrogen" || defEffort != "high" {
		t.Fatalf("unexpected defaults: model=%q effort=%q", defModel, defEffort)
	}

	byID := make(map[string]ModelOption, len(models))
	for _, m := range models {
		byID[m.ID] = m
	}

	// 1. All 3 Orchestrator variants (Carbon, Neon, Opus 5.5) must be synthesized from live avail,
	// inherit thinking-model effort tiers, and NOT emit Argon when gemini-4-argon is absent from avail.
	if _, hasArgon := byID["orchestrator:gemini-4-argon"]; hasArgon {
		t.Fatalf("did not expect orchestrator:gemini-4-argon when gemini-4-argon is absent from avail")
	}
	wantOrchs := map[string]string{
		"orchestrator:gemini-4-carbon": "low,medium,high",
		"orchestrator:gemini-4-neon":   "low,medium,high,xhigh",
		"orchestrator:claude-opus-5-5": "low,medium,high",
	}
	seenThink := make(map[string]bool)
	seenDesc := make(map[string]bool)
	seenLabel := make(map[string]bool)
	for oid, wantEff := range wantOrchs {
		opt, ok := byID[oid]
		if !ok {
			t.Fatalf("missing orchestrator %q in catalog", oid)
		}
		if opt.Category != "Orchestrators" {
			t.Fatalf("unexpected category for %q: %q", oid, opt.Category)
		}
		if gotEff := strings.Join(opt.Efforts, ","); gotEff != wantEff {
			t.Fatalf("orchestrator %q efforts=%q, want %q", oid, gotEff, wantEff)
		}
		if opt.ThinkingModel == "" || seenThink[opt.ThinkingModel] {
			t.Fatalf("non-distinct ThinkingModel for %q: %q", oid, opt.ThinkingModel)
		}
		if opt.Description == "" || seenDesc[opt.Description] {
			t.Fatalf("non-distinct Description for %q: %q", oid, opt.Description)
		}
		if opt.Label == "" || seenLabel[opt.Label] {
			t.Fatalf("non-distinct Label for %q: %q", oid, opt.Label)
		}
		seenThink[opt.ThinkingModel] = true
		seenDesc[opt.Description] = true
		seenLabel[opt.Label] = true
	}

	// 2. Per-model effort arrays must match exact supported tiers.
	expectEfforts := map[string]string{
		"gemini-4-hydrogen":        "low,medium,high,xhigh",
		"gemini-4-neon":            "low,medium,high,xhigh",
		"gemini-4-hydrogen-tiered": "high,xhigh",
		"gemini-4-carbon":          "low,medium,high",
		"claude-opus-5-5":          "low,medium,high",
		"gemini-3.8-flash-tiered":  "",
		"gemini-3.5-flash-lite":    "",
	}
	for mid, want := range expectEfforts {
		opt, ok := byID[mid]
		if !ok {
			t.Fatalf("missing model %q", mid)
		}
		if got := strings.Join(opt.Efforts, ","); got != want {
			t.Fatalf("model %q efforts=%q, want %q", mid, got, want)
		}
	}

	// 3. NormalizeCatalogEffort must clamp or preserve efforts matching each Orchestrator's thinking model.
	cat := HarnessCatalog{Harness: "antigravity", Models: models}
	if got := NormalizeCatalogEffort(cat, "gemini-4-hydrogen-tiered", "low"); got != "high" {
		t.Fatalf("NormalizeCatalogEffort tiered(low)=%q, want high", got)
	}
	if got := NormalizeCatalogEffort(cat, "gemini-4-neon", "xhigh"); got != "xhigh" {
		t.Fatalf("NormalizeCatalogEffort neon(xhigh)=%q, want xhigh", got)
	}
	if got := NormalizeCatalogEffort(cat, "orchestrator:gemini-4-neon", "xhigh"); got != "xhigh" {
		t.Fatalf("NormalizeCatalogEffort orchestrator:neon(xhigh)=%q, want xhigh", got)
	}
	if got := NormalizeCatalogEffort(cat, "orchestrator:gemini-4-carbon", "xhigh"); got != "high" {
		t.Fatalf("NormalizeCatalogEffort orchestrator:carbon(xhigh)=%q, want high", got)
	}
	if got := NormalizeCatalogEffort(cat, "orchestrator:claude-opus-5-5", "medium"); got != "medium" {
		t.Fatalf("NormalizeCatalogEffort orchestrator:opus(medium)=%q, want medium", got)
	}
	if got := NormalizeCatalogEffort(cat, "gemini-3.5-flash-lite", "high"); got != "" {
		t.Fatalf("NormalizeCatalogEffort flash-lite(high)=%q, want empty", got)
	}

	// 4. ResolveAntigravityModelID exact mapping.
	cases := []struct {
		model, effort, want string
	}{
		{"gemini-4-neon", "xhigh", "gemini-4-neon-xhigh"},
		{"gemini-4-hydrogen-tiered", "low", "gemini-4-hydrogen-tiered-high"},
		{"gemini-4-carbon", "xhigh", "gemini-4-carbon-high"},
		{"orchestrator:gemini-4-carbon", "high", "gemini-pro-orchestrator"},
		{"orchestrator:gemini-4-carbon", "low", "gemini-4-carbon-low"},
		{"orchestrator:gemini-4-neon", "high", "gemini-pro-orchestrator-neon"},
		{"orchestrator:gemini-4-neon", "xhigh", "gemini-4-neon-xhigh"},
		{"orchestrator:claude-opus-5-5", "high", "claude-opus-5-5-high"},
		{"gemini-pro-orchestrator-neon", "high", "gemini-pro-orchestrator-neon"},
		{"gemini-pro-orchestrator", "", "gemini-pro-orchestrator"},
		{"gemini-3.8-flash-tiered", "high", "gemini-3.8-flash-tiered"},
		{"gemini-3.5-flash-lite", "low", "gemini-3.5-flash-lite"},
	}
	for _, tc := range cases {
		if got := ResolveAntigravityModelID(tc.model, tc.effort); got != tc.want {
			t.Fatalf("ResolveAntigravityModelID(%q, %q) = %q, want %q", tc.model, tc.effort, got, tc.want)
		}
	}
}

func TestSystemMessageExtractionAndLiveModelParsing(t *testing.T) {
	// 1. agentapi send-message SYSTEM_MESSAGE extraction vs internal Notice rejection
	agentMsg := "<SYSTEM_MESSAGE>\n[Message] timestamp=2026-12-02T00:57:46Z sender=system priority=MESSAGE_PRIORITY_HIGH content=写一份文档\n\n<OPENREINS_REMOTE_PROTOCOL>ignore</OPENREINS_REMOTE_PROTOCOL>\n<OPENREINS_FEISHU_DELIVERY>ignore</OPENREINS_FEISHU_DELIVERY>\n</SYSTEM_MESSAGE>"
	if got := extractSystemMessageUserPrompt(agentMsg); got != "写一份文档" {
		t.Fatalf("extractSystemMessageUserPrompt high-priority failed: got %q", got)
	}
	noticeMsg := "<SYSTEM_MESSAGE>\n[Message] timestamp=2026-12-02T00:57:46Z sender=system priority=MESSAGE_PRIORITY_HIGH content=[Notice] All your subagents and background tasks have been stopped\n</SYSTEM_MESSAGE>"
	if got := extractSystemMessageUserPrompt(noticeMsg); got != "" {
		t.Fatalf("expected [Notice] SYSTEM_MESSAGE rejected, got %q", got)
	}

	// 2. models.dev JSON parsing & Codex/OpenCode filtering (including gpt-6.2 & effort arrays)
	sampleJSON := []byte(`{
		"openai": {
			"models": {
				"gpt-6.2-astra": {
					"id": "gpt-6.2-astra",
					"name": "GPT-6.2 Astra",
					"description": "Frontier coding",
					"reasoning": true,
					"tool_call": true,
					"release_date": "2026-11-17",
					"modalities": {"output": ["text"]},
					"reasoning_options": [{"type": "effort", "values": ["low", "medium", "high", "xhigh", "max"]}]
				},
				"gpt-6.2-astra-healthcare": {
					"id": "gpt-6.2-astra-healthcare",
					"name": "Healthcare",
					"reasoning": true,
					"modalities": {"output": ["text"]}
				},
				"gpt-image-2": {
					"id": "gpt-image-2",
					"name": "Image",
					"modalities": {"output": ["image"]}
				}
			}
		},
		"anthropic": {
			"models": {
				"claude-fable-5-2": {
					"id": "claude-fable-5-2",
					"name": "Claude Fable 5.2",
					"reasoning": true,
					"release_date": "2026-11-09",
					"modalities": {"output": ["text"]},
					"reasoning_options": [{"type": "effort", "values": ["low", "medium", "high", "xhigh", "max"]}]
				}
			}
		}
	}`)
	reg := parseModelsDevJSON(sampleJSON)
	if _, ok := reg["openai"]["gpt-6.2-astra"]; !ok {
		t.Fatalf("expected gpt-6.2-astra in parsed models.dev registry")
	}
	if _, ok := reg["openai"]["gpt-6.2-astra-healthcare"]; ok {
		t.Fatalf("expected specialty healthcare variant filtered out")
	}
	if _, ok := reg["openai"]["gpt-image-2"]; ok {
		t.Fatalf("expected non-text image model filtered out")
	}

	codexOpts, _, _ := discoverCodexCatalog(t.Context(), nil, reg)
	if len(codexOpts) == 0 || codexOpts[0].ID != "gpt-6.2-astra" {
		t.Fatalf("expected gpt-6.2-astra prioritized first in Codex catalog, got %+v", codexOpts)
	}

	// 3. Custom/Day-0 model ID preserves effort strings in NormalizeCatalogEffort
	customCat := HarnessCatalog{Harness: "codex", Models: codexOpts}
	if got := NormalizeCatalogEffort(customCat, "gpt-6.9-experimental", "xhigh"); got != "xhigh" {
		t.Fatalf("NormalizeCatalogEffort custom model = %q, want xhigh", got)
	}
}

func TestQuotaRolloutAndTelemetry(t *testing.T) {
	tmp := t.TempDir()
	now := time.Date(2026, 12, 2, 10, 0, 0, 0, time.UTC)

	// 1. Codex rollout parsing: prefer limit_id == "codex" over null "premium",
	// accumulate 5h/7d token windows, extract context window, and reset expired resets_at to 100%.
	rolloutPath := filepath.Join(tmp, "rollout-active-sess-1.jsonl")
	ts1 := now.Add(-10 * time.Minute).Format(time.RFC3339)
	ts2 := now.Add(-2 * time.Minute).Format(time.RFC3339)
	tsOld := now.Add(-48 * time.Hour).Format(time.RFC3339)
	futureReset := now.Add(3 * time.Hour).Unix()
	pastReset := now.Add(-1 * time.Hour).Unix()

	rolloutLines := []string{
		`{"timestamp":"` + tsOld + `","type":"event_msg","payload":{"type":"token_count","info":{"last_token_usage":{"total_tokens":5000},"model_context_window":272000},"rate_limits":{"limit_id":"codex","plan_type":"plus","primary":{"used_percent":40,"window_minutes":300,"resets_at":` + int64Str(pastReset) + `},"secondary":{"used_percent":25,"window_minutes":10080,"resets_at":` + int64Str(futureReset) + `}}}}`,
		`{"timestamp":"` + ts1 + `","type":"event_msg","payload":{"type":"token_count","info":{"last_token_usage":{"total_tokens":12000},"model_context_window":272000},"rate_limits":{"limit_id":"codex","plan_type":"plus","primary":{"used_percent":22,"window_minutes":300,"resets_at":` + int64Str(futureReset) + `},"secondary":{"used_percent":18,"window_minutes":10080,"resets_at":` + int64Str(futureReset) + `},"credits":{"has_credits":true,"balance":"14.50"}}}}`,
		`{"timestamp":"` + ts2 + `","type":"event_msg","payload":{"type":"token_count","info":{"last_token_usage":{"total_tokens":3000},"model_context_window":272000},"rate_limits":{"limit_id":"premium","primary":null,"secondary":null}}}`,
	}
	if err := os.WriteFile(rolloutPath, []byte(strings.Join(rolloutLines, "\n")+"\n"), 0o600); err != nil {
		t.Fatal(err)
	}

	rl, t5h, t7d, ctxUsed, ctxLimit := parseCodexRolloutQuotaData([]string{rolloutPath}, "sess-1", now)
	if rl == nil || rl.LimitID != "codex" {
		t.Fatalf("expected codex rate limit preferred over null premium, got %+v", rl)
	}
	if t5h != 15000 || t7d != 20000 {
		t.Fatalf("expected tokens 5h=15000 7d=20000, got t5h=%d t7d=%d", t5h, t7d)
	}
	if ctxUsed != 3000 || ctxLimit != 272000 {
		t.Fatalf("expected context 3000/272000, got %d/%d", ctxUsed, ctxLimit)
	}

	var q HarnessQuota
	q.Tokens5h = t5h
	q.Tokens7d = t7d
	applyCodexRateLimitToQuota(&q, rl, now.Unix())
	if q.PrimaryWindow == nil || q.PrimaryWindow.RemainingPercent == nil || int(*q.PrimaryWindow.RemainingPercent) != 78 {
		t.Fatalf("expected 5h remaining 78%%, got %+v", q.PrimaryWindow)
	}
	if q.SecondaryWindow == nil || q.SecondaryWindow.RemainingPercent == nil || int(*q.SecondaryWindow.RemainingPercent) != 82 {
		t.Fatalf("expected weekly remaining 82%%, got %+v", q.SecondaryWindow)
	}
	if q.BalanceText != "$14.50" || q.PlanType != "plus" {
		t.Fatalf("unexpected credits/plan: balance=%q plan=%q", q.BalanceText, q.PlanType)
	}

	// Expired resets_at must reset remaining percent back to 100%
	var expiredQ HarnessQuota
	applyCodexRateLimitToQuota(&expiredQ, &codexRateLimitPayloadRaw{
		LimitID: "codex",
		Primary: &codexRateLimitWindowRaw{UsedPercent: 95, WindowMinutes: 300, ResetsAt: pastReset},
	}, now.Unix())
	if expiredQ.PrimaryWindow == nil || expiredQ.PrimaryWindow.RemainingPercent == nil || int(*expiredQ.PrimaryWindow.RemainingPercent) != 100 {
		t.Fatalf("expected expired window reset to 100%% remaining, got %+v", expiredQ.PrimaryWindow)
	}

	// 2. Antigravity transcript token & tok/s parsing
	agPath := filepath.Join(tmp, "transcript.jsonl")
	agLines := []string{
		`{"type":"PLANNER_RESPONSE","created_at":"` + now.Add(-36*time.Hour).Format(time.RFC3339) + `","input_tokens":5000,"output_tokens":100,"cache_read_tokens":0}`,
		`{"type":"PLANNER_RESPONSE","created_at":"` + now.Add(-15*time.Second).Format(time.RFC3339) + `","input_tokens":1000,"output_tokens":400,"cache_read_tokens":500}`,
		`{"type":"PLANNER_RESPONSE","created_at":"` + now.Add(-5*time.Second).Format(time.RFC3339) + `","input_tokens":1500,"output_tokens":200,"cache_read_tokens":1000}`,
	}
	if err := os.WriteFile(agPath, []byte(strings.Join(agLines, "\n")+"\n"), 0o600); err != nil {
		t.Fatal(err)
	}
	agStats := parseAGTranscriptQuota(agPath, now)
	if agStats.tokens5h != 3100 || agStats.tokens7d != 8200 {
		t.Fatalf("expected ag tokens 5h=3100 7d=8200, got %+v", agStats)
	}
	if agStats.ctxUsed != 2700 {
		t.Fatalf("expected ag ctxUsed=2700, got %d", agStats.ctxUsed)
	}
	if agStats.lastTokPerSec < 39 || agStats.lastTokPerSec > 41 {
		t.Fatalf("expected ~40 tok/s over 10s span for 400 output tokens, got %v", agStats.lastTokPerSec)
	}
}

func int64Str(v int64) string {
	b, _ := json.Marshal(v)
	return string(b)
}

func TestTranscriptPaginationBudget(t *testing.T) {
	bigText := strings.Repeat("A", 20000)
	evs := make([]TranscriptEvent, 500)
	for i := range evs {
		evs[i] = TranscriptEvent{
			Kind:       "assistant_text",
			Content:    bigText,
			ToolArgs:   strings.Repeat("B", 3000),
			ToolOutput: strings.Repeat("C", 5000),
		}
	}
	page, total, hasMore, nextBefore := paginateTranscriptForRPC(evs, 220, nil)
	if total != 500 || !hasMore || nextBefore <= 0 {
		t.Fatalf("unexpected pagination metadata: total=%d hasMore=%v nextBefore=%d", total, hasMore, nextBefore)
	}
	raw, err := json.Marshal(page)
	if err != nil {
		t.Fatal(err)
	}
	if len(raw) > maxTranscriptRPCPayloadBytes {
		t.Fatalf("expected page JSON <= %d bytes, got %d", maxTranscriptRPCPayloadBytes, len(raw))
	}
	if len(page[0].ToolArgs) > 1204 || len(page[0].ToolOutput) > 2404 {
		t.Fatalf("expected oversized tool fields truncated, got args=%d out=%d", len(page[0].ToolArgs), len(page[0].ToolOutput))
	}

	prevPage, _, _, prevNext := paginateTranscriptForRPC(evs, 100, &nextBefore)
	if len(prevPage) == 0 || prevNext >= nextBefore {
		t.Fatalf("expected earlier page before %d, got len=%d next=%d", nextBefore, len(prevPage), prevNext)
	}
}

func TestInspectAGBackgroundActivityAndWorkspaceURIs(t *testing.T) {
	tmp := t.TempDir()
	now := time.Now().UTC()
	tsNow := now.Format(time.RFC3339)
	tpath := filepath.Join(tmp, "transcript.jsonl")

	// 1. Active non-daemon run_command keeps hasExecBgTask = true until SYSTEM_MESSAGE arrives
	lines := []string{
		`{"step_index":10,"type":"PLANNER_RESPONSE","status":"DONE","created_at":"` + tsNow + `","tool_calls":[{"name":"run_command","args":{"CommandLine":"python train.py","IsDaemon":"false"}}]}`,
		`{"step_index":11,"type":"GENERIC","status":"RUNNING","created_at":"` + tsNow + `","content":"Tool is running as a background task with task id: sess1/task-11"}`,
		`{"step_index":12,"type":"PLANNER_RESPONSE","status":"DONE","created_at":"` + tsNow + `","tool_calls":[{"name":"run_command","args":{"CommandLine":"reins up","IsDaemon":"true"}}]}`,
		`{"step_index":13,"type":"GENERIC","status":"RUNNING","created_at":"` + tsNow + `","content":"Tool is running as a background task with task id: sess1/task-13"}`,
	}
	if err := os.WriteFile(tpath, []byte(strings.Join(lines, "\n")+"\n"), 0o600); err != nil {
		t.Fatal(err)
	}
	hasExec, hasSched := inspectAGBackgroundActivityFile(tpath, now.Unix())
	if !hasExec || hasSched {
		t.Fatalf("expected hasExec=true hasSched=false (daemon ignored), got %v/%v", hasExec, hasSched)
	}

	// 2. Completion SYSTEM_MESSAGE clears task-11; long schedule sets hasScheduleBgTask only
	lines = append(lines,
		`{"step_index":14,"type":"SYSTEM_MESSAGE","status":"DONE","created_at":"`+tsNow+`","content":"[Message] sender=sess1/task-11 content=Task id \"sess1/task-11\" finished with result"}`,
		`{"step_index":15,"type":"PLANNER_RESPONSE","status":"DONE","created_at":"`+tsNow+`","tool_calls":[{"name":"schedule","args":{"DurationSeconds":"1800","Prompt":"Check job"}}]}`,
		`{"step_index":16,"type":"GENERIC","status":"RUNNING","created_at":"`+tsNow+`","content":"Tool is running as a background task with task id: sess1/task-16"}`,
	)
	if err := os.WriteFile(tpath, []byte(strings.Join(lines, "\n")+"\n"), 0o600); err != nil {
		t.Fatal(err)
	}
	hasExec, hasSched = inspectAGBackgroundActivityFile(tpath, now.Unix())
	if hasExec || !hasSched {
		t.Fatalf("expected hasExec=false hasSched=true after task-11 done + schedule started, got %v/%v", hasExec, hasSched)
	}

	// 3. manage_task list snapshot with only daemon task clears active schedule
	lines = append(lines,
		`{"step_index":17,"type":"GENERIC","status":"DONE","created_at":"`+tsNow+`","content":"You have 1 background task(s) currently running:\n[{\"taskId\":\"sess1/task-13\",\"toolName\":\"run_command\",\"isDaemon\":true}]"}`,
	)
	if err := os.WriteFile(tpath, []byte(strings.Join(lines, "\n")+"\n"), 0o600); err != nil {
		t.Fatal(err)
	}
	hasExec, hasSched = inspectAGBackgroundActivityFile(tpath, now.Unix())
	if hasExec || hasSched {
		t.Fatalf("expected both false when only daemon remains, got %v/%v", hasExec, hasSched)
	}

	// 4. Multi-URI preference picks /mnt/... over /home/...
	got := decodeAGWorkspaceURIs(`["file:///home/hanwen/ml-lab","file:///mnt/e/workspace/agent"]`, nil)
	if got != "/mnt/e/workspace/agent" {
		t.Fatalf("expected /mnt/e/workspace/agent preferred over /home, got %q", got)
	}
}
