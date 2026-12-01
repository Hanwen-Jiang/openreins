package scope

import (
	"context"
	"os"
	"os/exec"
	"path/filepath"
	"runtime"
	"strings"
	"time"

	"github.com/Hanwen-Jiang/openreins/internal/protocol"
)

// Manager discovers and executes commands across local and bridged execution scopes.
type Manager struct {
	HostOS          string
	Distro          string
	WSLHome         string
	WinUserProfile  string // e.g. C:\Users\Lou
	WinUserWSLPath  string // e.g. /mnt/c/Users/Lou
	WinLocalAppData string // e.g. C:\Users\Lou\AppData\Local
	Scopes          []protocol.ScopeInfo
}

// Detect probes the local machine and builds a multi-scope Manager.
func Detect(ctx context.Context) *Manager {
	m := &Manager{
		HostOS: runtime.GOOS,
		Distro: os.Getenv("WSL_DISTRO_NAME"),
	}
	home, _ := os.UserHomeDir()
	m.WSLHome = home

	switch runtime.GOOS {
	case "linux":
		if isWSL() {
			if m.Distro == "" {
				m.Distro = "Ubuntu"
			}
			shell := os.Getenv("SHELL")
			if shell == "" {
				shell = "/bin/bash"
			}
			m.Scopes = append(m.Scopes, protocol.ScopeInfo{
				Name:        "wsl",
				OS:          "linux",
				Shell:       shell,
				HomeDir:     home,
				Distro:      m.Distro,
				Available:   true,
				DisplayName: "WSL (" + m.Distro + ")",
			})
			m.probeWindowsFromWSL(ctx)
		} else {
			shell := os.Getenv("SHELL")
			if shell == "" {
				shell = "/bin/bash"
			}
			m.Scopes = append(m.Scopes, protocol.ScopeInfo{
				Name:        "linux",
				OS:          "linux",
				Shell:       shell,
				HomeDir:     home,
				Available:   true,
				DisplayName: "Linux",
			})
		}
	case "darwin":
		shell := os.Getenv("SHELL")
		if shell == "" {
			shell = "/bin/zsh"
		}
		m.Scopes = append(m.Scopes, protocol.ScopeInfo{
			Name:        "darwin",
			OS:          "darwin",
			Shell:       shell,
			HomeDir:     home,
			Available:   true,
			DisplayName: "macOS",
		})
	case "windows":
		m.WinUserProfile = home
		m.WinLocalAppData = os.Getenv("LOCALAPPDATA")
		m.Scopes = append(m.Scopes, protocol.ScopeInfo{
			Name:        "windows",
			OS:          "windows",
			Shell:       "powershell.exe",
			HomeDir:     home,
			Available:   true,
			DisplayName: "Windows",
		})
		m.probeWSLFromWindows(ctx)
	}
	return m
}

func isWSL() bool {
	if os.Getenv("WSL_DISTRO_NAME") != "" || os.Getenv("WSL_INTEROP") != "" {
		return true
	}
	data, err := os.ReadFile("/proc/version")
	if err == nil && strings.Contains(strings.ToLower(string(data)), "microsoft") {
		return true
	}
	return false
}

func (m *Manager) probeWindowsFromWSL(ctx context.Context) {
	if _, err := exec.LookPath("cmd.exe"); err != nil {
		return
	}
	tctx, cancel := context.WithTimeout(ctx, 4*time.Second)
	defer cancel()
	cmd := exec.CommandContext(tctx, "cmd.exe", "/c", "echo %USERPROFILE%^|%LOCALAPPDATA%")
	// CRITICAL: prevent cmd.exe from inheriting/blocking on stdin inside WSL.
	cmd.Stdin = strings.NewReader("")
	out, err := cmd.Output()
	if err != nil {
		return
	}
	parts := strings.SplitN(strings.TrimSpace(string(out)), "|", 2)
	if len(parts) >= 1 {
		m.WinUserProfile = strings.TrimSpace(parts[0])
		if lp, ok := ToWSLPath(m.WinUserProfile); ok {
			m.WinUserWSLPath = lp
		}
	}
	if len(parts) == 2 {
		m.WinLocalAppData = strings.TrimSpace(parts[1])
	}
	m.Scopes = append(m.Scopes, protocol.ScopeInfo{
		Name:        "windows",
		OS:          "windows",
		Shell:       "powershell.exe",
		HomeDir:     m.WinUserProfile,
		Available:   true,
		DisplayName: "Windows Host",
	})
}

func (m *Manager) probeWSLFromWindows(ctx context.Context) {
	if _, err := exec.LookPath("wsl.exe"); err != nil {
		return
	}
	tctx, cancel := context.WithTimeout(ctx, 4*time.Second)
	defer cancel()
	cmd := exec.CommandContext(tctx, "wsl.exe", "-e", "sh", "-c", "printf '%s|%s' \"$HOME\" \"$WSL_DISTRO_NAME\"")
	cmd.Stdin = strings.NewReader("")
	out, err := cmd.Output()
	if err != nil {
		return
	}
	parts := strings.SplitN(strings.TrimSpace(string(out)), "|", 2)
	wslHome := ""
	distro := "Ubuntu"
	if len(parts) >= 1 {
		wslHome = strings.TrimSpace(parts[0])
	}
	if len(parts) == 2 && strings.TrimSpace(parts[1]) != "" {
		distro = strings.TrimSpace(parts[1])
	}
	m.Distro = distro
	m.WSLHome = wslHome
	m.Scopes = append(m.Scopes, protocol.ScopeInfo{
		Name:        "wsl",
		OS:          "linux",
		Shell:       "/bin/bash",
		HomeDir:     wslHome,
		Distro:      distro,
		Available:   true,
		DisplayName: "WSL (" + distro + ")",
	})
}

// DefaultScope returns the primary execution scope name for this host.
func (m *Manager) DefaultScope() string {
	if len(m.Scopes) > 0 {
		return m.Scopes[0].Name
	}
	return m.HostOS
}

// HasScope checks whether a scope is available.
func (m *Manager) HasScope(name string) bool {
	for _, s := range m.Scopes {
		if s.Name == name && s.Available {
			return true
		}
	}
	return false
}

// GetScope returns the ScopeInfo by name if available.
func (m *Manager) GetScope(name string) (protocol.ScopeInfo, bool) {
	for _, s := range m.Scopes {
		if s.Name == name {
			return s, true
		}
	}
	return protocol.ScopeInfo{}, false
}

// InferRootScope infers scope from path if omitted, and populates AltPath & Exists.
func (m *Manager) EnrichRoot(r protocol.WorkspaceRoot) protocol.WorkspaceRoot {
	out := r
	if out.Scope == "" {
		if IsWindowsPath(r.Path) && m.HasScope("windows") {
			out.Scope = "windows"
		} else {
			out.Scope = m.DefaultScope()
		}
	}
	hostPath := NormalizeForHostFS(r.Path, m.HostOS)
	if hostPath != "" {
		out.Path = hostPath
	}
	if st, err := os.Stat(out.Path); err == nil && st.IsDir() {
		out.Exists = true
	}
	out.AltPath = CounterpartPath(out.Path, m.HostOS, m.Distro)
	if out.Name == "" {
		out.Name = filepath.Base(out.Path)
	}
	return out
}

// TranslateForScope converts a host-FS directory path into the path format native to scopeName.
func (m *Manager) TranslateForScope(hostPath string, scopeName string) string {
	if m.HostOS == "linux" && scopeName == "windows" {
		if wp, ok := ToWindowsPath(hostPath, m.Distro); ok {
			return wp
		}
	}
	if m.HostOS == "windows" && scopeName == "wsl" {
		if lp, ok := ToWSLPath(hostPath); ok {
			return lp
		}
	}
	return hostPath
}

// ExecInScope creates an *exec.Cmd executing bin inside the requested scope with non-blocking stdin.
func (m *Manager) ExecInScope(ctx context.Context, scopeName string, hostCwd string, bin string, args ...string) *exec.Cmd {
	var cmd *exec.Cmd
	switch {
	case m.HostOS == "linux" && scopeName == "windows":
		winCwd := m.TranslateForScope(hostCwd, "windows")
		// Run via PowerShell or direct Windows binary; always set empty Stdin so WSL interop never hangs.
		if strings.HasSuffix(strings.ToLower(bin), ".cmd") || strings.HasSuffix(strings.ToLower(bin), ".bat") {
			psArgs := make([]string, 0, len(args)+4)
			psArgs = append(psArgs, "-NoProfile", "-Command")
			var quoted []string
			quoted = append(quoted, "&", "'"+strings.ReplaceAll(bin, "'", "''")+"'")
			for _, a := range args {
				quoted = append(quoted, "'"+strings.ReplaceAll(a, "'", "''")+"'")
			}
			script := ""
			if winCwd != "" && !strings.HasPrefix(winCwd, `\\`) {
				script = "Set-Location -LiteralPath '" + strings.ReplaceAll(winCwd, "'", "''") + "'; "
			}
			script += strings.Join(quoted, " ")
			psArgs = append(psArgs, script)
			cmd = exec.CommandContext(ctx, "powershell.exe", psArgs...)
		} else {
			cmd = exec.CommandContext(ctx, bin, args...)
			if hostCwd != "" {
				cmd.Dir = hostCwd
			}
		}
		cmd.Stdin = strings.NewReader("")
	case m.HostOS == "windows" && scopeName == "wsl":
		wslCwd := m.TranslateForScope(hostCwd, "wsl")
		wslArgs := []string{}
		if wslCwd != "" {
			wslArgs = append(wslArgs, "--cd", wslCwd)
		}
		wslArgs = append(wslArgs, "-e", bin)
		wslArgs = append(wslArgs, args...)
		cmd = exec.CommandContext(ctx, "wsl.exe", wslArgs...)
		cmd.Stdin = strings.NewReader("")
	default:
		cmd = exec.CommandContext(ctx, bin, args...)
		if hostCwd != "" {
			cmd.Dir = hostCwd
		}
		cmd.Stdin = strings.NewReader("")
	}
	return cmd
}

// WinPathToHostFS converts a Windows path (e.g. C:\Users\Lou\.claude) to the host filesystem path.
func (m *Manager) WinPathToHostFS(winPath string) string {
	return NormalizeForHostFS(winPath, m.HostOS)
}
