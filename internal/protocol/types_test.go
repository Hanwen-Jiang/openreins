package protocol

import (
	"encoding/json"
	"testing"
)

func TestEnvelopeClassification(t *testing.T) {
	var req Envelope
	if err := json.Unmarshal([]byte(`{"jsonrpc":"2.0","id":"1","method":"fs.list","params":{}}`), &req); err != nil {
		t.Fatalf("unmarshal req: %v", err)
	}
	if !req.IsRequest() || req.IsNotification() || req.IsResponse() {
		t.Fatalf("expected request classification, got req=%v notif=%v resp=%v", req.IsRequest(), req.IsNotification(), req.IsResponse())
	}

	var notif Envelope
	if err := json.Unmarshal([]byte(`{"jsonrpc":"2.0","method":"telemetry.tick","params":{}}`), &notif); err != nil {
		t.Fatalf("unmarshal notif: %v", err)
	}
	if !notif.IsNotification() || notif.IsRequest() || notif.IsResponse() {
		t.Fatalf("expected notification classification")
	}

	var resp Envelope
	if err := json.Unmarshal([]byte(`{"jsonrpc":"2.0","id":42,"result":{"ok":true}}`), &resp); err != nil {
		t.Fatalf("unmarshal resp: %v", err)
	}
	if !resp.IsResponse() || resp.IsRequest() || resp.IsNotification() {
		t.Fatalf("expected response classification")
	}
}
