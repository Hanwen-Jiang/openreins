package pty

import (
	"context"
	"encoding/base64"
	"strings"
	"sync"
	"testing"
	"time"

	"github.com/Hanwen-Jiang/openreins/internal/scope"
)

func TestPTYOpenInputOutput(t *testing.T) {
	ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancel()
	sc := scope.Detect(ctx)

	var mu sync.Mutex
	var buf strings.Builder
	mgr := NewManager(sc, func(sessionID, clientID string, data []byte) {
		mu.Lock()
		buf.Write(data)
		mu.Unlock()
	}, nil)
	defer mgr.CloseAll()

	sid, _, err := mgr.Open(ctx, true, "cli_1", sc.DefaultScope(), "/tmp", 100, 24)
	if err != nil {
		t.Fatalf("Open: %v", err)
	}
	time.Sleep(1500 * time.Millisecond)
	cmd := base64.StdEncoding.EncodeToString([]byte("echo $((12340+5))\r"))
	if err := mgr.Input(sid, cmd, ""); err != nil {
		t.Fatalf("Input: %v", err)
	}
	deadline := time.Now().Add(4 * time.Second)
	for time.Now().Before(deadline) {
		mu.Lock()
		s := buf.String()
		mu.Unlock()
		if strings.Contains(s, "12345") {
			return
		}
		time.Sleep(100 * time.Millisecond)
	}
	mu.Lock()
	t.Fatalf("did not find 12345 in pty output: %q", buf.String())
}
