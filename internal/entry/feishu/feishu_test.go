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
