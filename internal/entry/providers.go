package entry

import (
	"context"
	"crypto/sha256"
	"crypto/subtle"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"net/http"
	"strings"
)

func floatPtr(v float64) *float64 { return &v }

// AllSchemas returns the complete catalog of Entry Point schemas shared by Go Hub, Cloudflare Hub, and Web UI.
func AllSchemas() []Schema {
	return []Schema{
		{
			Name:        "feishu",
			Label:       "Feishu / Lark Bot",
			Description: "Dual-channel Feishu Card 2.0 console (outbound WebSocket long-connection or Cloud HTTPS Webhook) with HITL approval buttons & session continuation.",
			SupportsWS:  true,
			Fields: []Field{
				{Name: "channel_mode", Label: "Channel Transport", Type: "select", Required: true, Default: "websocket", Options: []string{"websocket", "webhook"}, Help: "WebSocket runs outbound from the host daemon (no public IP needed); Webhook uses reins.nsnzd.com."},
				{Name: "app_id", Label: "Feishu App ID", Type: "text", Placeholder: "cli_xxxxxxxxxx"},
				{Name: "app_secret", Label: "Feishu App Secret", Type: "password", Secret: true, Help: "Write-only; stored with 0600 permissions / hashed on cloud."},
				{Name: "verification_token", Label: "Webhook Verification Token", Type: "password", Secret: true},
				{Name: "allowed_chats", Label: "Allowed Chat IDs (comma-separated)", Type: "text", Placeholder: "oc_xxx,oc_yyy (empty = owner DMs/mentions)"},
				{Name: "living_doc_token", Label: "Feishu Living Doc Token (optional)", Type: "text", Placeholder: "doxcn..."},
				{Name: "runs_per_hour", Label: "Max Runs Per Hour", Type: "number", Default: 20, Min: floatPtr(1), Max: floatPtr(120)},
			},
		},
		{
			Name:        "webhook",
			Label:       "Generic Webhook (CI / Alerts)",
			Description: "Bearer SHA-256 authenticated JSON webhook. Untrusted external payload is isolated into <EXTERNAL_MATERIALS>.",
			SupportsWS:  false,
			Fields: []Field{
				{Name: "instruction_template", Label: "Instruction Template", Type: "textarea", Required: true, Default: "Analyze the incoming webhook payload and summarize root cause & suggested next steps."},
				{Name: "callback_url", Label: "Outbound Result Webhook URL (optional)", Type: "text", Placeholder: "https://hooks.example.com/..."},
				{Name: "autonomy", Label: "Autonomy Mode", Type: "select", Default: "analyze", Options: []string{"analyze", "hitl", "auto"}},
				{Name: "runs_per_hour", Label: "Max Runs Per Hour", Type: "number", Default: 10, Min: floatPtr(1), Max: floatPtr(60)},
			},
		},
		{
			Name:        "telegram",
			Label:       "Telegram Bot",
			Description: "Telegram Bot API webhook ingress & Markdown reply sink.",
			SupportsWS:  false,
			Fields: []Field{
				{Name: "bot_token", Label: "Bot Token", Type: "password", Secret: true, Required: true},
				{Name: "allowed_chat_ids", Label: "Allowed Chat IDs", Type: "text", Placeholder: "123456789"},
				{Name: "runs_per_hour", Label: "Max Runs Per Hour", Type: "number", Default: 20, Min: floatPtr(1), Max: floatPtr(120)},
			},
		},
		{
			Name:        "slack",
			Label:       "Slack App",
			Description: "Slack Events API webhook ingress & thread reply sink.",
			SupportsWS:  false,
			Fields: []Field{
				{Name: "bot_token", Label: "Slack Bot OAuth Token", Type: "password", Secret: true, Required: true},
				{Name: "signing_secret", Label: "Signing Secret", Type: "password", Secret: true},
				{Name: "allowed_channels", Label: "Allowed Channel IDs", Type: "text", Placeholder: "C01234567"},
				{Name: "runs_per_hour", Label: "Max Runs Per Hour", Type: "number", Default: 20, Min: floatPtr(1), Max: floatPtr(120)},
			},
		},
	}
}

// RedactConnection returns a copy of conn with all secret fields masked and SecretHash stripped.
func RedactConnection(conn Connection, schemas []Schema) Connection {
	out := conn
	out.SecretHash = ""
	cfgCopy := make(map[string]any, len(conn.Config))
	secretNames := map[string]bool{}
	for _, sc := range schemas {
		if sc.Name == conn.Kind {
			for _, f := range sc.Fields {
				if f.Secret {
					secretNames[f.Name] = true
				}
			}
		}
	}
	for k, v := range conn.Config {
		if secretNames[k] {
			if s, ok := v.(string); ok && s != "" {
				cfgCopy[k] = "••••••••"
			}
			continue
		}
		cfgCopy[k] = v
	}
	out.Config = cfgCopy
	return out
}

// VerifyBearerSecret verifies Authorization: Bearer <token> against SHA-256 hex digest in constant time.
func VerifyBearerSecret(header http.Header, expectedHashHex string) bool {
	if expectedHashHex == "" {
		return false
	}
	authz := header.Get("Authorization")
	if !strings.HasPrefix(authz, "Bearer ") {
		return false
	}
	raw := strings.TrimSpace(strings.TrimPrefix(authz, "Bearer "))
	if raw == "" {
		return false
	}
	sum := sha256.Sum256([]byte(raw))
	gotHex := hex.EncodeToString(sum[:])
	return subtle.ConstantTimeCompare([]byte(gotHex), []byte(expectedHashHex)) == 1
}

// HashSecret returns lowercase SHA-256 hex digest.
func HashSecret(raw string) string {
	sum := sha256.Sum256([]byte(raw))
	return hex.EncodeToString(sum[:])
}

// GenericWebhookKind handles Bearer-authenticated generic JSON webhooks.
type GenericWebhookKind struct{}

func (g GenericWebhookKind) Name() string { return "webhook" }

func (g GenericWebhookKind) Schema() Schema {
	for _, s := range AllSchemas() {
		if s.Name == "webhook" {
			return s
		}
	}
	return Schema{}
}

func (g GenericWebhookKind) Ingest(_ context.Context, in Inbound) ([]Trigger, error) {
	if !in.Trusted && !VerifyBearerSecret(in.Header, in.Connection.SecretHash) {
		return nil, errors.New("unauthorized webhook bearer token")
	}
	var payload map[string]any
	if err := json.Unmarshal(in.Body, &payload); err != nil {
		return nil, fmt.Errorf("invalid webhook json: %w", err)
	}
	dedup := strings.TrimSpace(strAny(payload["dedup_key"]))
	if dedup == "" {
		dedup = strings.TrimSpace(strAny(payload["id"]))
	}
	if dedup == "" {
		dedup = HashSecret(string(in.Body))[:16]
	}
	tmpl, _ := in.Connection.Config["instruction_template"].(string)
	if strings.TrimSpace(tmpl) == "" {
		tmpl = "Analyze the external webhook payload below and provide findings."
	}
	materials := fmt.Sprintf("<EXTERNAL_MATERIALS>\n%s\n</EXTERNAL_MATERIALS>", string(in.Body))
	return []Trigger{{
		ConnectionID: in.Connection.ID,
		UserID:       in.Connection.UserID,
		Kind:         "webhook",
		DedupKey:     dedup,
		State:        "accepted",
		SourceRef:    "webhook:" + dedup,
		Instruction:  tmpl + "\n\n" + materials,
		Materials:    materials,
		Payload:      in.Body,
		CreatedAt:    in.Now.Unix(),
		UpdatedAt:    in.Now.Unix(),
	}}, nil
}

func (g GenericWebhookKind) Admit(_ context.Context, conn Connection, _ Trigger) Admission {
	if !conn.Enabled {
		return Admission{Allowed: false, Reason: "connection disabled"}
	}
	return Admission{Allowed: true}
}

func strAny(v any) string {
	s, _ := v.(string)
	return s
}
