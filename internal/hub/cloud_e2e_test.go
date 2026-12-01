//go:build e2e

package hub

import (
	"bytes"
	"context"
	"encoding/base64"
	"encoding/json"
	"net/http"
	"os"
	"path/filepath"
	"strings"
	"sync"
	"testing"
	"time"

	"github.com/Hanwen-Jiang/openreins/internal/protocol"
	"github.com/coder/websocket"
)

func loadAccessKey(t *testing.T) string {
	t.Helper()
	home, _ := os.UserHomeDir()
	raw, err := os.ReadFile(filepath.Join(home, ".config", "openreins", "cloud-secrets.env"))
	if err != nil {
		t.Fatalf("read cloud-secrets.env: %v", err)
	}
	for _, ln := range strings.Split(string(raw), "\n") {
		if strings.HasPrefix(ln, "REINS_ACCESS_KEY=") {
			return strings.TrimSpace(strings.TrimPrefix(ln, "REINS_ACCESS_KEY="))
		}
	}
	t.Fatal("REINS_ACCESS_KEY not found")
	return ""
}

func TestCloudLiveE2E(t *testing.T) {
	baseURL := strings.TrimRight(os.Getenv("REINS_E2E_URL"), "/")
	if baseURL == "" {
		baseURL = "https://reins.nsnzd.com"
	}
	ctx, cancel := context.WithTimeout(context.Background(), 45*time.Second)
	defer cancel()

	// 1. Verify HTML & Health
	resp, err := http.Get(baseURL + "/")
	if err != nil || resp.StatusCode != 200 {
		t.Fatalf("GET %s/ failed: err=%v resp=%v", baseURL, err, resp)
	}
	_ = resp.Body.Close()

	hresp, err := http.Get(baseURL + "/api/health")
	if err != nil || hresp.StatusCode != 200 {
		t.Fatalf("GET %s/api/health failed: %v", baseURL, err)
	}
	_ = hresp.Body.Close()

	// 2. Login
	ak := loadAccessKey(t)
	lbody, _ := json.Marshal(map[string]string{"access_key": ak})
	lresp, err := http.Post(baseURL+"/api/auth/login", "application/json", bytes.NewReader(lbody))
	if err != nil || lresp.StatusCode != 200 {
		t.Fatalf("login failed: %v", err)
	}
	var loginOut struct {
		Token string `json:"token"`
	}
	_ = json.NewDecoder(lresp.Body).Decode(&loginOut)
	_ = lresp.Body.Close()
	if loginOut.Token == "" {
		t.Fatal("empty jwt token")
	}

	// 3. Claim pairing code if passed via REINS_PAIR_CODE
	if code := strings.TrimSpace(os.Getenv("REINS_PAIR_CODE")); code != "" {
		cbody, _ := json.Marshal(map[string]string{"code": code, "name": "Lab-RTX4080-WSL"})
		creq, _ := http.NewRequest(http.MethodPost, baseURL+"/api/pair/claim", bytes.NewReader(cbody))
		creq.Header.Set("Authorization", "Bearer "+loginOut.Token)
		creq.Header.Set("Content-Type", "application/json")
		cresp, cerr := http.DefaultClient.Do(creq)
		if cerr != nil || cresp.StatusCode != 200 {
			t.Fatalf("pair claim failed: %v status=%v", cerr, cresp)
		}
		_ = cresp.Body.Close()
	}

	// 4. Wait for Lab-RTX4080-WSL online in /api/hosts
	var hostID string
	for i := 0; i < 20; i++ {
		hreq, _ := http.NewRequest(http.MethodGet, baseURL+"/api/hosts", nil)
		hreq.Header.Set("Authorization", "Bearer "+loginOut.Token)
		hr, herr := http.DefaultClient.Do(hreq)
		if herr == nil && hr.StatusCode == 200 {
			var list struct {
				Hosts []struct {
					ID     string `json:"id"`
					Name   string `json:"name"`
					Online bool   `json:"online"`
				} `json:"hosts"`
			}
			_ = json.NewDecoder(hr.Body).Decode(&list)
			_ = hr.Body.Close()
			for _, h := range list.Hosts {
				if h.Online {
					hostID = h.ID
					break
				}
			}
			if hostID != "" {
				break
			}
		}
		time.Sleep(1 * time.Second)
	}
	if hostID == "" {
		t.Fatal("no online host found on " + baseURL)
	}
	t.Logf("Connected to live cloud host_id=%s", hostID)

	// 5. Connect Client WebSocket
	wsURL := "wss" + strings.TrimPrefix(baseURL, "https") + "/api/ws/client?host_id=" + hostID + "&token=" + loginOut.Token
	conn, _, err := websocket.Dial(ctx, wsURL, nil)
	if err != nil {
		t.Fatalf("ws dial %s: %v", wsURL, err)
	}
	conn.SetReadLimit(20 * 1024 * 1024)
	defer conn.Close(websocket.StatusNormalClosure, "done")

	var ptyMu sync.Mutex
	ptyBufs := make(map[string]*strings.Builder)
	dsrCh := make(chan string, 16)
	appendPTY := func(sid, dataB64 string) {
		dec, _ := base64.StdEncoding.DecodeString(dataB64)
		if bytes.Contains(dec, []byte("\x1b[6n")) {
			select {
			case dsrCh <- sid:
			default:
			}
		}
		ptyMu.Lock()
		b, ok := ptyBufs[sid]
		if !ok {
			b = &strings.Builder{}
			ptyBufs[sid] = b
		}
		b.Write(dec)
		ptyMu.Unlock()
	}
	getPTY := func(sid string) string {
		ptyMu.Lock()
		defer ptyMu.Unlock()
		if b, ok := ptyBufs[sid]; ok {
			return b.String()
		}
		return ""
	}

	msgCh := make(chan protocol.Envelope, 128)
	readErrCh := make(chan error, 1)
	go func() {
		for {
			_, msg, rerr := conn.Read(ctx)
			if rerr != nil {
				readErrCh <- rerr
				return
			}
			var env protocol.Envelope
			if json.Unmarshal(msg, &env) == nil {
				if env.Method == "pty.output" {
					var p struct {
						SessionID string `json:"session_id"`
						DataB64   string `json:"data_b64"`
					}
					if json.Unmarshal(env.Params, &p) == nil {
						appendPTY(p.SessionID, p.DataB64)
					}
					continue
				}
				msgCh <- env
			}
		}
	}()

	call := func(id, method string, params any) protocol.Envelope {
		t.Helper()
		pb, _ := json.Marshal(params)
		idb, _ := json.Marshal(id)
		raw, _ := json.Marshal(protocol.Envelope{JSONRPC: "2.0", ID: idb, Method: method, Params: pb})
		if err := conn.Write(ctx, websocket.MessageText, raw); err != nil {
			t.Fatalf("ws write %s: %v", method, err)
		}
		for {
			select {
			case err := <-readErrCh:
				t.Fatalf("ws read %s: %v", method, err)
			case env := <-msgCh:
				if env.IsNotification() {
					continue
				}
				if string(env.ID) == string(idb) {
					return env
				}
			}
		}
	}

	// 6. roots.list -> find rw (/mnt/e/workspace) & ro (/mnt/f/实验室/数据集)
	rootsEnv := call("r1", "roots.list", map[string]any{})
	if rootsEnv.Error != nil {
		t.Fatalf("roots.list error: %v", rootsEnv.Error)
	}
	var rootsOut struct {
		Roots []protocol.WorkspaceRoot `json:"roots"`
	}
	_ = json.Unmarshal(rootsEnv.Result, &rootsOut)
	var rwRoot, roRoot string
	for _, r := range rootsOut.Roots {
		if r.Mode == protocol.RootModeRW && strings.Contains(r.Path, "/mnt/e/workspace") {
			rwRoot = r.ID
		}
		if r.Mode == protocol.RootModeRO && strings.Contains(r.Path, "/mnt/f/") {
			roRoot = r.ID
		}
	}
	if rwRoot == "" || roRoot == "" {
		t.Fatalf("expected both rw (/mnt/e/workspace) and ro (/mnt/f/...) roots, got %+v", rootsOut.Roots)
	}

	// 7. fs.list on both + fs.read README.md + security boundary assertions
	if e := call("fl1", "fs.list", map[string]any{"root_id": rwRoot, "path": "."}); e.Error != nil {
		t.Fatalf("fs.list rw failed: %v", e.Error)
	}
	if e := call("fl2", "fs.list", map[string]any{"root_id": roRoot, "path": "."}); e.Error != nil {
		t.Fatalf("fs.list ro failed: %v", e.Error)
	}
	if e := call("fr1", "fs.read", map[string]any{"root_id": rwRoot, "path": "agent/openreins/README.md"}); e.Error != nil {
		t.Fatalf("fs.read README.md failed: %v", e.Error)
	}
	if e := call("fw_ro", "fs.write", map[string]any{"root_id": roRoot, "path": "should_never_write.txt", "content": "x", "encoding": "utf8"}); e.Error == nil || e.Error.Code != protocol.CodeReadOnlyRoot {
		t.Fatalf("expected CodeReadOnlyRoot on /mnt/f, got %+v", e.Error)
	}
	if e := call("fe1", "fs.read", map[string]any{"root_id": rwRoot, "path": "../../etc/passwd"}); e.Error == nil || e.Error.Code != protocol.CodePathEscape {
		t.Fatalf("expected CodePathEscape on traversal, got %+v", e.Error)
	}
	if e := call("fs_sens", "fs.read", map[string]any{"root_id": rwRoot, "path": "research/High-Order/.env"}); e.Error == nil || e.Error.Code != protocol.CodeSensitiveFile {
		t.Fatalf("expected CodeSensitiveFile on .env, got %+v", e.Error)
	}

	// 8. git.status on openreins
	gs := call("gs1", "git.status", map[string]any{"root_id": rwRoot, "sub_path": "agent/openreins"})
	if gs.Error != nil || !strings.Contains(string(gs.Result), `"is_repo":true`) {
		t.Fatalf("git.status unexpected: %s err=%v", string(gs.Result), gs.Error)
	}

	// 9. Dual-scope Web PTY ([wsl] bash & [windows] powershell)
	for _, sc := range []struct {
		scope string
		cmd   string
		want  string
	}{
		{"wsl", "echo $((12340+5))\r", "12345"},
		{"windows", "Write-Output (12340+5)\r\n", "12345"},
	} {
		po := call("po_"+sc.scope, "pty.open", map[string]any{"scope": sc.scope, "root_id": rwRoot, "cols": 100, "rows": 24})
		if po.Error != nil {
			t.Fatalf("pty.open %s failed: %v", sc.scope, po.Error)
		}
		var opened struct {
			SessionID string `json:"session_id"`
		}
		_ = json.Unmarshal(po.Result, &opened)
		// Wait briefly for shell prompt initialization (and reply to ConPTY DSR \x1b[6n like xterm.js)
		for i := 0; i < 30; i++ {
			select {
			case dsid := <-dsrCh:
				_ = call("dsr_"+sc.scope, "pty.input", map[string]any{
					"session_id": dsid,
					"data_b64":   base64.StdEncoding.EncodeToString([]byte("\x1b[1;1R")),
				})
			default:
			}
			bufNow := getPTY(opened.SessionID)
			if bufNow != "" && !strings.HasSuffix(bufNow, "\x1b[6n") {
				break
			}
			time.Sleep(150 * time.Millisecond)
		}
		time.Sleep(400 * time.Millisecond)

		pi := call("pi_"+sc.scope, "pty.input", map[string]any{
			"session_id": opened.SessionID,
			"data_b64":   base64.StdEncoding.EncodeToString([]byte(sc.cmd)),
		})
		if pi.Error != nil {
			t.Fatalf("pty.input %s failed: %v", sc.scope, pi.Error)
		}
		pr := call("pr_"+sc.scope, "pty.resize", map[string]any{
			"session_id": opened.SessionID,
			"cols":       120,
			"rows":       30,
		})
		if pr.Error != nil {
			t.Fatalf("pty.resize %s failed: %v", sc.scope, pr.Error)
		}
		waitEnd := time.Now().Add(12 * time.Second)
		for time.Now().Before(waitEnd) {
			if strings.Contains(getPTY(opened.SessionID), sc.want) {
				break
			}
			time.Sleep(100 * time.Millisecond)
		}
		gotBuf := getPTY(opened.SessionID)
		_ = call("pc_"+sc.scope, "pty.close", map[string]any{"session_id": opened.SessionID})
		if !strings.Contains(gotBuf, sc.want) {
			t.Fatalf("pty %s did not echo %q, got %q", sc.scope, sc.want, gotBuf)
		}
		t.Logf("PTY scope [%s] verified!", sc.scope)
	}

	// 10. Telemetry & Harness Probe
	tel := call("tel1", "telemetry.snapshot", map[string]any{})
	if tel.Error != nil || !strings.Contains(string(tel.Result), "RTX 4080") {
		t.Fatalf("telemetry.snapshot unexpected: %s err=%v", string(tel.Result), tel.Error)
	}
	hp := call("hp1", "harness.probe", map[string]any{})
	if hp.Error != nil || !strings.Contains(string(hp.Result), `"installed":true`) {
		t.Fatalf("harness.probe unexpected: %s err=%v", string(hp.Result), hp.Error)
	}

	// 11. Phase 2: harness.sessions & harness.transcript across real host sessions
	hs := call("hs1", "harness.sessions", map[string]any{"limit": 20})
	if hs.Error != nil {
		t.Fatalf("harness.sessions failed: %v", hs.Error)
	}
	var sessOut struct {
		Sessions []struct {
			ID      string `json:"id"`
			Harness string `json:"harness"`
			Scope   string `json:"scope"`
			Title   string `json:"title"`
		} `json:"sessions"`
	}
	_ = json.Unmarshal(hs.Result, &sessOut)
	if len(sessOut.Sessions) == 0 {
		t.Fatalf("expected real discovered sessions on host, got 0")
	}
	first := sessOut.Sessions[0]
	ht := call("ht1", "harness.transcript", map[string]any{
		"harness":    first.Harness,
		"scope":      first.Scope,
		"session_id": first.ID,
	})
	if ht.Error != nil {
		t.Fatalf("harness.transcript (%s/%s) failed: %v", first.Harness, first.ID, ht.Error)
	}

	// 12. Phase 3: Entry Points schemas, disabled-by-default create, Feishu challenge, Card 2.0 simulate & cleanup
	scReq, _ := http.NewRequest(http.MethodGet, baseURL+"/api/entries/schemas", nil)
	scReq.Header.Set("Authorization", "Bearer "+loginOut.Token)
	scResp, err := http.DefaultClient.Do(scReq)
	if err != nil || scResp.StatusCode != 200 {
		t.Fatalf("GET /api/entries/schemas failed: err=%v resp=%v", err, scResp)
	}
	var schemasOut struct {
		Schemas []struct {
			Name string `json:"name"`
		} `json:"schemas"`
	}
	_ = json.NewDecoder(scResp.Body).Decode(&schemasOut)
	_ = scResp.Body.Close()
	if len(schemasOut.Schemas) < 4 {
		t.Fatalf("expected >=4 entry schemas, got %+v", schemasOut.Schemas)
	}

	createBody, _ := json.Marshal(map[string]any{
		"kind":    "feishu",
		"name":    "E2E-Test-Feishu",
		"host_id": hostID,
		"root_id": rwRoot,
		"scope":   "wsl",
		"harness": "antigravity",
		"config":  map[string]any{"channel_mode": "webhook"},
	})
	ceReq, _ := http.NewRequest(http.MethodPost, baseURL+"/api/entries", bytes.NewReader(createBody))
	ceReq.Header.Set("Authorization", "Bearer "+loginOut.Token)
	ceReq.Header.Set("Content-Type", "application/json")
	ceResp, err := http.DefaultClient.Do(ceReq)
	if err != nil || ceResp.StatusCode != 200 {
		t.Fatalf("POST /api/entries failed: err=%v resp=%v", err, ceResp)
	}
	var ceOut struct {
		Entry struct {
			ID      string `json:"id"`
			Enabled bool   `json:"enabled"`
		} `json:"entry"`
		Secret string `json:"secret"`
	}
	_ = json.NewDecoder(ceResp.Body).Decode(&ceOut)
	_ = ceResp.Body.Close()
	if ceOut.Entry.ID == "" || ceOut.Entry.Enabled || ceOut.Secret == "" {
		t.Fatalf("unexpected created entry: %+v", ceOut)
	}

	// Verify Feishu url_verification challenge
	chBody, _ := json.Marshal(map[string]string{"type": "url_verification", "challenge": "openreins_challenge_ok"})
	chResp, err := http.Post(baseURL+"/api/hooks/feishu/"+ceOut.Entry.ID, "application/json", bytes.NewReader(chBody))
	if err != nil || chResp.StatusCode != 200 {
		t.Fatalf("feishu challenge failed: err=%v resp=%v", err, chResp)
	}
	var chOut struct {
		Challenge string `json:"challenge"`
	}
	_ = json.NewDecoder(chResp.Body).Decode(&chOut)
	_ = chResp.Body.Close()
	if chOut.Challenge != "openreins_challenge_ok" {
		t.Fatalf("unexpected challenge echo: %+v", chOut)
	}

	// Simulate Card 2.0
	simBody, _ := json.Marshal(map[string]string{"text": "/reins #1 check"})
	simReq, _ := http.NewRequest(http.MethodPost, baseURL+"/api/entries/"+ceOut.Entry.ID+"/simulate", bytes.NewReader(simBody))
	simReq.Header.Set("Authorization", "Bearer "+loginOut.Token)
	simReq.Header.Set("Content-Type", "application/json")
	simResp, err := http.DefaultClient.Do(simReq)
	if err != nil || simResp.StatusCode != 200 {
		t.Fatalf("simulate failed: %v", err)
	}
	var simOut struct {
		Card map[string]any `json:"card"`
	}
	_ = json.NewDecoder(simResp.Body).Decode(&simOut)
	_ = simResp.Body.Close()
	if simOut.Card["schema"] != "2.0" {
		t.Fatalf("expected Card 2.0 schema, got %+v", simOut.Card)
	}

	// Delete test entry cleanly
	delReq, _ := http.NewRequest(http.MethodDelete, baseURL+"/api/entries/"+ceOut.Entry.ID, nil)
	delReq.Header.Set("Authorization", "Bearer "+loginOut.Token)
	delResp, err := http.DefaultClient.Do(delReq)
	if err == nil {
		_ = delResp.Body.Close()
	}

	t.Logf("Cloud E2E verified Phase 1+2+3 end-to-end against %s (discovered %d sessions; sample %s/%s)!", baseURL, len(sessOut.Sessions), first.Harness, first.ID)
}
