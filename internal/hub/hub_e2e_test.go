package hub

import (
	"bytes"
	"context"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"strings"
	"testing"
	"time"

	"github.com/Hanwen-Jiang/openreins/internal/agent"
	"github.com/Hanwen-Jiang/openreins/internal/config"
	"github.com/Hanwen-Jiang/openreins/internal/protocol"
	"github.com/coder/websocket"
)

func TestHubPairingAndEndToEndRPC(t *testing.T) {
	tmp := t.TempDir()
	rwDir := filepath.Join(tmp, "ws_rw")
	roDir := filepath.Join(tmp, "ws_ro")
	_ = os.MkdirAll(rwDir, 0o755)
	_ = os.MkdirAll(roDir, 0o755)
	_ = os.WriteFile(filepath.Join(roDir, "readme.md"), []byte("# RO\n"), 0o644)

	hubStore, err := NewStore(filepath.Join(tmp, "hub.json"))
	if err != nil {
		t.Fatal(err)
	}
	auth := NewAuth(false, "test-access-key", "test-jwt-secret")
	srv := NewServer(hubStore, auth, "selfhost", "test")
	ts := httptest.NewServer(srv)
	defer ts.Close()

	// 1. Login with access key
	loginBody, _ := json.Marshal(map[string]string{"access_key": "test-access-key"})
	lresp, err := http.Post(ts.URL+"/api/auth/login", "application/json", bytes.NewReader(loginBody))
	if err != nil || lresp.StatusCode != 200 {
		t.Fatalf("login failed: %v status=%v", err, lresp)
	}
	var loginRes struct {
		Token string `json:"token"`
	}
	_ = json.NewDecoder(lresp.Body).Decode(&loginRes)
	_ = lresp.Body.Close()

	// 2. Host config + daemon
	cfgStore, err := config.OpenStore(filepath.Join(tmp, "host.json"))
	if err != nil {
		t.Fatal(err)
	}
	_, _ = cfgStore.Update(func(c *config.HostConfig) error {
		c.Roots = []protocol.WorkspaceRoot{
			{ID: "rw1", Name: "rw", Path: rwDir, Mode: protocol.RootModeRW},
			{ID: "ro1", Name: "ro", Path: roDir, Mode: protocol.RootModeRO},
		}
		return nil
	})

	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()
	daemon := agent.NewDaemon(ctx, cfgStore)

	// 3. Pair request -> user claim -> poll
	pr, pollTok := hubStore.CreatePairRequest("devbox", "linux", "amd64", "0.1.0", daemon.Scopes().Scopes)
	claimPayload, _ := json.Marshal(map[string]string{"code": pr.Code, "name": "DevBox"})
	creq, _ := http.NewRequest(http.MethodPost, ts.URL+"/api/pair/claim", bytes.NewReader(claimPayload))
	creq.Header.Set("Authorization", "Bearer "+loginRes.Token)
	creq.Header.Set("Content-Type", "application/json")
	cresp, err := http.DefaultClient.Do(creq)
	if err != nil || cresp.StatusCode != 200 {
		t.Fatalf("claim failed: %v %v", err, cresp)
	}
	_ = cresp.Body.Close()

	polled, pstatus := hubStore.PollPairRequest(pr.ID, pollTok)
	if pstatus != 200 || polled.Status != "claimed" || polled.IssuedSecret == "" {
		t.Fatalf("poll failed: status=%d polled=%+v", pstatus, polled)
	}
	_, err = cfgStore.Update(func(c *config.HostConfig) error {
		c.HostID = polled.HostID
		c.HostName = polled.HostName
		c.HostSecret = polled.IssuedSecret
		c.HubURL = ts.URL
		return nil
	})
	if err != nil {
		t.Fatal(err)
	}

	// 4. Connect daemon outbound WS
	go func() { _ = daemon.RunConnectLoop(ctx, ts.URL) }()

	deadline := time.Now().Add(5 * time.Second)
	for time.Now().Before(deadline) {
		if srv.Relay.IsOnline(polled.HostID) {
			break
		}
		time.Sleep(50 * time.Millisecond)
	}
	if !srv.Relay.IsOnline(polled.HostID) {
		t.Fatal("host failed to come online")
	}

	// 5. Connect browser client WS and run RPCs
	wsURL := "ws" + strings.TrimPrefix(ts.URL, "http") + "/api/ws/client?host_id=" + polled.HostID + "&token=" + loginRes.Token
	cliConn, _, err := websocket.Dial(ctx, wsURL, nil)
	if err != nil {
		t.Fatalf("client ws dial: %v", err)
	}
	cliConn.SetReadLimit(20 * 1024 * 1024)
	defer cliConn.Close(websocket.StatusNormalClosure, "done")

	callRPC := func(id, method string, params any) protocol.Envelope {
		t.Helper()
		pb, _ := json.Marshal(params)
		idb, _ := json.Marshal(id)
		reqBytes, _ := json.Marshal(protocol.Envelope{
			JSONRPC: "2.0",
			ID:      idb,
			Method:  method,
			Params:  pb,
		})
		if err := cliConn.Write(ctx, websocket.MessageText, reqBytes); err != nil {
			t.Fatalf("write rpc: %v", err)
		}
		for {
			_, msg, err := cliConn.Read(ctx)
			if err != nil {
				t.Fatalf("read rpc: %v", err)
			}
			var env protocol.Envelope
			_ = json.Unmarshal(msg, &env)
			if env.IsNotification() {
				continue
			}
			if string(env.ID) == string(idb) {
				return env
			}
		}
	}

	// fs.write on rw root succeeds
	wrResp := callRPC("w1", "fs.write", map[string]any{
		"root_id": "rw1", "path": "hello.txt", "content": "world", "encoding": "utf8",
	})
	if wrResp.Error != nil {
		t.Fatalf("expected rw write ok, got %v", wrResp.Error)
	}

	// fs.write on ro root rejected with CodeReadOnlyRoot
	roResp := callRPC("w2", "fs.write", map[string]any{
		"root_id": "ro1", "path": "bad.txt", "content": "nope", "encoding": "utf8",
	})
	if roResp.Error == nil || roResp.Error.Code != protocol.CodeReadOnlyRoot {
		t.Fatalf("expected CodeReadOnlyRoot (-32002), got %+v", roResp.Error)
	}

	// telemetry + harness.probe succeed
	telResp := callRPC("t1", "telemetry.snapshot", map[string]any{})
	if telResp.Error != nil {
		t.Fatalf("telemetry error: %v", telResp.Error)
	}
	probeResp := callRPC("p1", "harness.probe", map[string]any{})
	if probeResp.Error != nil {
		t.Fatalf("probe error: %v", probeResp.Error)
	}
}
