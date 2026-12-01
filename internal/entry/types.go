package entry

import (
	"context"
	"encoding/json"
	"net/http"
	"time"
)

type Phase string

const (
	PhaseAccepted Phase = "accepted"
	PhaseQuestion Phase = "question"
	PhaseResult   Phase = "result"
	PhaseFailed   Phase = "failed"
)

// Field describes a schema-driven configuration field rendered dynamically in the web UI.
type Field struct {
	Name        string   `json:"name"`
	Label       string   `json:"label"`
	Type        string   `json:"type"` // "text" | "password" | "select" | "number" | "boolean" | "textarea"
	Required    bool     `json:"required,omitempty"`
	Secret      bool     `json:"secret,omitempty"`
	Default     any      `json:"default,omitempty"`
	Options     []string `json:"options,omitempty"`
	Min         *float64 `json:"min,omitempty"`
	Max         *float64 `json:"max,omitempty"`
	Placeholder string   `json:"placeholder,omitempty"`
	Help        string   `json:"help,omitempty"`
}

// Schema defines an Entry Point kind's metadata and form fields.
type Schema struct {
	Name        string  `json:"name"`
	Label       string  `json:"label"`
	Description string  `json:"description"`
	SupportsWS  bool    `json:"supports_ws"`
	Fields      []Field `json:"fields"`
}

// Connection is a user-configured Entry Point instance bound to a host/root/harness route.
// Created disabled by default; secrets are write-only and never returned in API reads.
type Connection struct {
	ID             string         `json:"id"`
	UserID         string         `json:"user_id"`
	Kind           string         `json:"kind"` // "feishu" | "webhook" | "telegram" | "slack"
	Name           string         `json:"name"`
	Enabled        bool           `json:"enabled"`
	HostID         string         `json:"host_id"`
	RootID         string         `json:"root_id,omitempty"`
	Scope          string         `json:"scope,omitempty"`
	Harness        string         `json:"harness,omitempty"`
	Model          string         `json:"model,omitempty"`
	Config         map[string]any `json:"config"`
	HasSecret      bool           `json:"has_secret"`
	SecretHash     string         `json:"-"`
	WebhookURL     string         `json:"webhook_url,omitempty"`
	RunsPerHour    int            `json:"runs_per_hour"`
	CreatedAt      int64          `json:"created_at"`
	UpdatedAt      int64          `json:"updated_at"`
}

// Trigger records a deduplicated external event admitted by an Entry Point.
type Trigger struct {
	ID           string          `json:"id"`
	ConnectionID string          `json:"connection_id"`
	UserID       string          `json:"user_id"`
	Kind         string          `json:"kind"`
	DedupKey     string          `json:"dedup_key"`
	State        string          `json:"state"` // "accepted" | "running" | "awaiting_approval" | "done" | "failed" | "refused"
	Reason       string          `json:"reason,omitempty"`
	SessionID    string          `json:"session_id,omitempty"`
	RunID        string          `json:"run_id,omitempty"`
	SourceRef    string          `json:"source_ref,omitempty"`
	Instruction  string          `json:"instruction,omitempty"`
	Materials    string          `json:"materials,omitempty"`
	Payload      json.RawMessage `json:"-"`
	CreatedAt    int64           `json:"created_at"`
	UpdatedAt    int64           `json:"updated_at"`
}

// Delivery tracks an outbound response delivery for a trigger phase.
type Delivery struct {
	ID           string `json:"id"`
	ConnectionID string `json:"connection_id"`
	TriggerID    string `json:"trigger_id"`
	Phase        Phase  `json:"phase"`
	State        string `json:"state"` // "pending" | "sent" | "failed" | "dead"
	Attempts     int    `json:"attempts"`
	Receipt      string `json:"receipt,omitempty"`
	LastError    string `json:"last_error,omitempty"`
	PayloadJSON  string `json:"payload_json,omitempty"`
	CreatedAt    int64  `json:"created_at"`
	UpdatedAt    int64  `json:"updated_at"`
}

// Inbound carries an external HTTP or WS event into a Kind.Ingest call.
type Inbound struct {
	Trusted    bool
	Body       []byte
	Header     http.Header
	Now        time.Time
	Connection Connection
}

// Admission decides whether a trigger is permitted to launch a harness run.
type Admission struct {
	Allowed bool
	Reason  string
}

// Kind defines an entry point provider (adapted from coding-agent/internal/entry/types.go).
type Kind interface {
	Name() string
	Schema() Schema
	Ingest(ctx context.Context, in Inbound) ([]Trigger, error)
	Admit(ctx context.Context, conn Connection, trig Trigger) Admission
}

// Sink delivers phase updates (accepted, question, result, failed) back to the origin channel.
type Sink interface {
	Name() string
	Phases() []Phase
	Deliver(ctx context.Context, conn Connection, trig Trigger, phase Phase, summary string, idempotencyKey string) (receipt string, err error)
}
