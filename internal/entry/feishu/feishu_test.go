package feishu

import (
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
