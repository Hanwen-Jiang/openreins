package main

import (
	"bufio"
	"bytes"
	"context"
	"crypto/rand"
	"encoding/hex"
	"encoding/json"
	"flag"
	"fmt"
	"io"
	"log"
	"net"
	"net/http"
	"os"
	"os/signal"
	"path/filepath"
	"runtime"
	"strings"
	"syscall"
	"time"

	"github.com/Hanwen-Jiang/openreins/internal/agent"
	"github.com/Hanwen-Jiang/openreins/internal/config"
	"github.com/Hanwen-Jiang/openreins/internal/entry"
	"github.com/Hanwen-Jiang/openreins/internal/harness"
	"github.com/Hanwen-Jiang/openreins/internal/hub"
	"github.com/Hanwen-Jiang/openreins/internal/protocol"
	"github.com/Hanwen-Jiang/openreins/internal/scope"
	"github.com/Hanwen-Jiang/openreins/internal/telemetry"
)

type stringList []string

func (s *stringList) String() string { return strings.Join(*s, ",") }
func (s *stringList) Set(v string) error {
	*s = append(*s, v)
	return nil
}

func main() {
	if len(os.Args) < 2 {
		printUsage()
		os.Exit(1)
	}
	sub := os.Args[1]
	args := os.Args[2:]
	var err error
	switch sub {
	case "up":
		err = runUp(args)
	case "hub":
		err = runHub(args)
	case "status":
		err = runStatus(args)
	case "roots":
		err = runRoots(args)
	case "mcp-perm-bridge":
		err = runMCPPermBridge(args)
	case "version", "-v", "--version":
		fmt.Printf("reins %s (%s/%s)\n", agent.Version, runtime.GOOS, runtime.GOARCH)
		return
	case "-h", "--help", "help":
		printUsage()
		return
	default:
		printUsage()
		os.Exit(2)
	}
	if err != nil {
		log.Fatalf("reins %s: %v", sub, err)
	}
}

func printUsage() {
	fmt.Println(`OpenReins (reins) — Universal Online Remote Control Plane & Multi-Scope Host Bridge

Usage:
  reins up --hub https://reins.nsnzd.com [--name <device>] [--root <path:rw|ro>]...
  reins up --local :7890 [--root <path:rw|ro>]...
  reins hub --listen :7890 [--state <path>] [--access-key <key>]
  reins status [--json]
  reins roots <list|add|remove> ...
  reins version`)
}

func runUp(args []string) error {
	fs := flag.NewFlagSet("up", flag.ExitOnError)
	hubURL := fs.String("hub", "", "Remote hub URL (e.g. https://reins.nsnzd.com)")
	localListen := fs.String("local", "", "Start built-in local hub + host agent (e.g. :7890)")
	cfgPath := fs.String("config", "", "Path to host.json (default ~/.config/openreins/host.json)")
	hostName := fs.String("name", "", "Display name for this host")
	allowPTY := fs.Bool("allow-pty", true, "Allow remote Web PTY terminals")
	replaceExisting := fs.Bool("replace", true, "Replace any existing reins up daemon holding the instance lock")
	var rootFlags stringList
	fs.Var(&rootFlags, "root", "Authorized workspace root <path:rw|ro> (repeatable)")
	if err := fs.Parse(args); err != nil {
		return err
	}

	ctx, stop := signal.NotifyContext(context.Background(), os.Interrupt, syscall.SIGTERM)
	defer stop()

	store, err := config.OpenStore(*cfgPath)
	if err != nil {
		return err
	}

	if *localListen == "" {
		lockPath := filepath.Join(filepath.Dir(store.Path()), "reins-up.lock")
		releaseLock, lerr := acquireUpLock(lockPath, *replaceExisting)
		if lerr != nil {
			return lerr
		}
		defer releaseLock()
	}

	daemon := agent.NewDaemon(ctx, store)
	harnessMgr := harness.NewManager(daemon)
	defer harnessMgr.Close()
	daemon.RegisterExtra(harnessMgr.HandleRPC)

	feishuSessPath := filepath.Join(filepath.Dir(store.Path()), "feishu_sessions.json")
	entryCtrl := entry.NewHostEntryController(harnessMgr, feishuSessPath)
	defer entryCtrl.Close()
	daemon.RegisterExtra(entryCtrl.HandleRPC)

	// Apply CLI --root / --name / --allow-pty flags into store if provided
	if len(rootFlags) > 0 || *hostName != "" {
		_, err = store.Update(func(c *config.HostConfig) error {
			c.AllowPTY = *allowPTY
			if *hostName != "" {
				c.HostName = *hostName
			}
			for _, spec := range rootFlags {
				r, perr := config.ParseRootFlag(spec)
				if perr != nil {
					return perr
				}
				r = daemon.Scopes().EnrichRoot(r)
				if !r.Exists {
					return fmt.Errorf("root directory does not exist: %s", r.Path)
				}
				merged := false
				for i, cur := range c.Roots {
					if cur.Path == r.Path {
						r.ID = cur.ID
						c.Roots[i] = r
						merged = true
						break
					}
				}
				if !merged {
					c.Roots = append(c.Roots, r)
				}
			}
			return nil
		})
		if err != nil {
			return err
		}
	}

	if *localListen != "" {
		return runLocalUp(ctx, daemon, store, *localListen)
	}

	targetHub := strings.TrimSpace(*hubURL)
	if targetHub == "" {
		targetHub = store.Snapshot().HubURL
	}
	if targetHub == "" {
		targetHub = "https://reins.nsnzd.com"
	}

	cfg, err := daemon.EnsurePaired(ctx, targetHub)
	if err != nil {
		return err
	}
	log.Printf("host %q (%s) connecting to %s (scopes: %d, roots: %d)",
		cfg.HostName, cfg.HostID, targetHub, len(daemon.Scopes().Scopes), len(cfg.Roots))
	return daemon.RunConnectLoop(ctx, targetHub)
}

func runLocalUp(ctx context.Context, daemon *agent.Daemon, cfgStore *config.Store, listenAddr string) error {
	hubStore, err := hub.NewStore("")
	if err != nil {
		return err
	}
	auth := hub.NewAuth(true, os.Getenv("REINS_ACCESS_KEY"), "")
	srv := hub.NewServer(hubStore, auth, "local", agent.Version)

	hostname, _ := os.Hostname()
	secret := randomHex(24)
	hostID := "local_" + randomHex(6)
	name := cfgStore.Snapshot().HostName
	if name == "" {
		name = hostname
	}
	_, _ = cfgStore.Update(func(c *config.HostConfig) error {
		c.HostID = hostID
		c.HostName = name
		c.HostSecret = secret
		c.HubURL = "http://127.0.0.1" + normalizeListenPort(listenAddr)
		return nil
	})
	hubStore.UpsertLocalHost(hostID, "local-owner", name, hostname, runtime.GOOS, runtime.GOARCH, secret, daemon.Scopes().Scopes)

	ln, err := net.Listen("tcp", listenAddr)
	if err != nil {
		return err
	}
	httpSrv := &http.Server{Handler: srv}
	go func() {
		<-ctx.Done()
		sctx, cancel := context.WithTimeout(context.Background(), 3*time.Second)
		defer cancel()
		_ = httpSrv.Shutdown(sctx)
	}()
	go func() {
		if err := httpSrv.Serve(ln); err != nil && err != http.ErrServerClosed {
			log.Printf("local hub error: %v", err)
		}
	}()

	localURL := fmt.Sprintf("http://%s", ln.Addr().String())
	if strings.HasPrefix(listenAddr, ":") {
		localURL = "http://127.0.0.1" + listenAddr
	}
	log.Printf("OpenReins local mode listening on %s", localURL)
	return daemon.RunConnectLoop(ctx, localURL)
}

func runHub(args []string) error {
	fs := flag.NewFlagSet("hub", flag.ExitOnError)
	listen := fs.String("listen", ":7890", "HTTP/WS listen address")
	statePath := fs.String("state", "", "Path to hub-state.json")
	accessKey := fs.String("access-key", os.Getenv("REINS_ACCESS_KEY"), "Access key for web login (optional on localhost)")
	jwtSecret := fs.String("jwt-secret", os.Getenv("REINS_JWT_SECRET"), "JWT signing secret")
	if err := fs.Parse(args); err != nil {
		return err
	}

	if *statePath == "" {
		cfgDir, _ := os.UserConfigDir()
		if cfgDir != "" {
			*statePath = filepath.Join(cfgDir, "openreins", "hub-state.json")
		}
	}
	store, err := hub.NewStore(*statePath)
	if err != nil {
		return err
	}
	auth := hub.NewAuth(*accessKey == "", *accessKey, *jwtSecret)
	srv := hub.NewServer(store, auth, "selfhost", agent.Version)

	ctx, stop := signal.NotifyContext(context.Background(), os.Interrupt, syscall.SIGTERM)
	defer stop()
	httpSrv := &http.Server{Addr: *listen, Handler: srv}
	go func() {
		<-ctx.Done()
		sctx, cancel := context.WithTimeout(context.Background(), 3*time.Second)
		defer cancel()
		_ = httpSrv.Shutdown(sctx)
	}()
	log.Printf("OpenReins self-hosted hub listening on %s", *listen)
	err = httpSrv.ListenAndServe()
	if err == http.ErrServerClosed {
		return nil
	}
	return err
}

func runStatus(args []string) error {
	fs := flag.NewFlagSet("status", flag.ExitOnError)
	asJSON := fs.Bool("json", false, "Output JSON")
	cfgPath := fs.String("config", "", "Path to host.json")
	if err := fs.Parse(args); err != nil {
		return err
	}
	ctx, cancel := context.WithTimeout(context.Background(), 8*time.Second)
	defer cancel()

	store, err := config.OpenStore(*cfgPath)
	if err != nil {
		return err
	}
	sc := scope.Detect(ctx)
	col := telemetry.NewCollector()
	time.Sleep(100 * time.Millisecond)
	snap := col.Snapshot(ctx)
	probes := harness.ProbeAll(ctx, sc)
	cfg := store.Snapshot()

	payload := map[string]any{
		"version":   agent.Version,
		"host_id":   cfg.HostID,
		"host_name": cfg.HostName,
		"hub_url":   cfg.HubURL,
		"paired":    cfg.HostSecret != "",
		"allow_pty": cfg.AllowPTY,
		"scopes":    sc.Scopes,
		"roots":     cfg.Roots,
		"telemetry": snap,
		"harnesses": probes,
	}
	if *asJSON {
		enc := json.NewEncoder(os.Stdout)
		enc.SetIndent("", "  ")
		return enc.Encode(payload)
	}
	fmt.Printf("OpenReins %s | Paired: %v | Hub: %s\n", agent.Version, cfg.HostSecret != "", cfg.HubURL)
	fmt.Printf("Scopes (%d):\n", len(sc.Scopes))
	for _, s := range sc.Scopes {
		fmt.Printf("  - [%s] %s (shell=%s, home=%s)\n", s.Name, s.DisplayName, s.Shell, s.HomeDir)
	}
	fmt.Printf("Telemetry: CPU %.1f%% | RAM %d/%d MiB | GPUs %d\n", snap.CPUPct, snap.MemUsedMB, snap.MemTotalMB, len(snap.GPUs))
	for _, g := range snap.GPUs {
		fmt.Printf("  - GPU: %s (%d/%d MiB, %d%%, %d°C)\n", g.Name, g.VRAMUsedMB, g.VRAMTotalMB, g.UtilPct, g.TempC)
	}
	fmt.Println("Harnesses:")
	for _, h := range probes {
		fmt.Printf("  - %-18s tier=%d installed=%v running=%v\n", h.Name, h.Tier, h.Installed, h.Running)
	}
	return nil
}

func runRoots(args []string) error {
	if len(args) == 0 {
		return fmt.Errorf("usage: reins roots <list|add|remove>")
	}
	store, err := config.OpenStore("")
	if err != nil {
		return err
	}
	sc := scope.Detect(context.Background())
	switch args[0] {
	case "list":
		for _, r := range store.Snapshot().Roots {
			er := sc.EnrichRoot(r)
			fmt.Printf("%s\t[%s]\t%s\t%s\t(%s)\n", er.ID, er.Mode, er.Scope, er.Path, er.AltPath)
		}
		return nil
	case "add":
		fs := flag.NewFlagSet("roots add", flag.ExitOnError)
		mode := fs.String("mode", "ro", "rw or ro")
		name := fs.String("name", "", "Display name")
		if err := fs.Parse(args[1:]); err != nil {
			return err
		}
		if fs.NArg() < 1 {
			return fmt.Errorf("usage: reins roots add [--mode rw|ro] <path>")
		}
		m := protocol.RootModeRO
		if *mode == "rw" {
			m = protocol.RootModeRW
		}
		norm := scope.NormalizeForHostFS(fs.Arg(0), sc.HostOS)
		st, serr := os.Stat(norm)
		if serr != nil || !st.IsDir() {
			return fmt.Errorf("directory does not exist: %s", norm)
		}
		root := sc.EnrichRoot(protocol.WorkspaceRoot{
			ID:   "root_" + config.RandomHex(4),
			Name: *name,
			Path: norm,
			Mode: m,
		})
		_, err := store.Update(func(c *config.HostConfig) error {
			c.Roots = append(c.Roots, root)
			return nil
		})
		if err != nil {
			return err
		}
		fmt.Printf("added root %s (%s, %s)\n", root.ID, root.Path, root.Mode)
		return nil
	case "remove":
		if len(args) < 2 {
			return fmt.Errorf("usage: reins roots remove <root_id>")
		}
		target := args[1]
		_, err := store.Update(func(c *config.HostConfig) error {
			kept := make([]protocol.WorkspaceRoot, 0, len(c.Roots))
			for _, r := range c.Roots {
				if r.ID != target {
					kept = append(kept, r)
				}
			}
			c.Roots = kept
			return nil
		})
		return err
	default:
		return fmt.Errorf("unknown roots command: %s", args[0])
	}
}

func normalizeListenPort(addr string) string {
	if strings.HasPrefix(addr, ":") {
		return addr
	}
	if _, p, err := net.SplitHostPort(addr); err == nil {
		return ":" + p
	}
	return ":7890"
}

func randomHex(n int) string {
	b := make([]byte, n)
	_, _ = rand.Read(b)
	return hex.EncodeToString(b)
}

// runMCPPermBridge runs an MCP stdio server used by Claude Code (--permission-prompt-tool)
// to relay HITL tool permission prompts synchronously to the OpenReins ApprovalBroker.
func runMCPPermBridge(args []string) error {
	fs := flag.NewFlagSet("mcp-perm-bridge", flag.ExitOnError)
	brokerURL := fs.String("broker-url", "", "ApprovalBroker loopback HTTP URL")
	runID := fs.String("run-id", "", "Run ID")
	if err := fs.Parse(args); err != nil {
		return err
	}
	sc := bufio.NewScanner(os.Stdin)
	sc.Buffer(make([]byte, 64*1024), 4*1024*1024)
	for sc.Scan() {
		line := strings.TrimSpace(sc.Text())
		if line == "" {
			continue
		}
		var req struct {
			JSONRPC string          `json:"jsonrpc"`
			ID      json.RawMessage `json:"id"`
			Method  string          `json:"method"`
			Params  json.RawMessage `json:"params"`
		}
		if json.Unmarshal([]byte(line), &req) != nil {
			continue
		}
		if len(req.ID) == 0 || string(req.ID) == "null" {
			continue // notification
		}
		var result any
		switch req.Method {
		case "initialize":
			result = map[string]any{
				"protocolVersion": "2024-11-05",
				"capabilities":    map[string]any{"tools": map[string]any{}},
				"serverInfo":      map[string]string{"name": "reins_perm", "version": agent.Version},
			}
		case "tools/list":
			result = map[string]any{
				"tools": []map[string]any{{
					"name":        "approve",
					"description": "Ask remote OpenReins user to approve or deny a tool invocation",
					"inputSchema": map[string]any{
						"type": "object",
						"properties": map[string]any{
							"tool_name": map[string]string{"type": "string"},
							"input":     map[string]string{"type": "object"},
						},
					},
				}},
			}
		case "tools/call":
			var callP struct {
				Name      string         `json:"name"`
				Arguments map[string]any `json:"arguments"`
			}
			_ = json.Unmarshal(req.Params, &callP)
			tName, _ := callP.Arguments["tool_name"].(string)
			tInputBytes, _ := json.Marshal(callP.Arguments["input"])

			approved := false
			note := "Denied by OpenReins"
			var answers map[string]string
			if *brokerURL != "" {
				payload, _ := json.Marshal(map[string]string{
					"run_id":    *runID,
					"tool_name": tName,
					"tool_args": string(tInputBytes),
				})
				resp, err := (&http.Client{Timeout: 32 * time.Minute}).Post(*brokerURL+"/approve", "application/json", bytes.NewReader(payload))
				if err == nil {
					body, _ := io.ReadAll(io.LimitReader(resp.Body, 1<<20))
					_ = resp.Body.Close()
					var out struct {
						Approved bool              `json:"approved"`
						Note     string            `json:"note"`
						Answers  map[string]string `json:"answers"`
					}
					if json.Unmarshal(body, &out) == nil {
						approved = out.Approved
						answers = out.Answers
						if out.Note != "" {
							note = out.Note
						}
					}
				}
			}
			decision := map[string]any{"behavior": "deny", "message": note}
			if approved {
				updatedInput := callP.Arguments["input"]
				if strings.EqualFold(tName, "AskUserQuestion") || strings.HasSuffix(tName, "AskUserQuestion") || len(answers) > 0 {
					updatedInput = harness.BuildClaudeUpdatedQuestionInput(callP.Arguments["input"], answers, note)
				}
				decision = map[string]any{"behavior": "allow", "updatedInput": updatedInput}
			}
			decJSON, _ := json.Marshal(decision)
			result = map[string]any{
				"content": []map[string]string{{"type": "text", "text": string(decJSON)}},
			}
		default:
			result = map[string]any{}
		}
		respBytes, _ := json.Marshal(map[string]any{
			"jsonrpc": "2.0",
			"id":      req.ID,
			"result":  result,
		})
		fmt.Println(string(respBytes))
	}
	return nil
}
