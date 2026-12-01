package scope

import (
	"path/filepath"
	"regexp"
	"strings"
)

var (
	winDriveRe = regexp.MustCompile(`^([A-Za-z]):(?:[\\/](.*))?$`)
	wslMountRe = regexp.MustCompile(`^/mnt/([a-zA-Z])(?:/(.*))?$`)
	wslUNCRe   = regexp.MustCompile(`^\\\\wsl(?:\.localhost|\$)\\([^\\]+)(?:\\(.*))?$`)
)

// IsWindowsPath reports whether p uses a Windows drive letter or UNC prefix.
func IsWindowsPath(p string) bool {
	p = strings.TrimSpace(p)
	return winDriveRe.MatchString(p) || strings.HasPrefix(p, `\\`)
}

// ToWSLPath translates a Windows path (E:\foo or \\wsl.localhost\Ubuntu\home\...) to a WSL POSIX path.
func ToWSLPath(winPath string) (string, bool) {
	p := strings.TrimSpace(winPath)
	if p == "" {
		return "", false
	}
	if m := wslUNCRe.FindStringSubmatch(p); m != nil {
		rest := strings.ReplaceAll(m[2], `\`, `/`)
		if rest == "" {
			return "/", true
		}
		return "/" + strings.TrimLeft(rest, "/"), true
	}
	if m := winDriveRe.FindStringSubmatch(p); m != nil {
		drive := strings.ToLower(m[1])
		rest := strings.ReplaceAll(m[2], `\`, `/`)
		rest = strings.TrimLeft(rest, "/")
		if rest == "" {
			return "/mnt/" + drive, true
		}
		return "/mnt/" + drive + "/" + rest, true
	}
	return "", false
}

// ToWindowsPath translates a WSL POSIX path (/mnt/e/foo or /home/hanwen/bar) into a Windows path.
func ToWindowsPath(wslPath string, distro string) (string, bool) {
	p := filepath.ToSlash(strings.TrimSpace(wslPath))
	if p == "" {
		return "", false
	}
	if m := wslMountRe.FindStringSubmatch(p); m != nil {
		drive := strings.ToUpper(m[1])
		rest := strings.ReplaceAll(m[2], `/`, `\`)
		rest = strings.TrimLeft(rest, `\`)
		if rest == "" {
			return drive + `:\`, true
		}
		return drive + `:\` + rest, true
	}
	if strings.HasPrefix(p, "/") {
		if distro == "" {
			distro = "Ubuntu"
		}
		rest := strings.ReplaceAll(strings.TrimLeft(p, "/"), `/`, `\`)
		if rest == "" {
			return `\\wsl.localhost\` + distro, true
		}
		return `\\wsl.localhost\` + distro + `\` + rest, true
	}
	return "", false
}

// NormalizeForHostFS converts an incoming path (WSL or Windows) into the path format used by the local OS.
func NormalizeForHostFS(p string, hostOS string) string {
	p = strings.TrimSpace(p)
	if p == "" {
		return ""
	}
	if hostOS == "windows" {
		if winDriveRe.MatchString(p) || strings.HasPrefix(p, `\\`) {
			return filepath.Clean(p)
		}
		if wp, ok := ToWindowsPath(p, ""); ok {
			return wp
		}
		return p
	}
	// POSIX host (Linux/WSL/macOS)
	if IsWindowsPath(p) {
		if lp, ok := ToWSLPath(p); ok {
			return filepath.Clean(lp)
		}
	}
	return filepath.Clean(p)
}

// CounterpartPath returns the opposite-scope path representation when running on a dual-scope WSL/Windows host.
func CounterpartPath(p string, hostOS string, distro string) string {
	if hostOS == "windows" {
		if w, ok := ToWSLPath(p); ok {
			return w
		}
		return ""
	}
	if IsWindowsPath(p) {
		if w, ok := ToWSLPath(p); ok {
			return w
		}
		return ""
	}
	if w, ok := ToWindowsPath(p, distro); ok {
		return w
	}
	return ""
}
