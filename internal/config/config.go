package config

import (
	"crypto/rand"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"os"
	"path/filepath"
	"strings"
	"sync"

	"github.com/Hanwen-Jiang/openreins/internal/protocol"
)

// FeishuWSConfig holds optional local Feishu WebSocket long-connection entry point config.
type FeishuWSConfig struct {
	EntryID        string `json:"entry_id"`
	Name           string `json:"name"`
	AppID          string `json:"app_id"`
	AppSecret      string `json:"app_secret,omitempty"`
	DefaultRootID  string `json:"default_root_id,omitempty"`
	DefaultScope   string `json:"default_scope,omitempty"`
	DefaultHarness string `json:"default_harness,omitempty"`
	DefaultModel   string `json:"default_model,omitempty"`
	Enabled        bool   `json:"enabled"`
}

// HostConfig represents persistent daemon configuration stored at ~/.config/openreins/host.json.
type HostConfig struct {
	HostID        string                   `json:"host_id"`
	HostName      string                   `json:"host_name"`
	HubURL        string                   `json:"hub_url"`
	HostSecret    string                   `json:"host_secret,omitempty"`
	AllowPTY      bool                     `json:"allow_pty"`
	Roots         []protocol.WorkspaceRoot `json:"roots"`
	FeishuEntries []FeishuWSConfig         `json:"feishu_entries,omitempty"`
}

// Store provides thread-safe, 0600-protected persistence for HostConfig.
type Store struct {
	mu   sync.RWMutex
	path string
	cfg  HostConfig
}

// DefaultConfigPath returns ~/.config/openreins/host.json.
func DefaultConfigPath() (string, error) {
	dir, err := os.UserConfigDir()
	if err != nil || dir == "" {
		home, herr := os.UserHomeDir()
		if herr != nil {
			return "", herr
		}
		dir = filepath.Join(home, ".config")
	}
	return filepath.Join(dir, "openreins", "host.json"), nil
}

// OpenStore loads HostConfig from disk (or initializes defaults if missing).
func OpenStore(path string) (*Store, error) {
	if path == "" {
		var err error
		path, err = DefaultConfigPath()
		if err != nil {
			return nil, err
		}
	}
	s := &Store{
		path: path,
		cfg: HostConfig{
			AllowPTY: true,
			Roots:    []protocol.WorkspaceRoot{},
		},
	}
	raw, err := os.ReadFile(path)
	if err == nil {
		var parsed HostConfig
		if jerr := json.Unmarshal(raw, &parsed); jerr != nil {
			return nil, fmt.Errorf("parse %s: %w", path, jerr)
		}
		if parsed.Roots == nil {
			parsed.Roots = []protocol.WorkspaceRoot{}
		}
		s.cfg = parsed
		return s, nil
	}
	if !errors.Is(err, os.ErrNotExist) {
		return nil, err
	}
	return s, nil
}

// Path returns the backing file path.
func (s *Store) Path() string {
	return s.path
}

// Snapshot returns a deep-enough copy of the current configuration.
func (s *Store) Snapshot() HostConfig {
	s.mu.RLock()
	defer s.mu.RUnlock()
	out := s.cfg
	out.Roots = append([]protocol.WorkspaceRoot(nil), s.cfg.Roots...)
	out.FeishuEntries = append([]FeishuWSConfig(nil), s.cfg.FeishuEntries...)
	return out
}

// Update atomically mutates and persists the configuration with 0600 permissions.
func (s *Store) Update(fn func(*HostConfig) error) (HostConfig, error) {
	s.mu.Lock()
	defer s.mu.Unlock()
	next := s.cfg
	next.Roots = append([]protocol.WorkspaceRoot(nil), s.cfg.Roots...)
	next.FeishuEntries = append([]FeishuWSConfig(nil), s.cfg.FeishuEntries...)
	if err := fn(&next); err != nil {
		return HostConfig{}, err
	}
	if next.Roots == nil {
		next.Roots = []protocol.WorkspaceRoot{}
	}
	if err := writeAtomic0600(s.path, next); err != nil {
		return HostConfig{}, err
	}
	s.cfg = next
	return next, nil
}

func writeAtomic0600(path string, v any) error {
	dir := filepath.Dir(path)
	if err := os.MkdirAll(dir, 0o700); err != nil {
		return err
	}
	_ = os.Chmod(dir, 0o700)
	data, err := json.MarshalIndent(v, "", "  ")
	if err != nil {
		return err
	}
	data = append(data, '\n')
	tmp := path + ".tmp." + RandomHex(6)
	if err := os.WriteFile(tmp, data, 0o600); err != nil {
		return err
	}
	if err := os.Chmod(tmp, 0o600); err != nil {
		_ = os.Remove(tmp)
		return err
	}
	if err := os.Rename(tmp, path); err != nil {
		_ = os.Remove(tmp)
		return err
	}
	return nil
}

// RandomHex returns n random bytes hex-encoded.
func RandomHex(n int) string {
	b := make([]byte, n)
	if _, err := rand.Read(b); err != nil {
		return "000000"
	}
	return hex.EncodeToString(b)
}

// ParseRootFlag parses a CLI --root spec like "/mnt/e/workspace:rw" or "E:\data:ro".
func ParseRootFlag(spec string) (protocol.WorkspaceRoot, error) {
	spec = strings.TrimSpace(spec)
	if spec == "" {
		return protocol.WorkspaceRoot{}, errors.New("empty root spec")
	}
	mode := protocol.RootModeRO
	pathPart := spec
	if strings.HasSuffix(strings.ToLower(spec), ":rw") {
		mode = protocol.RootModeRW
		pathPart = spec[:len(spec)-3]
	} else if strings.HasSuffix(strings.ToLower(spec), ":ro") {
		mode = protocol.RootModeRO
		pathPart = spec[:len(spec)-3]
	}
	pathPart = strings.TrimSpace(pathPart)
	if pathPart == "" {
		return protocol.WorkspaceRoot{}, fmt.Errorf("invalid root spec %q", spec)
	}
	name := filepath.Base(strings.ReplaceAll(pathPart, "\\", "/"))
	if name == "" || name == "." || name == "/" {
		name = pathPart
	}
	return protocol.WorkspaceRoot{
		ID:   "root_" + RandomHex(4),
		Name: name,
		Path: pathPart,
		Mode: mode,
	}, nil
}
