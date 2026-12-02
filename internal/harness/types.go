package harness

import (
	"context"

	"github.com/Hanwen-Jiang/openreins/internal/scope"
)

// SessionSummary describes a discovered or active session on a harness.
type SessionSummary struct {
	ID        string `json:"id"`
	Harness   string `json:"harness"`
	Scope     string `json:"scope"`
	Title     string `json:"title"`
	CWD       string `json:"cwd,omitempty"`
	Model     string `json:"model,omitempty"`
	Status    string `json:"status"` // "idle" | "running" | "waiting_approval" | "error"
	UpdatedAt int64  `json:"updated_at"`
}

// QuestionOption describes a selectable option in an interactive harness question prompt.
type QuestionOption struct {
	Label       string `json:"label"`
	Description string `json:"description,omitempty"`
}

// QuestionItem describes a single clarifying question emitted by ask_question / AskUserQuestion / requestUserInput.
type QuestionItem struct {
	ID          string           `json:"id,omitempty"`
	Header      string           `json:"header,omitempty"`
	Question    string           `json:"question"`
	Options     []QuestionOption `json:"options,omitempty"`
	MultiSelect bool             `json:"multi_select,omitempty"`
}

// TranscriptEvent represents a normalized timeline event for the workbench UI and Handoff.
// Hidden private reasoning is never emitted as assistant prose.
type TranscriptEvent struct {
	Index      int            `json:"index"`
	Kind       string         `json:"kind"` // "user" | "assistant_text" | "thinking_summary" | "tool_call" | "approval_request" | "question_request" | "approval_resolved" | "status" | "error"
	Content    string         `json:"content,omitempty"`
	ToolName   string         `json:"tool_name,omitempty"`
	ToolID     string         `json:"tool_id,omitempty"`
	ToolStatus string         `json:"tool_status,omitempty"` // "running" | "success" | "error"
	ToolArgs   string         `json:"tool_args,omitempty"`
	ToolOutput string         `json:"tool_output,omitempty"`
	Questions  []QuestionItem `json:"questions,omitempty"`
	ApprovalID string         `json:"approval_id,omitempty"`
	Approved   *bool          `json:"approved,omitempty"`
	Timestamp  int64          `json:"timestamp,omitempty"`
}

// PromptAttachment represents an uploaded file/image or workspace @mention attached to a run.
type PromptAttachment struct {
	Name     string `json:"name"`
	MimeType string `json:"mime_type,omitempty"`
	DataB64  string `json:"data_b64,omitempty"`
	RelPath  string `json:"rel_path,omitempty"`
}

// RunRequest starts or continues a harness session.
type RunRequest struct {
	RunID           string             `json:"run_id,omitempty"`
	Harness         string             `json:"harness"`
	Scope           string             `json:"scope,omitempty"`
	RootID          string             `json:"root_id,omitempty"`
	SubPath         string             `json:"sub_path,omitempty"`
	SessionID       string             `json:"session_id,omitempty"`
	Prompt          string             `json:"prompt"`
	Model           string             `json:"model,omitempty"`
	Effort          string             `json:"effort,omitempty"`
	PermissionMode  string             `json:"permission_mode,omitempty"`
	Attachments     []PromptAttachment `json:"attachments,omitempty"`
	AutoReview      bool               `json:"auto_review,omitempty"`
	ReviewerHarness string             `json:"reviewer_harness,omitempty"`
	PipelineRole    string             `json:"pipeline_role,omitempty"` // "" | "writer" | "reviewer" | "fixer"
	OriginHarness   string             `json:"origin_harness,omitempty"`
	OriginSessionID string             `json:"origin_session_id,omitempty"`
	OriginScope     string             `json:"origin_scope,omitempty"`
}

// HandoffRequest transfers context and git diff from one harness session to another.
type HandoffRequest struct {
	SourceHarness   string `json:"source_harness"`
	SourceSessionID string `json:"source_session_id"`
	SourceScope     string `json:"source_scope,omitempty"`
	TargetHarness   string `json:"target_harness"`
	TargetScope     string `json:"target_scope,omitempty"`
	RootID          string `json:"root_id,omitempty"`
	SubPath         string `json:"sub_path,omitempty"`
	Mode            string `json:"mode"` // "review" | "continue"
	Instruction     string `json:"instruction"`
	Model           string `json:"model,omitempty"`
	OriginHarness   string `json:"origin_harness,omitempty"`
	OriginSessionID string `json:"origin_session_id,omitempty"`
	OriginScope     string `json:"origin_scope,omitempty"`
}

// ReviewFixRequest sends cross-harness review feedback back to the original writer session for 1-click fixing.
type ReviewFixRequest struct {
	ReviewRunID     string `json:"review_run_id,omitempty"`
	WriterHarness   string `json:"writer_harness,omitempty"`
	WriterSessionID string `json:"writer_session_id,omitempty"`
	WriterScope     string `json:"writer_scope,omitempty"`
	RootID          string `json:"root_id,omitempty"`
	SubPath         string `json:"sub_path,omitempty"`
	ReviewText      string `json:"review_text,omitempty"`
	ExtraNote       string `json:"extra_note,omitempty"`
	Model           string `json:"model,omitempty"`
	Effort          string `json:"effort,omitempty"`
}

// LiveEvent is pushed over WebSocket via "harness.event".
type LiveEvent struct {
	RunID           string          `json:"run_id"`
	Harness         string          `json:"harness"`
	Scope           string          `json:"scope"`
	SessionID       string          `json:"session_id"`
	CWD             string          `json:"cwd,omitempty"`
	Status          string          `json:"status,omitempty"` // "running" | "waiting_approval" | "completed" | "cancelled" | "error"
	Event           TranscriptEvent `json:"event"`
	PipelineRole    string          `json:"pipeline_role,omitempty"`
	AutoReview      bool            `json:"auto_review,omitempty"`
	ReviewerHarness string          `json:"reviewer_harness,omitempty"`
	OriginHarness   string          `json:"origin_harness,omitempty"`
	OriginSessionID string          `json:"origin_session_id,omitempty"`
	OriginScope     string          `json:"origin_scope,omitempty"`
	LinkedRunID     string          `json:"linked_run_id,omitempty"`
	ReviewDismissed bool            `json:"review_dismissed,omitempty"`
}

// EventCallback receives live streaming events during a harness run.
type EventCallback func(LiveEvent)

// RunStarter executes a run and returns a cancel hook plus resolved session ID.
type Adapter interface {
	ID() string
	Tier() int
	ListSessions(ctx context.Context, scopes *scope.Manager, limit int) ([]SessionSummary, error)
	GetTranscript(ctx context.Context, scopes *scope.Manager, scopeName, sessionID string) ([]TranscriptEvent, error)
	StartRun(ctx context.Context, scopes *scope.Manager, hostCwd string, readOnly bool, req RunRequest, broker *ApprovalBroker, emit EventCallback) (sessionID string, cancel func(), waitErr error)
}
