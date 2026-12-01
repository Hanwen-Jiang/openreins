package protocol

import (
	"encoding/json"
	"fmt"
)

const (
	Version        = "v1"
	JSONRPCVersion = "2.0"
)

// Standard JSON-RPC & OpenReins wire error codes.
const (
	CodeParseError       = -32700
	CodeInvalidRequest   = -32600
	CodeMethodNotFound   = -32601
	CodeInvalidParams    = -32602
	CodeInternalError    = -32603
	CodeHostOffline      = -32001
	CodeReadOnlyRoot     = -32002
	CodePathEscape       = -32003
	CodeSensitiveFile    = -32004
	CodePTYDisabled      = -32005
	CodeConflict         = -32006
	CodeScopeUnavailable = -32007
	CodeHarnessError     = -32008
)

// RPCError represents a structured JSON-RPC 2.0 error object.
type RPCError struct {
	Code    int    `json:"code"`
	Message string `json:"message"`
	Data    any    `json:"data,omitempty"`
}

func (e *RPCError) Error() string {
	if e == nil {
		return ""
	}
	return fmt.Sprintf("rpc error (%d): %s", e.Code, e.Message)
}

// NewRPCError builds an RPCError pointer.
func NewRPCError(code int, msg string) *RPCError {
	return &RPCError{Code: code, Message: msg}
}

// Envelope is a unified JSON-RPC 2.0 message used on WebSockets.
type Envelope struct {
	JSONRPC string          `json:"jsonrpc"`
	ID      json.RawMessage `json:"id,omitempty"`
	Method  string          `json:"method,omitempty"`
	Params  json.RawMessage `json:"params,omitempty"`
	Result  json.RawMessage `json:"result,omitempty"`
	Error   *RPCError       `json:"error,omitempty"`
}

// IsRequest reports whether the envelope carries a JSON-RPC request (method + non-empty id).
func (e Envelope) IsRequest() bool {
	return e.Method != "" && len(e.ID) > 0 && string(e.ID) != "null"
}

// IsNotification reports whether the envelope is a notification (method without id).
func (e Envelope) IsNotification() bool {
	return e.Method != "" && (len(e.ID) == 0 || string(e.ID) == "null")
}

// IsResponse reports whether the envelope is a response to a prior request.
func (e Envelope) IsResponse() bool {
	return e.Method == "" && len(e.ID) > 0 && string(e.ID) != "null"
}

// ScopeInfo describes one execution scope attached to a host daemon.
type ScopeInfo struct {
	Name        string `json:"name"`         // "wsl", "windows", "linux", "darwin"
	OS          string `json:"os"`           // "linux", "windows", "darwin"
	Shell       string `json:"shell"`        // "/bin/bash", "powershell.exe", etc.
	HomeDir     string `json:"home_dir"`     // Native home dir in this scope
	Distro      string `json:"distro,omitempty"`
	Available   bool   `json:"available"`
	DisplayName string `json:"display_name"`
}

// RootMode defines read-write or strict read-only access for a workspace root.
type RootMode string

const (
	RootModeRW RootMode = "rw"
	RootModeRO RootMode = "ro"
)

// WorkspaceRoot represents an authorized directory mounted on a host.
type WorkspaceRoot struct {
	ID             string   `json:"id"`
	Name           string   `json:"name"`
	Path           string   `json:"path"`
	Scope          string   `json:"scope"`
	Mode           RootMode `json:"mode"`
	AllowSensitive bool     `json:"allow_sensitive,omitempty"`
	AltPath        string   `json:"alt_path,omitempty"`
	Exists         bool     `json:"exists"`
}

// HostInfo is reported by a host daemon upon connection and via host.info.
type HostInfo struct {
	HostID    string          `json:"host_id"`
	Name      string          `json:"name"`
	Hostname  string          `json:"hostname"`
	OS        string          `json:"os"`
	Arch      string          `json:"arch"`
	Version   string          `json:"version"`
	AllowPTY  bool            `json:"allow_pty"`
	Scopes    []ScopeInfo     `json:"scopes"`
	Roots     []WorkspaceRoot `json:"roots"`
	StartedAt string          `json:"started_at"`
}

// GPUStats captures one NVIDIA GPU's live telemetry.
type GPUStats struct {
	Name        string `json:"name"`
	VRAMUsedMB  int    `json:"vram_used_mb"`
	VRAMTotalMB int    `json:"vram_total_mb"`
	UtilPct     int    `json:"util_pct"`
	TempC       int    `json:"temp_c"`
}

// GPUProcess captures an active compute process on GPU.
type GPUProcess struct {
	PID        int    `json:"pid"`
	UsedMB     int    `json:"used_mb"`
	Process    string `json:"process"`
}

// TelemetrySnapshot holds host CPU, RAM, load, and GPU metrics.
type TelemetrySnapshot struct {
	CPUPct      float64      `json:"cpu_pct"`
	MemUsedMB   uint64       `json:"mem_used_mb"`
	MemTotalMB  uint64       `json:"mem_total_mb"`
	Load1       float64      `json:"load_1,omitempty"`
	UptimeSec   uint64       `json:"uptime_sec,omitempty"`
	GPUs        []GPUStats   `json:"gpus"`
	ComputeApps []GPUProcess `json:"compute_apps"`
	Timestamp   int64        `json:"timestamp"`
}

// HarnessScopeStatus describes a single harness installation in one scope.
type HarnessScopeStatus struct {
	Scope        string `json:"scope"`
	Installed    bool   `json:"installed"`
	Running      bool   `json:"running,omitempty"`
	BinaryPath   string `json:"binary_path,omitempty"`
	Version      string `json:"version,omitempty"`
	SessionCount int    `json:"session_count"`
	Note         string `json:"note,omitempty"`
}

// HarnessProbe describes a supported AI coding harness across all host scopes.
type HarnessProbe struct {
	ID          string               `json:"id"`
	Name        string               `json:"name"`
	Tier        int                  `json:"tier"` // 1 or 2
	Installed   bool                 `json:"installed"`
	Running     bool                 `json:"running"`
	Scopes      []HarnessScopeStatus `json:"scopes"`
	Capabilities []string            `json:"capabilities"`
}
