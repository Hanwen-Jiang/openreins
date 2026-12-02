package agent

import (
	"bytes"
	"context"
	"encoding/base64"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"log"
	"net/http"
	"os"
	"path/filepath"
	"runtime"
	"strings"
	"sync"
	"time"

	"github.com/Hanwen-Jiang/openreins/internal/config"
	"github.com/Hanwen-Jiang/openreins/internal/harness"
	"github.com/Hanwen-Jiang/openreins/internal/protocol"
	"github.com/Hanwen-Jiang/openreins/internal/pty"
	"github.com/Hanwen-Jiang/openreins/internal/scope"
	"github.com/Hanwen-Jiang/openreins/internal/telemetry"
	"github.com/Hanwen-Jiang/openreins/internal/workspace"
	"github.com/coder/websocket"
)

const Version = "0.1.0"

// ExtraHandler allows Phase 2/3 modules (harness execution, entry dispatch) to plug into the daemon RPC router.
type ExtraHandler func(ctx context.Context, method string, params json.RawMessage) (any, *protocol.RPCError, bool)

// Daemon manages local scope detection, sandboxed workspace RPCs, PTY, telemetry, and outbound WSS relay connection.
type Daemon struct {
	store     *config.Store
	scopes    *scope.Manager
	telemetry *telemetry.Collector
	ptyMgr    *pty.Manager
	startedAt string

	notifyMu sync.RWMutex
	notifyFn func(protocol.Envelope)

	extraMu sync.RWMutex
	extras  []ExtraHandler
}

// NewDaemon initializes a Host Daemon backed by cfgStore.
func NewDaemon(ctx context.Context, cfgStore *config.Store) *Daemon {
	sc := scope.Detect(ctx)
	d := &Daemon{
		store:     cfgStore,
		scopes:    sc,
		telemetry: telemetry.NewCollector(),
		startedAt: time.Now().UTC().Format(time.RFC3339),
	}
	d.ptyMgr = pty.NewManager(
		sc,
		func(sessionID, clientID string, data []byte) {
			d.Emit("pty.output", map[string]any{
				"session_id": sessionID,
				"client_id":  clientID,
				"data_b64":   base64.StdEncoding.EncodeToString(data),
			})
		},
		func(sessionID, clientID string, exitCode int, errMsg string) {
			d.Emit("pty.exit", map[string]any{
				"session_id": sessionID,
				"client_id":  clientID,
				"exit_code":  exitCode,
				"error":      errMsg,
			})
		},
	)
	go func() {
		ctx2, cancel := context.WithTimeout(context.Background(), 8*time.Second)
		defer cancel()
		_ = harness.ProbeAllCached(ctx2, sc, true)
	}()
	return d
}

// RegisterExtra adds an extension RPC handler (Phase 2 harness execution / Phase 3 entry dispatch).
func (d *Daemon) RegisterExtra(h ExtraHandler) {
	d.extraMu.Lock()
	defer d.extraMu.Unlock()
	d.extras = append(d.extras, h)
}

// Scopes returns the host's detected scope manager.
func (d *Daemon) Scopes() *scope.Manager {
	return d.scopes
}

// Store returns the host's config store.
func (d *Daemon) Store() *config.Store {
	return d.store
}

// Emit sends an asynchronous JSON-RPC 2.0 notification over the active hub link.
func (d *Daemon) Emit(method string, params any) {
	d.notifyMu.RLock()
	fn := d.notifyFn
	d.notifyMu.RUnlock()
	if fn == nil {
		return
	}
	raw, err := json.Marshal(params)
	if err != nil {
		return
	}
	fn(protocol.Envelope{
		JSONRPC: protocol.JSONRPCVersion,
		Method:  method,
		Params:  raw,
	})
}

// HostInfo builds the current enriched HostInfo payload.
func (d *Daemon) HostInfo() protocol.HostInfo {
	cfg := d.store.Snapshot()
	hostname, _ := os.Hostname()
	roots := make([]protocol.WorkspaceRoot, 0, len(cfg.Roots))
	for _, r := range cfg.Roots {
		roots = append(roots, d.scopes.EnrichRoot(r))
	}
	name := cfg.HostName
	if name == "" {
		name = hostname
	}
	return protocol.HostInfo{
		HostID:    cfg.HostID,
		Name:      name,
		Hostname:  hostname,
		OS:        runtime.GOOS,
		Arch:      runtime.GOARCH,
		Version:   Version,
		AllowPTY:  cfg.AllowPTY,
		Scopes:    d.scopes.Scopes,
		Roots:     roots,
		StartedAt: d.startedAt,
	}
}

// EnsurePaired pairs with hubURL using the 6-digit OTP code flow if no host_secret is stored yet.
func (d *Daemon) EnsurePaired(ctx context.Context, hubURL string) (config.HostConfig, error) {
	hubURL = strings.TrimRight(strings.TrimSpace(hubURL), "/")
	cfg := d.store.Snapshot()
	if cfg.HostID != "" && cfg.HostSecret != "" && (cfg.HubURL == "" || cfg.HubURL == hubURL) {
		if cfg.HubURL == "" {
			cfg, _ = d.store.Update(func(c *config.HostConfig) error {
				c.HubURL = hubURL
				return nil
			})
		}
		return cfg, nil
	}

	hostname, _ := os.Hostname()
	reqBody := map[string]any{
		"hostname": hostname,
		"os":       runtime.GOOS,
		"arch":     runtime.GOARCH,
		"scopes":   d.scopes.Scopes,
		"version":  Version,
	}
	raw, _ := json.Marshal(reqBody)
	httpClient := &http.Client{Timeout: 15 * time.Second}
	resp, err := httpClient.Post(hubURL+"/api/pair/request", "application/json", bytes.NewReader(raw))
	if err != nil {
		return config.HostConfig{}, fmt.Errorf("request pairing code: %w", err)
	}
	defer resp.Body.Close()
	bodyBytes, _ := io.ReadAll(io.LimitReader(resp.Body, 1<<20))
	if resp.StatusCode >= 300 {
		return config.HostConfig{}, fmt.Errorf("pair request failed (%d): %s", resp.StatusCode, strings.TrimSpace(string(bodyBytes)))
	}
	var pr struct {
		PairID    string `json:"pair_id"`
		Code      string `json:"code"`
		PollToken string `json:"poll_token"`
		ExpiresAt int64  `json:"expires_at"`
	}
	if err := json.Unmarshal(bodyBytes, &pr); err != nil {
		return config.HostConfig{}, fmt.Errorf("decode pair response: %w", err)
	}

	fmt.Fprintf(os.Stderr, "\n====================================================\n")
	fmt.Fprintf(os.Stderr, "  OpenReins Device Pairing\n")
	fmt.Fprintf(os.Stderr, "  Hub:  %s\n", hubURL)
	fmt.Fprintf(os.Stderr, "  Code: %s\n", pr.Code)
	fmt.Fprintf(os.Stderr, "  Open the web workbench -> '+ Pair Device' and enter this 6-digit code.\n")
	fmt.Fprintf(os.Stderr, "====================================================\n\n")

	ticker := time.NewTicker(2 * time.Second)
	defer ticker.Stop()
	for {
		select {
		case <-ctx.Done():
			return config.HostConfig{}, ctx.Err()
		case <-ticker.C:
			pollPayload, _ := json.Marshal(map[string]string{
				"pair_id":    pr.PairID,
				"poll_token": pr.PollToken,
			})
			presp, perr := httpClient.Post(hubURL+"/api/pair/poll", "application/json", bytes.NewReader(pollPayload))
			if perr != nil {
				continue
			}
			pbytes, _ := io.ReadAll(io.LimitReader(presp.Body, 1<<20))
			_ = presp.Body.Close()
			if presp.StatusCode == http.StatusGone || presp.StatusCode == http.StatusNotFound {
				return config.HostConfig{}, fmt.Errorf("pairing expired or rejected (%d)", presp.StatusCode)
			}
			var pollRes struct {
				Status     string `json:"status"`
				HostID     string `json:"host_id"`
				HostName   string `json:"host_name"`
				HostSecret string `json:"host_secret"`
			}
			if json.Unmarshal(pbytes, &pollRes) == nil && pollRes.Status == "claimed" && pollRes.HostSecret != "" {
				return d.store.Update(func(c *config.HostConfig) error {
					c.HubURL = hubURL
					c.HostID = pollRes.HostID
					c.HostName = pollRes.HostName
					c.HostSecret = pollRes.HostSecret
					return nil
				})
			}
		}
	}
}

// RunConnectLoop maintains a persistent outbound WebSocket connection to hubURL with exponential backoff.
func (d *Daemon) RunConnectLoop(ctx context.Context, hubURL string) error {
	hubURL = strings.TrimRight(strings.TrimSpace(hubURL), "/")
	defer d.ptyMgr.CloseAll()

	// Start periodic telemetry ticks while connected
	go func() {
		tk := time.NewTicker(4 * time.Second)
		defer tk.Stop()
		for {
			select {
			case <-ctx.Done():
				return
			case <-tk.C:
				snap := d.telemetry.Snapshot(ctx)
				d.Emit("telemetry.tick", snap)
			}
		}
	}()

	backoff := 1 * time.Second
	for {
		if ctx.Err() != nil {
			return ctx.Err()
		}
		cfg := d.store.Snapshot()
		if cfg.HostID == "" || cfg.HostSecret == "" {
			return errors.New("host is not paired")
		}
		wsURL := toWSURL(hubURL) + "/api/ws/host?host_id=" + cfg.HostID
		headers := http.Header{}
		headers.Set("Authorization", "Bearer "+cfg.HostSecret)
		conn, _, err := websocket.Dial(ctx, wsURL, &websocket.DialOptions{HTTPHeader: headers})
		if err != nil {
			select {
			case <-ctx.Done():
				return ctx.Err()
			case <-time.After(backoff):
				if backoff < 20*time.Second {
					backoff *= 2
				}
				continue
			}
		}
		backoff = 1 * time.Second
		if serr := d.serveConn(ctx, conn); serr != nil && ctx.Err() == nil {
			log.Printf("hub ws: disconnected (%v), reconnecting...", serr)
		}
	}
}

func (d *Daemon) serveConn(ctx context.Context, conn *websocket.Conn) error {
	conn.SetReadLimit(20 * 1024 * 1024) // 20 MiB frame limit for large reads/uploads
	connCtx, connCancel := context.WithCancel(ctx)
	defer connCancel()

	var writeMu sync.Mutex
	sendEnv := func(env protocol.Envelope) {
		raw, err := json.Marshal(env)
		if err != nil {
			return
		}
		writeMu.Lock()
		defer writeMu.Unlock()
		wctx, cancel := context.WithTimeout(connCtx, 15*time.Second)
		defer cancel()
		if err := conn.Write(wctx, websocket.MessageText, raw); err != nil {
			connCancel()
			_ = conn.CloseNow()
		}
	}

	d.notifyMu.Lock()
	d.notifyFn = sendEnv
	d.notifyMu.Unlock()
	defer func() {
		d.notifyMu.Lock()
		d.notifyFn = nil
		d.notifyMu.Unlock()
		_ = conn.Close(websocket.StatusNormalClosure, "closing")
	}()

	// Heartbeat WS ping every 20s to fail fast on half-open TUN/Cloudflare TCP sockets.
	go func() {
		tk := time.NewTicker(20 * time.Second)
		defer tk.Stop()
		for {
			select {
			case <-connCtx.Done():
				return
			case <-tk.C:
				pctx, pcancel := context.WithTimeout(connCtx, 10*time.Second)
				err := conn.Ping(pctx)
				pcancel()
				if err != nil {
					connCancel()
					_ = conn.CloseNow()
					return
				}
			}
		}
	}()

	// Send initial host hello + telemetry snapshot immediately
	d.Emit("host.hello", d.HostInfo())
	d.Emit("telemetry.tick", d.telemetry.Snapshot(ctx))

	for {
		_, data, err := conn.Read(connCtx)
		if err != nil {
			return err
		}
		var env protocol.Envelope
		if jerr := json.Unmarshal(data, &env); jerr != nil {
			continue
		}
		if env.Method == "relay.client_disconnected" {
			var p struct {
				ClientID string `json:"client_id"`
			}
			if json.Unmarshal(env.Params, &p) == nil {
				d.ptyMgr.CloseClientSessions(p.ClientID)
			}
			continue
		}
		if !env.IsRequest() {
			continue
		}
		go func(req protocol.Envelope) {
			resp := d.HandleRPC(ctx, extractClientID(req.ID), req)
			sendEnv(resp)
		}(env)
	}
}

func extractClientID(rawID json.RawMessage) string {
	var s string
	if json.Unmarshal(rawID, &s) == nil {
		if idx := strings.Index(s, "::"); idx > 0 {
			return s[:idx]
		}
	}
	return "local"
}

// HandleRPC executes one JSON-RPC 2.0 request and returns its response envelope.
func (d *Daemon) HandleRPC(ctx context.Context, clientID string, req protocol.Envelope) protocol.Envelope {
	res, rpcErr := d.dispatch(ctx, clientID, req.Method, req.Params)
	resp := protocol.Envelope{
		JSONRPC: protocol.JSONRPCVersion,
		ID:      req.ID,
	}
	if rpcErr != nil {
		resp.Error = rpcErr
		return resp
	}
	if res == nil {
		res = map[string]any{"ok": true}
	}
	b, err := json.Marshal(res)
	if err != nil {
		resp.Error = protocol.NewRPCError(protocol.CodeInternalError, err.Error())
		return resp
	}
	resp.Result = b
	return resp
}

func (d *Daemon) dispatch(ctx context.Context, clientID, method string, params json.RawMessage) (any, *protocol.RPCError) {
	switch method {
	case "host.info":
		return d.HostInfo(), nil

	case "host.set_policy":
		var p struct {
			AllowPTY *bool   `json:"allow_pty"`
			HostName *string `json:"host_name"`
		}
		if err := decodeParams(params, &p); err != nil {
			return nil, protocol.NewRPCError(protocol.CodeInvalidParams, err.Error())
		}
		_, err := d.store.Update(func(c *config.HostConfig) error {
			if p.AllowPTY != nil {
				c.AllowPTY = *p.AllowPTY
				if !c.AllowPTY {
					d.ptyMgr.CloseAll()
				}
			}
			if p.HostName != nil && strings.TrimSpace(*p.HostName) != "" {
				c.HostName = strings.TrimSpace(*p.HostName)
			}
			return nil
		})
		if err != nil {
			return nil, protocol.NewRPCError(protocol.CodeInternalError, err.Error())
		}
		return d.HostInfo(), nil

	case "roots.list":
		return map[string]any{"roots": d.HostInfo().Roots}, nil

	case "roots.upsert":
		var p struct {
			ID             string            `json:"id"`
			Name           string            `json:"name"`
			Path           string            `json:"path"`
			Scope          string            `json:"scope"`
			Mode           protocol.RootMode `json:"mode"`
			AllowSensitive bool              `json:"allow_sensitive"`
		}
		if err := decodeParams(params, &p); err != nil {
			return nil, protocol.NewRPCError(protocol.CodeInvalidParams, err.Error())
		}
		if strings.TrimSpace(p.Path) == "" {
			return nil, protocol.NewRPCError(protocol.CodeInvalidParams, "path is required")
		}
		if p.Mode != protocol.RootModeRW && p.Mode != protocol.RootModeRO {
			p.Mode = protocol.RootModeRO
		}
		normPath := scope.NormalizeForHostFS(p.Path, d.scopes.HostOS)
		st, serr := os.Stat(normPath)
		if serr != nil || !st.IsDir() {
			return nil, protocol.NewRPCError(protocol.CodeInvalidParams, fmt.Sprintf("directory does not exist on host: %s", normPath))
		}
		if p.ID == "" {
			p.ID = "root_" + config.RandomHex(4)
		}
		if p.Name == "" {
			p.Name = filepath.Base(normPath)
		}
		newRoot := d.scopes.EnrichRoot(protocol.WorkspaceRoot{
			ID:             p.ID,
			Name:           p.Name,
			Path:           normPath,
			Scope:          p.Scope,
			Mode:           p.Mode,
			AllowSensitive: p.AllowSensitive,
		})
		_, err := d.store.Update(func(c *config.HostConfig) error {
			replaced := false
			for i, cur := range c.Roots {
				if cur.ID == newRoot.ID || cur.Path == newRoot.Path {
					newRoot.ID = cur.ID
					c.Roots[i] = newRoot
					replaced = true
					break
				}
			}
			if !replaced {
				c.Roots = append(c.Roots, newRoot)
			}
			return nil
		})
		if err != nil {
			return nil, protocol.NewRPCError(protocol.CodeInternalError, err.Error())
		}
		roots := d.HostInfo().Roots
		d.Emit("roots.changed", map[string]any{"roots": roots})
		return map[string]any{"root": newRoot, "roots": roots}, nil

	case "roots.remove":
		var p struct {
			ID string `json:"id"`
		}
		if err := decodeParams(params, &p); err != nil || p.ID == "" {
			return nil, protocol.NewRPCError(protocol.CodeInvalidParams, "id is required")
		}
		_, err := d.store.Update(func(c *config.HostConfig) error {
			kept := make([]protocol.WorkspaceRoot, 0, len(c.Roots))
			for _, r := range c.Roots {
				if r.ID != p.ID {
					kept = append(kept, r)
				}
			}
			c.Roots = kept
			return nil
		})
		if err != nil {
			return nil, protocol.NewRPCError(protocol.CodeInternalError, err.Error())
		}
		roots := d.HostInfo().Roots
		d.Emit("roots.changed", map[string]any{"roots": roots})
		return map[string]any{"roots": roots}, nil

	case "fs.list":
		var p struct {
			RootID string `json:"root_id"`
			Path   string `json:"path"`
		}
		if err := decodeParams(params, &p); err != nil {
			return nil, protocol.NewRPCError(protocol.CodeInvalidParams, err.Error())
		}
		root, rerr := d.findRoot(p.RootID)
		if rerr != nil {
			return nil, workspace.ToRPCError(rerr)
		}
		entries, err := workspace.List(root, p.Path)
		if err != nil {
			return nil, workspace.ToRPCError(err)
		}
		return map[string]any{"entries": entries, "root": root}, nil

	case "fs.search":
		var p struct {
			RootID string `json:"root_id"`
			Query  string `json:"query"`
			Limit  int    `json:"limit"`
		}
		if err := decodeParams(params, &p); err != nil {
			return nil, protocol.NewRPCError(protocol.CodeInvalidParams, err.Error())
		}
		root, rerr := d.findRoot(p.RootID)
		if rerr != nil {
			return nil, workspace.ToRPCError(rerr)
		}
		hits, err := workspace.Search(ctx, root, p.Query, p.Limit)
		if err != nil {
			return nil, workspace.ToRPCError(err)
		}
		return map[string]any{"hits": hits}, nil

	case "fs.read":
		var p struct {
			RootID string `json:"root_id"`
			Path   string `json:"path"`
		}
		if err := decodeParams(params, &p); err != nil {
			return nil, protocol.NewRPCError(protocol.CodeInvalidParams, err.Error())
		}
		root, rerr := d.findRoot(p.RootID)
		if rerr != nil {
			return nil, workspace.ToRPCError(rerr)
		}
		res, err := workspace.Read(root, p.Path)
		if err != nil {
			return nil, workspace.ToRPCError(err)
		}
		return res, nil

	case "fs.write":
		var p struct {
			RootID         string `json:"root_id"`
			Path           string `json:"path"`
			Content        string `json:"content"`
			Encoding       string `json:"encoding"`
			ExpectedSHA256 string `json:"expected_sha256"`
		}
		if err := decodeParams(params, &p); err != nil {
			return nil, protocol.NewRPCError(protocol.CodeInvalidParams, err.Error())
		}
		root, rerr := d.findRoot(p.RootID)
		if rerr != nil {
			return nil, workspace.ToRPCError(rerr)
		}
		res, err := workspace.Write(root, p.Path, p.Content, p.Encoding, p.ExpectedSHA256)
		if err != nil {
			return nil, workspace.ToRPCError(err)
		}
		return res, nil

	case "fs.download":
		var p struct {
			RootID string `json:"root_id"`
			Path   string `json:"path"`
		}
		if err := decodeParams(params, &p); err != nil {
			return nil, protocol.NewRPCError(protocol.CodeInvalidParams, err.Error())
		}
		root, rerr := d.findRoot(p.RootID)
		if rerr != nil {
			return nil, workspace.ToRPCError(rerr)
		}
		res, err := workspace.Download(root, p.Path)
		if err != nil {
			return nil, workspace.ToRPCError(err)
		}
		return res, nil

	case "fs.mkdir":
		var p struct {
			RootID string `json:"root_id"`
			Path   string `json:"path"`
		}
		if err := decodeParams(params, &p); err != nil {
			return nil, protocol.NewRPCError(protocol.CodeInvalidParams, err.Error())
		}
		root, rerr := d.findRoot(p.RootID)
		if rerr != nil {
			return nil, workspace.ToRPCError(rerr)
		}
		if err := workspace.Mkdir(root, p.Path); err != nil {
			return nil, workspace.ToRPCError(err)
		}
		return map[string]any{"ok": true}, nil

	case "fs.delete":
		var p struct {
			RootID string `json:"root_id"`
			Path   string `json:"path"`
		}
		if err := decodeParams(params, &p); err != nil {
			return nil, protocol.NewRPCError(protocol.CodeInvalidParams, err.Error())
		}
		root, rerr := d.findRoot(p.RootID)
		if rerr != nil {
			return nil, workspace.ToRPCError(rerr)
		}
		if err := workspace.Delete(root, p.Path); err != nil {
			return nil, workspace.ToRPCError(err)
		}
		return map[string]any{"ok": true}, nil

	case "fs.rename":
		var p struct {
			RootID  string `json:"root_id"`
			OldPath string `json:"old_path"`
			NewPath string `json:"new_path"`
		}
		if err := decodeParams(params, &p); err != nil {
			return nil, protocol.NewRPCError(protocol.CodeInvalidParams, err.Error())
		}
		root, rerr := d.findRoot(p.RootID)
		if rerr != nil {
			return nil, workspace.ToRPCError(rerr)
		}
		if err := workspace.Rename(root, p.OldPath, p.NewPath); err != nil {
			return nil, workspace.ToRPCError(err)
		}
		return map[string]any{"ok": true}, nil

	case "git.status":
		var p struct {
			RootID  string `json:"root_id"`
			SubPath string `json:"sub_path"`
		}
		if err := decodeParams(params, &p); err != nil {
			return nil, protocol.NewRPCError(protocol.CodeInvalidParams, err.Error())
		}
		root, rerr := d.findRoot(p.RootID)
		if rerr != nil {
			return nil, workspace.ToRPCError(rerr)
		}
		res, err := workspace.GitRepoStatus(ctx, root, p.SubPath)
		if err != nil {
			return nil, workspace.ToRPCError(err)
		}
		return res, nil

	case "git.diff":
		var p struct {
			RootID   string `json:"root_id"`
			SubPath  string `json:"sub_path"`
			FilePath string `json:"file_path"`
			Staged   bool   `json:"staged"`
		}
		if err := decodeParams(params, &p); err != nil {
			return nil, protocol.NewRPCError(protocol.CodeInvalidParams, err.Error())
		}
		root, rerr := d.findRoot(p.RootID)
		if rerr != nil {
			return nil, workspace.ToRPCError(rerr)
		}
		diff, err := workspace.GitDiff(ctx, root, p.SubPath, p.FilePath, p.Staged)
		if err != nil {
			return nil, workspace.ToRPCError(err)
		}
		return map[string]any{"diff": diff}, nil

	case "git.log":
		var p struct {
			RootID  string `json:"root_id"`
			SubPath string `json:"sub_path"`
			Limit   int    `json:"limit"`
		}
		if err := decodeParams(params, &p); err != nil {
			return nil, protocol.NewRPCError(protocol.CodeInvalidParams, err.Error())
		}
		root, rerr := d.findRoot(p.RootID)
		if rerr != nil {
			return nil, workspace.ToRPCError(rerr)
		}
		commits, err := workspace.GitLog(ctx, root, p.SubPath, p.Limit)
		if err != nil {
			return nil, workspace.ToRPCError(err)
		}
		return map[string]any{"commits": commits}, nil

	case "git.stage":
		var p struct {
			RootID  string   `json:"root_id"`
			SubPath string   `json:"sub_path"`
			Paths   []string `json:"paths"`
		}
		if err := decodeParams(params, &p); err != nil {
			return nil, protocol.NewRPCError(protocol.CodeInvalidParams, err.Error())
		}
		root, rerr := d.findRoot(p.RootID)
		if rerr != nil {
			return nil, workspace.ToRPCError(rerr)
		}
		if err := workspace.GitStage(ctx, root, p.SubPath, p.Paths); err != nil {
			return nil, workspace.ToRPCError(err)
		}
		return map[string]any{"ok": true}, nil

	case "git.unstage":
		var p struct {
			RootID  string   `json:"root_id"`
			SubPath string   `json:"sub_path"`
			Paths   []string `json:"paths"`
		}
		if err := decodeParams(params, &p); err != nil {
			return nil, protocol.NewRPCError(protocol.CodeInvalidParams, err.Error())
		}
		root, rerr := d.findRoot(p.RootID)
		if rerr != nil {
			return nil, workspace.ToRPCError(rerr)
		}
		if err := workspace.GitUnstage(ctx, root, p.SubPath, p.Paths); err != nil {
			return nil, workspace.ToRPCError(err)
		}
		return map[string]any{"ok": true}, nil

	case "git.discard":
		var p struct {
			RootID    string `json:"root_id"`
			SubPath   string `json:"sub_path"`
			FilePath  string `json:"file_path"`
			Untracked bool   `json:"untracked"`
		}
		if err := decodeParams(params, &p); err != nil {
			return nil, protocol.NewRPCError(protocol.CodeInvalidParams, err.Error())
		}
		root, rerr := d.findRoot(p.RootID)
		if rerr != nil {
			return nil, workspace.ToRPCError(rerr)
		}
		if err := workspace.GitDiscard(ctx, root, p.SubPath, p.FilePath, p.Untracked); err != nil {
			return nil, workspace.ToRPCError(err)
		}
		return map[string]any{"ok": true}, nil

	case "git.commit":
		var p struct {
			RootID  string `json:"root_id"`
			SubPath string `json:"sub_path"`
			Message string `json:"message"`
		}
		if err := decodeParams(params, &p); err != nil {
			return nil, protocol.NewRPCError(protocol.CodeInvalidParams, err.Error())
		}
		root, rerr := d.findRoot(p.RootID)
		if rerr != nil {
			return nil, workspace.ToRPCError(rerr)
		}
		sha, err := workspace.GitCommit(ctx, root, p.SubPath, p.Message)
		if err != nil {
			return nil, workspace.ToRPCError(err)
		}
		return map[string]any{"sha": sha}, nil

	case "pty.open":
		var p struct {
			Scope  string `json:"scope"`
			RootID string `json:"root_id"`
			SubDir string `json:"sub_dir"`
			Cols   uint16 `json:"cols"`
			Rows   uint16 `json:"rows"`
		}
		if err := decodeParams(params, &p); err != nil {
			return nil, protocol.NewRPCError(protocol.CodeInvalidParams, err.Error())
		}
		cfg := d.store.Snapshot()
		cwd := ""
		if p.RootID != "" {
			root, rerr := d.findRoot(p.RootID)
			if rerr != nil {
				return nil, workspace.ToRPCError(rerr)
			}
			abs, aerr := workspace.CheckAccess(root, p.SubDir, false, false)
			if aerr != nil {
				return nil, workspace.ToRPCError(aerr)
			}
			cwd = abs
		}
		sid, resolvedScope, err := d.ptyMgr.Open(ctx, cfg.AllowPTY, clientID, p.Scope, cwd, p.Cols, p.Rows)
		if err != nil {
			if errors.Is(err, pty.ErrPTYDisabled) {
				return nil, protocol.NewRPCError(protocol.CodePTYDisabled, err.Error())
			}
			return nil, protocol.NewRPCError(protocol.CodeInternalError, err.Error())
		}
		return map[string]any{"session_id": sid, "scope": resolvedScope}, nil

	case "pty.input":
		var p struct {
			SessionID string `json:"session_id"`
			DataB64   string `json:"data_b64"`
			Data      string `json:"data"`
		}
		if err := decodeParams(params, &p); err != nil {
			return nil, protocol.NewRPCError(protocol.CodeInvalidParams, err.Error())
		}
		if err := d.ptyMgr.Input(p.SessionID, p.DataB64, p.Data); err != nil {
			return nil, protocol.NewRPCError(protocol.CodeInternalError, err.Error())
		}
		return map[string]any{"ok": true}, nil

	case "pty.resize":
		var p struct {
			SessionID string `json:"session_id"`
			Cols      uint16 `json:"cols"`
			Rows      uint16 `json:"rows"`
		}
		if err := decodeParams(params, &p); err != nil {
			return nil, protocol.NewRPCError(protocol.CodeInvalidParams, err.Error())
		}
		if err := d.ptyMgr.Resize(p.SessionID, p.Cols, p.Rows); err != nil {
			return nil, protocol.NewRPCError(protocol.CodeInternalError, err.Error())
		}
		return map[string]any{"ok": true}, nil

	case "pty.close":
		var p struct {
			SessionID string `json:"session_id"`
		}
		if err := decodeParams(params, &p); err != nil {
			return nil, protocol.NewRPCError(protocol.CodeInvalidParams, err.Error())
		}
		_ = d.ptyMgr.Close(p.SessionID)
		return map[string]any{"ok": true}, nil

	case "telemetry.snapshot":
		return d.telemetry.Snapshot(ctx), nil

	case "harness.probe":
		var p struct {
			Refresh bool `json:"refresh"`
		}
		_ = decodeParams(params, &p)
		return map[string]any{"harnesses": harness.ProbeAllCached(ctx, d.scopes, p.Refresh)}, nil
	}

	d.extraMu.RLock()
	extras := append([]ExtraHandler(nil), d.extras...)
	d.extraMu.RUnlock()
	for _, h := range extras {
		if res, rpcErr, handled := h(ctx, method, params); handled {
			return res, rpcErr
		}
	}
	return nil, protocol.NewRPCError(protocol.CodeMethodNotFound, "unknown method: "+method)
}

func (d *Daemon) findRoot(rootID string) (protocol.WorkspaceRoot, error) {
	roots := d.HostInfo().Roots
	if rootID == "" && len(roots) > 0 {
		return roots[0], nil
	}
	return workspace.FindRoot(roots, rootID)
}

func decodeParams(raw json.RawMessage, dst any) error {
	if len(raw) == 0 || string(raw) == "null" {
		return nil
	}
	return json.Unmarshal(raw, dst)
}

func toWSURL(httpURL string) string {
	if strings.HasPrefix(httpURL, "https://") {
		return "wss://" + strings.TrimPrefix(httpURL, "https://")
	}
	if strings.HasPrefix(httpURL, "http://") {
		return "ws://" + strings.TrimPrefix(httpURL, "http://")
	}
	return httpURL
}
