package workspace

import (
	"errors"
	"fmt"
	"os"
	"path/filepath"
	"strings"

	"github.com/Hanwen-Jiang/openreins/internal/protocol"
)

var (
	ErrRootNotFound  = errors.New("workspace root not found")
	ErrReadOnlyRoot  = errors.New("workspace root is read-only")
	ErrPathEscape    = errors.New("path escapes workspace root")
	ErrSensitiveFile = errors.New("access to sensitive credential file blocked by host policy")
	ErrConflict      = errors.New("file modified externally (sha256 mismatch)")
)

// ToRPCError maps workspace errors to standard Reins Wire Protocol v1 RPC errors.
func ToRPCError(err error) *protocol.RPCError {
	if err == nil {
		return nil
	}
	switch {
	case errors.Is(err, ErrReadOnlyRoot):
		return protocol.NewRPCError(protocol.CodeReadOnlyRoot, err.Error())
	case errors.Is(err, ErrPathEscape):
		return protocol.NewRPCError(protocol.CodePathEscape, err.Error())
	case errors.Is(err, ErrSensitiveFile):
		return protocol.NewRPCError(protocol.CodeSensitiveFile, err.Error())
	case errors.Is(err, ErrConflict):
		return protocol.NewRPCError(protocol.CodeConflict, err.Error())
	case errors.Is(err, ErrRootNotFound):
		return protocol.NewRPCError(protocol.CodeInvalidParams, err.Error())
	default:
		return protocol.NewRPCError(protocol.CodeInternalError, err.Error())
	}
}

// FindRoot finds a workspace root by ID.
func FindRoot(roots []protocol.WorkspaceRoot, rootID string) (protocol.WorkspaceRoot, error) {
	for _, r := range roots {
		if r.ID == rootID {
			return r, nil
		}
	}
	return protocol.WorkspaceRoot{}, fmt.Errorf("%w: %s", ErrRootNotFound, rootID)
}

// IsSensitivePath blocks secrets (.env, private keys, auth files) unless explicitly allowed on the root.
func IsSensitivePath(relPath string) bool {
	norm := filepath.ToSlash(strings.TrimSpace(relPath))
	if norm == "" || norm == "." {
		return false
	}
	segments := strings.Split(norm, "/")
	for _, seg := range segments {
		low := strings.ToLower(seg)
		if low == "" {
			continue
		}
		if low == ".env" {
			return true
		}
		if strings.HasPrefix(low, ".env.") {
			switch low {
			case ".env.example", ".env.sample", ".env.template", ".env.dist":
				continue
			default:
				return true
			}
		}
		switch low {
		case "id_rsa", "id_ed25519", "id_ecdsa", "id_dsa",
			".npmrc", ".netrc", ".pypirc",
			".credentials.json", ".credentials.yaml", ".credentials.yml",
			"auth.json", "host.json", "cloud-secrets.env", ".dev.vars":
			return true
		}
		ext := filepath.Ext(low)
		switch ext {
		case ".pem", ".key", ".p12", ".pfx", ".jks", ".keystore":
			return true
		}
	}
	return false
}

// CheckAccess verifies root mode, symlink-resolved containment, and sensitive-file policy.
// IMPORTANT: writeIntent is checked FIRST before touching the filesystem.
func CheckAccess(root protocol.WorkspaceRoot, relPath string, writeIntent bool, checkSensitive bool) (string, error) {
	if writeIntent && root.Mode != protocol.RootModeRW {
		return "", fmt.Errorf("%w: root %q (%s) is mounted read-only", ErrReadOnlyRoot, root.Name, root.ID)
	}
	if strings.ContainsRune(relPath, 0) {
		return "", fmt.Errorf("%w: null byte in path", ErrPathEscape)
	}

	rootCanon, err := filepath.EvalSymlinks(root.Path)
	if err != nil {
		return "", fmt.Errorf("resolve root %s: %w", root.Path, err)
	}
	rootCanon = filepath.Clean(rootCanon)

	cleaned := cleanRelPath(relPath)
	if cleaned == "" || cleaned == "." {
		return rootCanon, nil
	}
	if filepath.IsAbs(cleaned) || strings.HasPrefix(cleaned, "..") {
		return "", fmt.Errorf("%w: %s", ErrPathEscape, relPath)
	}

	if checkSensitive && !root.AllowSensitive && IsSensitivePath(cleaned) {
		return "", fmt.Errorf("%w: %s", ErrSensitiveFile, cleaned)
	}

	candidate := filepath.Join(rootCanon, filepath.FromSlash(cleaned))

	// Check if target exists (via Lstat first to catch dangling symlinks too).
	if linfo, lerr := os.Lstat(candidate); lerr == nil {
		if linfo.Mode()&os.ModeSymlink != 0 {
			resolved, rerr := filepath.EvalSymlinks(candidate)
			if rerr != nil {
				return "", fmt.Errorf("%w: broken or escaping symlink %s", ErrPathEscape, cleaned)
			}
			if !isWithin(rootCanon, resolved) {
				return "", fmt.Errorf("%w: symlink points outside root", ErrPathEscape)
			}
			return resolved, nil
		}
		resolved, rerr := filepath.EvalSymlinks(candidate)
		if rerr != nil {
			return "", rerr
		}
		if !isWithin(rootCanon, resolved) {
			return "", fmt.Errorf("%w: %s", ErrPathEscape, cleaned)
		}
		return resolved, nil
	}

	// Target does not exist yet (e.g. write/mkdir). Walk up to the deepest existing ancestor.
	resolvedParent, tail, err := resolveDeepestExisting(rootCanon, candidate)
	if err != nil {
		return "", err
	}
	if !isWithin(rootCanon, resolvedParent) {
		return "", fmt.Errorf("%w: ancestor points outside root", ErrPathEscape)
	}
	joined := resolvedParent
	if tail != "" {
		joined = filepath.Join(resolvedParent, tail)
	}
	if !isWithin(rootCanon, joined) {
		return "", fmt.Errorf("%w: %s", ErrPathEscape, cleaned)
	}
	return joined, nil
}

func cleanRelPath(p string) string {
	p = strings.ReplaceAll(strings.TrimSpace(p), "\\", "/")
	p = strings.TrimLeft(p, "/")
	if p == "" {
		return "."
	}
	return filepath.ToSlash(filepath.Clean(p))
}

func isWithin(base, target string) bool {
	base = filepath.Clean(base)
	target = filepath.Clean(target)
	if base == target {
		return true
	}
	sep := string(filepath.Separator)
	if !strings.HasSuffix(base, sep) {
		base += sep
	}
	return strings.HasPrefix(target, base)
}

func resolveDeepestExisting(rootCanon, target string) (string, string, error) {
	cur := target
	var missing []string
	for {
		if _, err := os.Lstat(cur); err == nil {
			resolved, rerr := filepath.EvalSymlinks(cur)
			if rerr != nil {
				return "", "", fmt.Errorf("%w: %v", ErrPathEscape, rerr)
			}
			// Reverse missing parts
			for i, j := 0, len(missing)-1; i < j; i, j = i+1, j-1 {
				missing[i], missing[j] = missing[j], missing[i]
			}
			return resolved, filepath.Join(missing...), nil
		}
		if cur == rootCanon || cur == filepath.Dir(cur) {
			return "", "", fmt.Errorf("%w: ancestor resolution failed", ErrPathEscape)
		}
		missing = append(missing, filepath.Base(cur))
		cur = filepath.Dir(cur)
	}
}
