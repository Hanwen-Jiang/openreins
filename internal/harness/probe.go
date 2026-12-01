package harness

import (
	"context"
	"encoding/json"
	"os"
	"os/exec"
	"path/filepath"
	"strings"
	"time"

	"github.com/Hanwen-Jiang/openreins/internal/protocol"
	"github.com/Hanwen-Jiang/openreins/internal/scope"
)

// ProbeAll discovers installed Tier-1 and Tier-2 AI coding harnesses across all host scopes.
func ProbeAll(ctx context.Context, scopes *scope.Manager) []protocol.HarnessProbe {
	return []protocol.HarnessProbe{
		probeAntigravity(scopes),
		probeClaudeCode(ctx, scopes),
		probeCodex(ctx, scopes),
		probeDSH(scopes),
		probeOpenCode(ctx, scopes),
		probeCodeBuddy(ctx, scopes),
		probeTrae(scopes),
		probeQoder(scopes),
	}
}

func probeAntigravity(scopes *scope.Manager) protocol.HarnessProbe {
	p := protocol.HarnessProbe{
		ID:           "antigravity",
		Name:         "Antigravity",
		Tier:         1,
		Capabilities: []string{"stream", "continue", "cancel", "transcript"},
	}
	home := scopes.WSLHome
	if home == "" {
		home, _ = os.UserHomeDir()
	}
	daemonDir := filepath.Join(home, ".gemini", "antigravity", "daemon")
	hubs, _ := filepath.Glob(filepath.Join(daemonDir, "hub_*.json"))
	lsFiles, _ := filepath.Glob(filepath.Join(daemonDir, "ls_*.json"))
	allDaemon := append(hubs, lsFiles...)
	lsVersion := ""
	running := false
	for _, f := range allDaemon {
		raw, err := os.ReadFile(f)
		if err != nil {
			continue
		}
		var meta struct {
			PID       int    `json:"pid"`
			LSVersion string `json:"lsVersion"`
		}
		if json.Unmarshal(raw, &meta) == nil {
			if meta.LSVersion != "" && lsVersion == "" {
				lsVersion = meta.LSVersion
			}
			if meta.PID > 0 && isProcessAlive(meta.PID) {
				running = true
			}
		}
	}

	agentapi := findFirstExisting(
		filepath.Join(home, ".gemini", "antigravity", "bin", "agentapi"),
		filepath.Join(home, ".local", "bin", "agentapi"),
	)
	brainDir := filepath.Join(home, ".gemini", "antigravity", "brain")
	convs := countDirs(brainDir)
	installed := agentapi != "" || len(allDaemon) > 0 || convs > 0
	p.Installed = installed
	p.Running = running
	p.Scopes = []protocol.HarnessScopeStatus{{
		Scope:        scopes.DefaultScope(),
		Installed:    installed,
		Running:      running,
		BinaryPath:   agentapi,
		Version:      lsVersion,
		SessionCount: convs,
	}}
	return p
}

func probeClaudeCode(ctx context.Context, scopes *scope.Manager) protocol.HarnessProbe {
	p := protocol.HarnessProbe{
		ID:           "claude-code",
		Name:         "Claude Code",
		Tier:         1,
		Capabilities: []string{"stream", "resume", "hitl_approval", "model_switch", "cancel"},
	}

	// WSL / local POSIX scope
	if scopes.HostOS != "windows" {
		bin := findExec(scopes.WSLHome, "claude")
		sessDir := filepath.Join(scopes.WSLHome, ".claude", "projects")
		cnt := countMatchingFiles(sessDir, ".jsonl")
		ver := ""
		if bin != "" {
			ver = quickVersion(ctx, scopes, scopes.DefaultScope(), bin, "--version")
		}
		installed := bin != "" || cnt > 0
		if installed {
			p.Installed = true
		}
		p.Scopes = append(p.Scopes, protocol.HarnessScopeStatus{
			Scope:        scopes.DefaultScope(),
			Installed:    installed,
			BinaryPath:   bin,
			Version:      ver,
			SessionCount: cnt,
		})
	}

	// Windows scope (either bridged from WSL or native Windows)
	if scopes.HasScope("windows") && scopes.WinUserWSLPath != "" {
		winBase := scopes.WinUserWSLPath
		if scopes.HostOS == "windows" {
			winBase = scopes.WinUserProfile
		}
		winBin := findClaudeWinExe(winBase)
		winSessDir := filepath.Join(winBase, ".claude", "projects")
		winCnt := countMatchingFiles(winSessDir, ".jsonl")
		winDisplayBin := winBin
		if scopes.HostOS == "linux" && winBin != "" {
			if wp, ok := scope.ToWindowsPath(winBin, scopes.Distro); ok {
				winDisplayBin = wp
			}
		}
		installed := winBin != "" || winCnt > 0
		if installed {
			p.Installed = true
		}
		p.Scopes = append(p.Scopes, protocol.HarnessScopeStatus{
			Scope:        "windows",
			Installed:    installed,
			BinaryPath:   winDisplayBin,
			Version:      extractVersionFromPath(winDisplayBin),
			SessionCount: winCnt,
		})
	}
	return p
}

func probeCodex(ctx context.Context, scopes *scope.Manager) protocol.HarnessProbe {
	p := protocol.HarnessProbe{
		ID:           "codex",
		Name:         "OpenAI Codex",
		Tier:         1,
		Capabilities: []string{"stream", "app_server", "hitl_approval", "resume", "cancel"},
	}

	if scopes.HostOS != "windows" {
		bin := findExec(scopes.WSLHome, "codex")
		cnt := countMatchingFiles(filepath.Join(scopes.WSLHome, ".codex", "sessions"), ".jsonl")
		ver := ""
		if bin != "" {
			ver = quickVersion(ctx, scopes, scopes.DefaultScope(), bin, "--version")
		}
		installed := bin != "" || cnt > 0
		if installed {
			p.Installed = true
		}
		p.Scopes = append(p.Scopes, protocol.HarnessScopeStatus{
			Scope:        scopes.DefaultScope(),
			Installed:    installed,
			BinaryPath:   bin,
			Version:      ver,
			SessionCount: cnt,
		})
	}

	if scopes.HasScope("windows") {
		winBase := scopes.WinUserWSLPath
		if scopes.HostOS == "windows" {
			winBase = scopes.WinUserProfile
		}
		winBin := whereWindows(ctx, "codex.cmd")
		if winBin == "" {
			winBin = whereWindows(ctx, "codex")
		}
		winCnt := countMatchingFiles(filepath.Join(winBase, ".codex", "sessions"), ".jsonl")
		installed := winBin != "" || winCnt > 0
		if installed {
			p.Installed = true
		}
		p.Scopes = append(p.Scopes, protocol.HarnessScopeStatus{
			Scope:        "windows",
			Installed:    installed,
			BinaryPath:   winBin,
			SessionCount: winCnt,
		})
	}
	return p
}

func probeDSH(scopes *scope.Manager) protocol.HarnessProbe {
	p := protocol.HarnessProbe{
		ID:           "dsh",
		Name:         "DeepSeek Harness",
		Tier:         1,
		Capabilities: []string{"stream", "resume", "zstd_sessions", "cancel"},
	}
	if !scopes.HasScope("windows") {
		return p
	}
	winBase := scopes.WinUserWSLPath
	if scopes.HostOS == "windows" {
		winBase = scopes.WinUserProfile
	}
	candidates := []string{
		scopes.WinPathToHostFS(`D:\Users\Lou\AppData\Local\Programs\DeepSeek Harness\resources\runtime\cli\bin\dsh.cmd`),
		scopes.WinPathToHostFS(`D:\Users\Lou\AppData\Local\Programs\DeepSeek Harness\resources\app.asar.unpacked\bin\dsh.cmd`),
		filepath.Join(winBase, "AppData", "Local", "Programs", "DeepSeek Harness", "resources", "runtime", "cli", "bin", "dsh.cmd"),
		filepath.Join(winBase, "AppData", "Local", "Programs", "DeepSeek Harness", "resources", "app.asar.unpacked", "bin", "dsh.cmd"),
	}
	binHost := findFirstExisting(candidates...)
	displayBin := binHost
	if scopes.HostOS == "linux" && binHost != "" {
		if wp, ok := scope.ToWindowsPath(binHost, scopes.Distro); ok {
			displayBin = wp
		}
	}
	ver := ""
	runtimeJSON := filepath.Join(winBase, ".dsh", "dsh-runtimes", "dsh-primary-runtime", "runtime.json")
	if raw, err := os.ReadFile(runtimeJSON); err == nil {
		var rt struct {
			DesktopVersion string `json:"desktopVersion"`
		}
		if json.Unmarshal(raw, &rt) == nil {
			ver = rt.DesktopVersion
		}
	}
	sessCnt := countMatchingFiles(filepath.Join(winBase, ".dsh", "sessions"), "session.v4.jsonl.zstd")
	if sessCnt == 0 {
		sessCnt = countDirsPrefix(filepath.Join(winBase, ".dsh", "sessions"), "session-")
	}
	installed := displayBin != "" || sessCnt > 0
	p.Installed = installed
	p.Scopes = append(p.Scopes, protocol.HarnessScopeStatus{
		Scope:        "windows",
		Installed:    installed,
		BinaryPath:   displayBin,
		Version:      ver,
		SessionCount: sessCnt,
	})
	return p
}

func probeOpenCode(ctx context.Context, scopes *scope.Manager) protocol.HarnessProbe {
	p := protocol.HarnessProbe{
		ID:           "opencode",
		Name:         "OpenCode",
		Tier:         2,
		Capabilities: []string{"run", "acp", "serve"},
	}
	if scopes.HostOS != "windows" {
		bin := findExec(scopes.WSLHome, "opencode")
		ver := ""
		if bin != "" {
			ver = quickVersion(ctx, scopes, scopes.DefaultScope(), bin, "--version")
		}
		dataDir := filepath.Join(scopes.WSLHome, ".local", "share", "opencode")
		cnt := countMatchingFiles(dataDir, ".json")
		installed := bin != "" || dirExists(filepath.Join(scopes.WSLHome, ".config", "opencode"))
		if installed {
			p.Installed = true
		}
		p.Scopes = append(p.Scopes, protocol.HarnessScopeStatus{
			Scope:        scopes.DefaultScope(),
			Installed:    installed,
			BinaryPath:   bin,
			Version:      ver,
			SessionCount: cnt,
		})
	}
	if scopes.HasScope("windows") {
		winBin := whereWindows(ctx, "opencode.cmd")
		installed := winBin != ""
		if installed {
			p.Installed = true
		}
		p.Scopes = append(p.Scopes, protocol.HarnessScopeStatus{
			Scope:      "windows",
			Installed:  installed,
			BinaryPath: winBin,
		})
	}
	return p
}

func probeCodeBuddy(ctx context.Context, scopes *scope.Manager) protocol.HarnessProbe {
	p := protocol.HarnessProbe{
		ID:           "codebuddy",
		Name:         "WorkBuddy (CodeBuddy)",
		Tier:         2,
		Capabilities: []string{"stream", "run"},
	}
	if scopes.HostOS != "windows" {
		bin := findExec(scopes.WSLHome, "codebuddy")
		ver := ""
		if bin != "" {
			ver = quickVersion(ctx, scopes, scopes.DefaultScope(), bin, "--version")
		}
		installed := bin != "" || dirExists(filepath.Join(scopes.WSLHome, ".codebuddy"))
		if installed {
			p.Installed = true
		}
		p.Scopes = append(p.Scopes, protocol.HarnessScopeStatus{
			Scope:      scopes.DefaultScope(),
			Installed:  installed,
			BinaryPath: bin,
			Version:    ver,
		})
	}
	if scopes.HasScope("windows") {
		winBase := scopes.WinUserWSLPath
		if scopes.HostOS == "windows" {
			winBase = scopes.WinUserProfile
		}
		winBin := whereWindows(ctx, "codebuddy.cmd")
		winCnt := countMatchingFiles(filepath.Join(winBase, ".codebuddy"), ".jsonl")
		installed := winBin != "" || dirExists(filepath.Join(winBase, ".codebuddy"))
		if installed {
			p.Installed = true
		}
		p.Scopes = append(p.Scopes, protocol.HarnessScopeStatus{
			Scope:        "windows",
			Installed:    installed,
			BinaryPath:   winBin,
			SessionCount: winCnt,
		})
	}
	return p
}

func probeTrae(scopes *scope.Manager) protocol.HarnessProbe {
	p := protocol.HarnessProbe{
		ID:           "trae",
		Name:         "Trae",
		Tier:         2,
		Capabilities: []string{"sessions", "cli"},
	}
	if scopes.HasScope("windows") {
		winBase := scopes.WinUserWSLPath
		if scopes.HostOS == "windows" {
			winBase = scopes.WinUserProfile
		}
		tdir := filepath.Join(winBase, ".trae-cn")
		installed := dirExists(tdir)
		p.Installed = installed
		p.Scopes = append(p.Scopes, protocol.HarnessScopeStatus{
			Scope:        "windows",
			Installed:    installed,
			BinaryPath:   tdir,
			SessionCount: countDirs(filepath.Join(tdir, "projects")),
		})
	}
	return p
}

func probeQoder(scopes *scope.Manager) protocol.HarnessProbe {
	p := protocol.HarnessProbe{
		ID:           "qoder",
		Name:         "Qoder",
		Tier:         2,
		Capabilities: []string{"sessions", "cli"},
	}
	home := scopes.WSLHome
	if home == "" {
		home, _ = os.UserHomeDir()
	}
	bin := findExec(home, "qoder")
	qdir := filepath.Join(home, ".qoder")
	installed := bin != "" || dirExists(qdir)
	if installed {
		p.Installed = true
	}
	p.Scopes = append(p.Scopes, protocol.HarnessScopeStatus{
		Scope:      scopes.DefaultScope(),
		Installed:  installed,
		BinaryPath: bin,
	})
	return p
}

func findExec(home, name string) string {
	if p, err := exec.LookPath(name); err == nil {
		return p
	}
	extraDirs := []string{
		filepath.Join(home, ".local", "bin"),
		filepath.Join(home, ".local", "npm-global", "bin"),
		"/mnt/d/cli/npm-global",
		"/usr/local/bin",
	}
	for _, d := range extraDirs {
		cand := filepath.Join(d, name)
		if st, err := os.Stat(cand); err == nil && !st.IsDir() {
			return cand
		}
	}
	return ""
}

func findClaudeWinExe(winUserHostDir string) string {
	patterns := []string{
		filepath.Join(winUserHostDir, "AppData", "Local", "Claude-3p", "claude-code", "*", "claude.exe"),
		filepath.Join(winUserHostDir, ".local", "bin", "claude.exe"),
	}
	for _, pat := range patterns {
		matches, _ := filepath.Glob(pat)
		if len(matches) > 0 {
			return matches[len(matches)-1]
		}
	}
	return ""
}

func whereWindows(ctx context.Context, name string) string {
	if _, err := exec.LookPath("cmd.exe"); err != nil {
		return ""
	}
	tctx, cancel := context.WithTimeout(ctx, 2500*time.Millisecond)
	defer cancel()
	cmd := exec.CommandContext(tctx, "cmd.exe", "/c", "where", name)
	cmd.Stdin = strings.NewReader("")
	out, err := cmd.Output()
	if err != nil {
		return ""
	}
	lines := strings.Split(strings.TrimSpace(string(out)), "\n")
	if len(lines) > 0 {
		return strings.TrimSpace(lines[0])
	}
	return ""
}

func quickVersion(ctx context.Context, scopes *scope.Manager, scopeName, bin, flag string) string {
	tctx, cancel := context.WithTimeout(ctx, 2500*time.Millisecond)
	defer cancel()
	cmd := scopes.ExecInScope(tctx, scopeName, "", bin, flag)
	out, err := cmd.Output()
	if err != nil {
		return ""
	}
	line := strings.Split(strings.TrimSpace(string(out)), "\n")[0]
	return strings.TrimSpace(line)
}

func extractVersionFromPath(p string) string {
	parts := strings.Split(strings.ReplaceAll(p, "\\", "/"), "/")
	for _, seg := range parts {
		if len(seg) > 0 && seg[0] >= '0' && seg[0] <= '9' && strings.Contains(seg, ".") {
			return seg
		}
	}
	return ""
}

func findFirstExisting(paths ...string) string {
	for _, p := range paths {
		if p == "" {
			continue
		}
		if st, err := os.Stat(p); err == nil && !st.IsDir() {
			return p
		}
	}
	return ""
}

func dirExists(p string) bool {
	st, err := os.Stat(p)
	return err == nil && st.IsDir()
}

func countDirs(dir string) int {
	entries, err := os.ReadDir(dir)
	if err != nil {
		return 0
	}
	cnt := 0
	for _, e := range entries {
		if e.IsDir() {
			cnt++
		}
	}
	return cnt
}

func countDirsPrefix(root, prefix string) int {
	cnt := 0
	_ = filepath.WalkDir(root, func(path string, d os.DirEntry, err error) error {
		if err != nil {
			return nil
		}
		if d.IsDir() && strings.HasPrefix(d.Name(), prefix) {
			cnt++
			return filepath.SkipDir
		}
		return nil
	})
	return cnt
}

func countMatchingFiles(root, suffix string) int {
	cnt := 0
	_ = filepath.WalkDir(root, func(path string, d os.DirEntry, err error) error {
		if err != nil {
			return nil
		}
		if !d.IsDir() && strings.HasSuffix(strings.ToLower(d.Name()), strings.ToLower(suffix)) {
			cnt++
		}
		return nil
	})
	return cnt
}
