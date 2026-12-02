package feishu

import (
	"encoding/json"
	"path/filepath"
	"strings"
	"testing"
)

func TestChunkMarkdownSafePreservesFencesAndSanitizesURIs(t *testing.T) {
	raw := "See [main.go](file:///mnt/e/workspace/main.go) and [sess](conversation://abc-123).\n\n```go\n" +
		strings.Repeat("fmt.Println(\"hello world line\")\n", 40) +
		"```\nDone."
	chunks := ChunkMarkdownSafe(raw, 400)
	if len(chunks) < 2 {
		t.Fatalf("expected multiple chunks, got %d", len(chunks))
	}
	for i, c := range chunks {
		if strings.Contains(c, "file://") || strings.Contains(c, "conversation://") {
			t.Fatalf("chunk %d leaked local URI: %s", i, c)
		}
		// Every chunk must have balanced ``` fences!
		if strings.Count(c, "```")%2 != 0 {
			t.Fatalf("chunk %d has unbalanced code fence:\n%s", i, c)
		}
	}
}

func TestBuildCardV2WithApprovalButtons(t *testing.T) {
	card := BuildCardV2("Tool Approval", "Claude Code", "Allow `Bash`?", "Run #12", "orange", &ApprovalButtons{
		ApprovalID: "apr_123",
		ToolName:   "Bash",
	})
	if card["schema"] != "2.0" {
		t.Fatalf("expected schema 2.0, got %v", card["schema"])
	}
	raw, _ := json.Marshal(card)
	if !strings.Contains(string(raw), `"behaviors"`) || !strings.Contains(string(raw), `"apr_123"`) {
		t.Fatalf("expected schema 2.0 callback behaviors in card JSON, got %s", string(raw))
	}

	actionCard := BuildActionCardV2("Model Picker", "", "Choose", "", "blue", []ChoiceButton{{
		Label: "#1 Hydrogen",
		Type:  "primary",
		Value: map[string]any{"action": "reins_select_model", "model": "gemini-4-hydrogen"},
	}})
	araw, _ := json.Marshal(actionCard)
	if !strings.Contains(string(araw), `"behaviors"`) || !strings.Contains(string(araw), `"weighted"`) {
		t.Fatalf("expected schema 2.0 weighted callback behaviors, got %s", string(araw))
	}

	emptyResp, err := json.Marshal(wsResponse{Code: 200})
	if err != nil || string(emptyResp) != `{"code":200}` {
		t.Fatalf("expected compact event ack {\"code\":200}, got %s err=%v", string(emptyResp), err)
	}
	cardResp, err := json.Marshal(wsResponse{Code: 200, Data: []byte(`{"toast":{"type":"success"}}`)})
	if err != nil || !strings.Contains(string(cardResp), `"data":"`) {
		t.Fatalf("expected base64 string data in wsResponse, got %s err=%v", string(cardResp), err)
	}
}

func TestFeishuRouterAndSessionStore(t *testing.T) {
	store := NewSessionStore(filepath.Join(t.TempDir(), "feishu.json"))
	store.Bind(SessionBinding{Harness: "codex", Scope: "wsl", SessionID: "cx-999"}, []string{"m_1"}, "th_1", "r_1", "chat_1")

	q, ok := store.Lookup("m_1", "", "")
	if !ok || q.SessionID != "cx-999" {
		t.Fatalf("lookup failed: ok=%v q=%+v", ok, q)
	}

	// Quote reply continuation
	p1 := ParseMessage("check the error log", &q, "antigravity", true)
	if p1 == nil || p1.Mode != "continue_quoted" || p1.Harness != "codex" || p1.TargetSession != "cx-999" {
		t.Fatalf("unexpected quote continuation: %+v", p1)
	}

	// #1 index continuation
	p2 := ParseMessage("/ag #1 summarize diffs", nil, "antigravity", true)
	if p2 == nil || p2.Mode != "continue_index" || p2.TargetIndex != 1 || p2.Harness != "antigravity" {
		t.Fatalf("unexpected index continuation: %+v", p2)
	}

	// /reins handoff
	p3 := ParseMessage("/reins handoff codex verify sandbox tests", nil, "antigravity", true)
	if p3 == nil || p3.Action != "handoff" || p3.TargetHarness != "codex" {
		t.Fatalf("unexpected handoff plan: %+v", p3)
	}

	// Unaddressed message in group without quote is ignored
	if p4 := ParseMessage("lunch time?", nil, "antigravity", false); p4 != nil {
		t.Fatalf("expected nil for unaddressed group chatter, got %+v", p4)
	}

	// Bare / localized Help & control commands
	for _, msg := range []string{"Help", "帮助", "/help", "?", "/reins help", "/commands"} {
		if ph := ParseMessage(msg, &q, "antigravity", true); ph == nil || ph.Action != "help" {
			t.Fatalf("expected help for %q, got %+v", msg, ph)
		}
	}
	if ph := ParseMessage("hosts", nil, "antigravity", true); ph == nil || ph.Action != "hosts" {
		t.Fatalf("expected hosts, got %+v", ph)
	}
	if pr := ParseMessage("roots", nil, "antigravity", true); pr == nil || pr.Action != "roots" {
		t.Fatalf("expected roots, got %+v", pr)
	}
	if ps := ParseMessage("sessions", nil, "antigravity", true); ps == nil || ps.Action != "sessions" {
		t.Fatalf("expected sessions, got %+v", ps)
	}

	// Model picker, model switch (#N / id / effort), and permission mode
	if pm := ParseMessage("模型", nil, "antigravity", true); pm == nil || pm.Action != "models" {
		t.Fatalf("expected models for 模型, got %+v", pm)
	}
	if pm := ParseMessage("/reins model #2 high", nil, "antigravity", true); pm == nil || pm.Action != "model" || pm.TargetIndex != 2 || pm.Effort != "high" {
		t.Fatalf("unexpected model #index plan: %+v", pm)
	}
	if pm := ParseMessage("/model gemini-4-hydrogen-high", nil, "antigravity", true); pm == nil || pm.Action != "model" || pm.Model != "gemini-4-hydrogen-high" {
		t.Fatalf("unexpected explicit model plan: %+v", pm)
	}
	if pmode := ParseMessage("/mode plan", nil, "antigravity", true); pmode == nil || pmode.Action != "mode" || pmode.PermissionMode != "plan" {
		t.Fatalf("unexpected mode plan: %+v", pmode)
	}
	store.SetModelCache("chat_1", []string{"gemini-4-hydrogen-high", "claude-opus-5-5-high"})
	if mid, ok := store.LookupModelIndex("chat_1", 2); !ok || mid != "claude-opus-5-5-high" {
		t.Fatalf("LookupModelIndex failed: ok=%v mid=%q", ok, mid)
	}

	// @harness routing & CLI /slash + @file mentions passthrough
	if pa := ParseMessage("@codex", nil, "antigravity", true); pa == nil || pa.Action != "use" || pa.Harness != "codex" {
		t.Fatalf("expected @codex switch, got %+v", pa)
	}
	if pa := ParseMessage("@claude /plan inspect @internal/entry/runtime.go user@example.com", nil, "antigravity", true); pa == nil || pa.Action != "run" || pa.Harness != "claude-code" || len(pa.Mentions) != 1 || pa.Mentions[0] != "internal/entry/runtime.go" {
		t.Fatalf("unexpected @harness + @file mention plan: %+v", pa)
	}
	if ps := ParseMessage("/plan summarize @main.go", nil, "antigravity", true); ps == nil || ps.Action != "run" || ps.Instruction != "/plan summarize @main.go" || len(ps.Mentions) != 1 || ps.Mentions[0] != "main.go" {
		t.Fatalf("unexpected CLI slash passthrough plan: %+v", ps)
	}
	if pg := ParseMessage("/grill-me auth architecture", nil, "antigravity", true); pg == nil || pg.Action != "run" || pg.Instruction != "/grill-me auth architecture" {
		t.Fatalf("unexpected /grill-me passthrough plan: %+v", pg)
	}
}

func TestProtobufFrameRoundtrip(t *testing.T) {
	orig := Frame{
		SeqID:   42,
		LogID:   99,
		Service: 1001,
		Method:  1,
		Headers: []FrameHeader{
			{Key: "type", Value: "event"},
			{Key: "message_id", Value: "msg_abc"},
		},
		Payload: []byte(`{"header":{"event_type":"im.message.receive_v1"}}`),
	}
	wire := MarshalFrame(orig)
	got, err := UnmarshalFrame(wire)
	if err != nil {
		t.Fatalf("UnmarshalFrame: %v", err)
	}
	if got.SeqID != orig.SeqID || got.Service != orig.Service || got.Header("type") != "event" || string(got.Payload) != string(orig.Payload) {
		t.Fatalf("roundtrip mismatch: got=%+v want=%+v", got, orig)
	}
}

func TestExtractIncomingContentAndProjectRouting(t *testing.T) {
	// Plain text
	txt, res, ment := ExtractIncomingContent("text", `{"text":"@_user_1 看看日志"}`)
	if !ment || len(res) != 0 || !strings.Contains(txt, "看看日志") {
		t.Fatalf("unexpected text extraction: txt=%q res=%+v ment=%v", txt, res, ment)
	}

	// Standalone image
	txt, res, _ = ExtractIncomingContent("image", `{"image_key":"img_v3_abc"}`)
	if txt != "" || len(res) != 1 || res[0].Type != "image" || res[0].Key != "img_v3_abc" {
		t.Fatalf("unexpected image extraction: txt=%q res=%+v", txt, res)
	}

	// File
	_, res, _ = ExtractIncomingContent("file", `{"file_key":"file_v3_xyz","file_name":"report.pdf"}`)
	if len(res) != 1 || res[0].Type != "file" || res[0].Key != "file_v3_xyz" || res[0].Name != "report.pdf" {
		t.Fatalf("unexpected file extraction: %+v", res)
	}

	// Rich text post (direct format with @codex + text + img)
	postDirect := `{"title":"Bug Screenshot","content":[[{"tag":"at","user_id":"ou_1","user_name":"codex"},{"tag":"text","text":"inspect this"}],[{"tag":"img","image_key":"img_v3_1"}]]}`
	txt, res, ment = ExtractIncomingContent("post", postDirect)
	if !ment || !strings.Contains(txt, "Bug Screenshot") || !strings.Contains(txt, "@codex inspect this") || len(res) != 1 || res[0].Key != "img_v3_1" {
		t.Fatalf("unexpected direct post extraction: txt=%q res=%+v ment=%v", txt, res, ment)
	}

	// Rich text post (locale-wrapped zh_cn)
	postLocale := `{"zh_cn":{"title":"","content":[[{"tag":"text","text":"图片报错了吗"}],[{"tag":"img","image_key":"img_v3_zh"}]]}}`
	txt, res, _ = ExtractIncomingContent("post", postLocale)
	if strings.TrimSpace(txt) != "图片报错了吗" || len(res) != 1 || res[0].Key != "img_v3_zh" {
		t.Fatalf("unexpected locale post extraction: txt=%q res=%+v", txt, res)
	}

	// Project routing commands & SessionStore persistence
	if p := ParseMessage("项目", nil, "antigravity", true); p == nil || p.Action != "projects" {
		t.Fatalf("expected projects action, got %+v", p)
	}
	if p := ParseMessage("/reins projects", nil, "antigravity", true); p == nil || p.Action != "projects" {
		t.Fatalf("expected projects action, got %+v", p)
	}
	if p := ParseMessage("建群 openreins", nil, "antigravity", true); p == nil || p.Action != "project_group" || p.TargetRoot != "openreins" {
		t.Fatalf("expected project_group action, got %+v", p)
	}
	if p := ParseMessage("/new fresh task", nil, "antigravity", true); p == nil || p.Action != "run" || p.Mode != "new" || !p.ExplicitNew {
		t.Fatalf("expected ExplicitNew=true for /new, got %+v", p)
	}
	if p := ParseMessage("/pipeline refactor cache layer", nil, "antigravity", true); p == nil || p.Action != "run" || !p.AutoReview || p.Instruction != "refactor cache layer" {
		t.Fatalf("expected AutoReview=true for /pipeline, got %+v", p)
	}
	if p := ParseMessage("/reins autoreview on", nil, "antigravity", true); p == nil || p.Action != "autoreview" || p.TargetHarness != "on" {
		t.Fatalf("expected autoreview on, got %+v", p)
	}
	if p := ParseMessage("审阅", nil, "antigravity", true); p == nil || p.Action != "review_last" {
		t.Fatalf("expected review_last for 审阅, got %+v", p)
	}

	storePath := filepath.Join(t.TempDir(), "feishu.json")
	store := NewSessionStore(storePath)
	store.RememberUserOpenID("ou_test_user")
	store.BindProjectChat("root_1:agent/openreins", "oc_group_1", ChatPrefs{
		RootID:      "root_1",
		SubPath:     "agent/openreins",
		ProjectName: "openreins",
	})

	reloaded := NewSessionStore(storePath)
	if reloaded.GetLastUserOpenID() != "ou_test_user" {
		t.Fatalf("expected open_id persisted, got %q", reloaded.GetLastUserOpenID())
	}
	if cid, ok := reloaded.LookupProjectChat("root_1:agent/openreins"); !ok || cid != "oc_group_1" {
		t.Fatalf("LookupProjectChat failed: ok=%v cid=%q", ok, cid)
	}
	if !reloaded.IsBoundProjectChat("oc_group_1") {
		t.Fatalf("expected IsBoundProjectChat=true")
	}
	p := reloaded.GetPrefs("oc_group_1")
	if p.SubPath != "agent/openreins" || p.ProjectName != "openreins" {
		t.Fatalf("unexpected bound prefs: %+v", p)
	}
}

func TestFeishuDocsSheetsAndExportRouting(t *testing.T) {
	// 1. Prompt detection
	if d, s := IsDocOrTablePrompt("把上面我可投的JD列表写一份文档发到这里呗"); !d || s {
		t.Fatalf("expected wantsDoc=true wantsSheet=false, got d=%v s=%v", d, s)
	}
	if d, s := IsDocOrTablePrompt("帮我写一份文档顺便导出电子表格发群里"); !d || !s {
		t.Fatalf("expected wantsDoc=true wantsSheet=true, got d=%v s=%v", d, s)
	}

	// 2. Artifact tag parsing
	raw := "已为你整理完成。\n\n<OPENREINS_FEISHU_DOC title=\"JD 作战手册\">\n# P0 清单\n- **字节** [投递](https://jobs.bytedance.com/a?x=1&y=2)\n</OPENREINS_FEISHU_DOC>\n\n<OPENREINS_FEISHU_SHEET title=\"JD 汇总表\">[{\"name\":\"P0\",\"rows\":[[\"公司\",\"岗位\"],[\"字节\",\"AI Infra\"]]}]</OPENREINS_FEISHU_SHEET>"
	clean, docs, sheets := ParseFeishuArtifacts(raw)
	if strings.Contains(clean, "OPENREINS_FEISHU_") || clean != "已为你整理完成。" {
		t.Fatalf("unexpected clean text: %q", clean)
	}
	if len(docs) != 1 || docs[0].Title != "JD 作战手册" {
		t.Fatalf("unexpected docs: %+v", docs)
	}
	if len(sheets) != 1 || sheets[0].Title != "JD 汇总表" || len(sheets[0].Tabs) != 1 || len(sheets[0].Tabs[0].Rows) != 2 {
		t.Fatalf("unexpected sheets: %+v", sheets)
	}

	// 3. Markdown -> Docx blocks (URL-escaped links, heading, bullet)
	blocks := MarkdownToDocxBlocks(docs[0].Markdown)
	if len(blocks) != 2 {
		t.Fatalf("expected 2 docx blocks, got %d (%+v)", len(blocks), blocks)
	}
	encoded, _ := json.Marshal(blocks)
	if !strings.Contains(string(encoded), "https%3A%2F%2Fjobs.bytedance.com") {
		t.Fatalf("expected url.QueryEscape applied to Docx link URL: %s", string(encoded))
	}

	// 4. Markdown table extraction & SheetColName
	mdTbl := "| Company | Role |\n|---|---|\n| OpenAI | Infra |\n| DeepSeek | Systems |"
	tbls := ExtractMarkdownTables(mdTbl)
	if len(tbls) != 1 || len(tbls[0]) != 3 || tbls[0][1][0] != "OpenAI" {
		t.Fatalf("unexpected extracted tables: %+v", tbls)
	}
	if SheetColName(0) != "A" || SheetColName(25) != "Z" || SheetColName(26) != "AA" {
		t.Fatalf("unexpected SheetColName values: %q %q %q", SheetColName(0), SheetColName(25), SheetColName(26))
	}

	// 5. Card 2.0 open_url button behavior
	card := BuildActionCardV2("Doc Ready", "", "Done", "", "green", []ChoiceButton{{
		Label: "打开飞书文档",
		Type:  "primary",
		URL:   "https://feishu.cn/docx/abc123",
	}})
	b, _ := json.Marshal(card)
	if !strings.Contains(string(b), `"type":"open_url"`) || !strings.Contains(string(b), `"default_url":"https://feishu.cn/docx/abc123"`) {
		t.Fatalf("expected open_url behavior on ChoiceButton card: %s", string(b))
	}

	// 6. Router commands for export_doc & models refresh
	if p := ParseMessage("转飞书文档", nil, "antigravity", true); p == nil || p.Action != "export_doc" {
		t.Fatalf("expected export_doc action for 转飞书文档, got %+v", p)
	}
	if p := ParseMessage("刷新模型", nil, "antigravity", true); p == nil || p.Action != "models" || !p.RefreshModels {
		t.Fatalf("expected models refresh action for 刷新模型, got %+v", p)
	}
	if p := ParseMessage("额度", nil, "antigravity", true); p == nil || p.Action != "quota" {
		t.Fatalf("expected quota action for 额度, got %+v", p)
	}
	if p := ParseMessage("刷新额度", nil, "codex", true); p == nil || p.Action != "quota" || !p.RefreshModels {
		t.Fatalf("expected quota refresh action for 刷新额度, got %+v", p)
	}
	if p := ParseMessage("同步", nil, "antigravity", true); p == nil || p.Action != "sync_session" {
		t.Fatalf("expected sync_session action for 同步, got %+v", p)
	}
	if p := ParseMessage("/sync", nil, "antigravity", true); p == nil || p.Action != "sync_session" {
		t.Fatalf("expected sync_session action for /sync, got %+v", p)
	}
}
