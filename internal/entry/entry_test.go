package entry

import (
	"context"
	"net/http"
	"path/filepath"
	"strings"
	"testing"
	"time"
)

func TestEntryConnectionSecretRedactionAndDedupAndRateLimit(t *testing.T) {
	st, err := NewStore(filepath.Join(t.TempDir(), "entry.json"))
	if err != nil {
		t.Fatal(err)
	}
	conn, secret := st.CreateConnection(Connection{
		UserID:      "owner",
		Kind:        "webhook",
		Name:        "CI Alert",
		HostID:      "host_1",
		RunsPerHour: 2,
		Config: map[string]any{
			"instruction_template": "Investigate alert",
		},
	})
	if conn.Enabled {
		t.Fatal("new connection must be disabled by default")
	}
	if secret == "" || !conn.HasSecret {
		t.Fatal("expected generated secret")
	}

	// RedactConnection never leaks secrets
	red := RedactConnection(conn, AllSchemas())
	if red.SecretHash != "" {
		t.Fatal("SecretHash leaked")
	}

	// Verify Bearer auth
	hdr := http.Header{}
	hdr.Set("Authorization", "Bearer "+secret)
	if !VerifyBearerSecret(hdr, conn.SecretHash) {
		t.Fatal("expected valid bearer secret")
	}
	hdr.Set("Authorization", "Bearer wrong")
	if VerifyBearerSecret(hdr, conn.SecretHash) {
		t.Fatal("expected wrong bearer secret rejected")
	}

	// Rotate secret invalidates old secret
	newSec, ok := st.RotateSecret(conn.ID, "owner")
	if !ok || newSec == secret {
		t.Fatal("RotateSecret failed")
	}
	updated, _ := st.GetConnection(conn.ID, "owner")
	hdr.Set("Authorization", "Bearer "+secret)
	if VerifyBearerSecret(hdr, updated.SecretHash) {
		t.Fatal("old secret should fail after rotation")
	}

	// Enable and test GenericWebhookKind Ingest + Deduplication + Rate limit
	updated, _ = st.UpdateConnection(conn.ID, "owner", func(c *Connection) { c.Enabled = true })
	kind := GenericWebhookKind{}
	hdr.Set("Authorization", "Bearer "+newSec)
	trigs, err := kind.Ingest(context.Background(), Inbound{
		Body:       []byte(`{"id":"evt-1","alert":"OOM"}`),
		Header:     hdr,
		Now:        time.Now(),
		Connection: updated,
	})
	if err != nil || len(trigs) != 1 || !strings.Contains(trigs[0].Materials, "<EXTERNAL_MATERIALS>") {
		t.Fatalf("unexpected ingest: trigs=%+v err=%v", trigs, err)
	}
	if _, added, err := st.EnqueueTrigger(updated, trigs[0]); err != nil || !added {
		t.Fatalf("first enqueue failed: added=%v err=%v", added, err)
	}
	if _, added, err := st.EnqueueTrigger(updated, trigs[0]); err != nil || added {
		t.Fatalf("duplicate trigger should not re-enqueue: added=%v err=%v", added, err)
	}
	// Second unique event succeeds, third hits RunsPerHour=2
	t2 := trigs[0]
	t2.DedupKey = "evt-2"
	if _, added, err := st.EnqueueTrigger(updated, t2); err != nil || !added {
		t.Fatalf("second enqueue failed: %v", err)
	}
	t3 := trigs[0]
	t3.DedupKey = "evt-3"
	if _, _, err := st.EnqueueTrigger(updated, t3); err == nil {
		t.Fatal("expected rate limit error on 3rd trigger")
	}
}
