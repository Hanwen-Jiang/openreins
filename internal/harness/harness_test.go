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
