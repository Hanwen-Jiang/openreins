package feishu

import (
	"bytes"
	"context"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"regexp"
	"strings"
	"sync"
	"time"
)

var localURILinkRe = regexp.MustCompile(`\[([^\]]+)\]\((?:file|conversation)://[^\)\s]+\)`)

// ApprovalButtons configures interactive HITL Approve / Deny buttons inside a Card 2.0 payload.
type ApprovalButtons struct {
	ApprovalID string `json:"approval_id"`
	ToolName   string `json:"tool_name"`
}

// ChoiceButton configures an interactive Card 2.0 button with an arbitrary JSON value callback.
type ChoiceButton struct {
	Label string
	Type  string // "primary" | "danger" | "default"
	Value map[string]any
}

// BuildActionCardV2 builds a Feishu Card JSON 2.0 interactive payload with optional wrapped choice buttons.
func BuildActionCardV2(title, subtitle, bodyMD, footer, color string, buttons []ChoiceButton) map[string]any {
	if color == "" {
		color = "blue"
	}
	header := map[string]any{
		"title":    map[string]any{"tag": "plain_text", "content": title},
		"template": color,
	}
	if strings.TrimSpace(subtitle) != "" {
		header["subtitle"] = map[string]any{"tag": "plain_text", "content": strings.TrimSpace(subtitle)}
	}

	elements := []map[string]any{
		{"tag": "markdown", "content": FormatForFeishu(bodyMD)},
	}
	for i := 0; i < len(buttons); i += 2 {
		end := i + 2
		if end > len(buttons) {
			end = len(buttons)
		}
		var cols []map[string]any
		for _, btn := range buttons[i:end] {
			btnType := btn.Type
			if btnType == "" {
				btnType = "default"
			}
			cols = append(cols, map[string]any{
				"tag":    "column",
				"width":  "weighted",
				"weight": 1,
				"elements": []map[string]any{{
					"tag":   "button",
					"type":  btnType,
					"width": "fill",
					"text":  map[string]any{"tag": "plain_text", "content": btn.Label},
					"behaviors": []map[string]any{{
						"type":  "callback",
						"value": btn.Value,
					}},
				}},
			})
		}
		elements = append(elements, map[string]any{
			"tag":                "column_set",
			"flex_mode":          "none",
			"horizontal_spacing": "8px",
			"columns":            cols,
		})
	}
	if strings.TrimSpace(footer) != "" {
		elements = append(elements, map[string]any{"tag": "hr"})
		elements = append(elements, map[string]any{
			"tag":       "markdown",
			"text_size": "notation",
			"content":   strings.TrimSpace(footer),
		})
	}

	return map[string]any{
		"schema": "2.0",
		"config": map[string]any{"wide_screen_mode": true, "update_multi": true},
		"header": header,
		"body": map[string]any{
			"direction": "vertical",
			"padding":   "12px 12px 12px 12px",
			"elements":  elements,
		},
	}
}

// FormatForFeishu sanitizes IDE file:// and conversation:// links into clean inline code.
func FormatForFeishu(text string) string {
	norm := strings.ReplaceAll(text, "\r\n", "\n")
	norm = localURILinkRe.ReplaceAllStringFunc(norm, func(match string) string {
		sub := localURILinkRe.FindStringSubmatch(match)
		if len(sub) < 2 {
			return match
		}
		label := strings.TrimSpace(sub[1])
		if strings.HasPrefix(label, "`") && strings.HasSuffix(label, "`") {
			return label
		}
		return "`" + label + "`"
	})
	for strings.Contains(norm, "\n\n\n") {
		norm = strings.ReplaceAll(norm, "\n\n\n", "\n\n")
	}
	return strings.TrimSpace(norm)
}

// ChunkMarkdownSafe splits long Markdown into chunks <= maxChars without mangling fenced code blocks.
func ChunkMarkdownSafe(md string, maxChars int) []string {
	if maxChars <= 0 {
		maxChars = 3600
	}
	cleaned := FormatForFeishu(md)
	if cleaned == "" {
		return []string{"（无内容）"}
	}
	if len([]rune(cleaned)) <= maxChars {
		return []string{cleaned}
	}

	lines := strings.Split(cleaned, "\n")
	var chunks []string
	var cur strings.Builder
	openFence := "" // stores opening ```lang when inside a fenced block

	flush := func() {
		s := strings.TrimSpace(cur.String())
		if s == "" {
			cur.Reset()
			return
		}
		if openFence != "" {
			s += "\n```"
		}
		chunks = append(chunks, s)
		cur.Reset()
		if openFence != "" {
			cur.WriteString(openFence)
			cur.WriteByte('\n')
		}
	}

	for _, ln := range lines {
		// Split single ultra-long line if needed
		if len([]rune(ln)) > maxChars-32 {
			if cur.Len() > 0 {
				flush()
			}
			runes := []rune(ln)
			step := maxChars - 32
			for i := 0; i < len(runes); i += step {
				end := i + step
				if end > len(runes) {
					end = len(runes)
				}
				cur.WriteString(string(runes[i:end]))
				flush()
			}
			continue
		}

		projected := len([]rune(cur.String())) + len([]rune(ln)) + 1 + 8
		if cur.Len() > 0 && projected > maxChars {
			flush()
		}
		if cur.Len() > 0 {
			cur.WriteByte('\n')
		}
		cur.WriteString(ln)

		trimmed := strings.TrimSpace(ln)
		if strings.HasPrefix(trimmed, "```") {
			if openFence == "" {
				openFence = trimmed
			} else {
				openFence = ""
			}
		}
	}
	if strings.TrimSpace(cur.String()) != "" && strings.TrimSpace(cur.String()) != openFence {
		openFence = ""
		flush()
	}
	if len(chunks) == 0 {
		return []string{cleaned}
	}
	return chunks
}

// BuildCardV2 builds a Feishu Card JSON 2.0 interactive payload.
func BuildCardV2(title, subtitle, bodyMD, footer, color string, approval *ApprovalButtons) map[string]any {
	if color == "" {
		color = "blue"
	}
	header := map[string]any{
		"title":    map[string]any{"tag": "plain_text", "content": title},
		"template": color,
	}
	if strings.TrimSpace(subtitle) != "" {
		header["subtitle"] = map[string]any{"tag": "plain_text", "content": strings.TrimSpace(subtitle)}
	}

	elements := []map[string]any{
		{"tag": "markdown", "content": FormatForFeishu(bodyMD)},
	}
	if approval != nil && approval.ApprovalID != "" {
		elements = append(elements, map[string]any{
			"tag":                "column_set",
			"flex_mode":          "none",
			"horizontal_spacing": "8px",
			"columns": []map[string]any{
				{
					"tag":   "column",
					"width": "auto",
					"elements": []map[string]any{{
						"tag":  "button",
						"type": "primary",
						"text": map[string]any{"tag": "plain_text", "content": "Approve Tool"},
						"behaviors": []map[string]any{{
							"type": "callback",
							"value": map[string]any{
								"action":      "reins_approve",
								"approval_id": approval.ApprovalID,
								"approved":    true,
							},
						}},
					}},
				},
				{
					"tag":   "column",
					"width": "auto",
					"elements": []map[string]any{{
						"tag":  "button",
						"type": "danger",
						"text": map[string]any{"tag": "plain_text", "content": "Deny"},
						"behaviors": []map[string]any{{
							"type": "callback",
							"value": map[string]any{
								"action":      "reins_approve",
								"approval_id": approval.ApprovalID,
								"approved":    false,
							},
						}},
					}},
				},
			},
		})
	}
	if strings.TrimSpace(footer) != "" {
		elements = append(elements, map[string]any{"tag": "hr"})
		elements = append(elements, map[string]any{
			"tag":       "markdown",
			"text_size": "notation",
			"content":   strings.TrimSpace(footer),
		})
	}

	return map[string]any{
		"schema": "2.0",
		"config": map[string]any{"wide_screen_mode": true, "update_multi": true},
		"header": header,
		"body": map[string]any{
			"direction": "vertical",
			"padding":   "12px 12px 12px 12px",
			"elements":  elements,
		},
	}
}

// Client wraps Feishu OpenAPI tenant token caching, Card 2.0 replies, PATCH updates, and living doc appends.
type Client struct {
	AppID     string
	AppSecret string

	mu        sync.Mutex
	token     string
	expiresAt time.Time
	http      *http.Client
}

func NewClient(appID, appSecret string) *Client {
	return &Client{
		AppID:     appID,
		AppSecret: appSecret,
		http:      &http.Client{Timeout: 12 * time.Second},
	}
}

func (c *Client) TenantToken(ctx context.Context) (string, error) {
	c.mu.Lock()
	if c.token != "" && time.Now().Before(c.expiresAt) {
		tok := c.token
		c.mu.Unlock()
		return tok, nil
	}
	c.mu.Unlock()

	body, _ := json.Marshal(map[string]string{
		"app_id":     c.AppID,
		"app_secret": c.AppSecret,
	})
	req, _ := http.NewRequestWithContext(ctx, http.MethodPost,
		"https://open.feishu.cn/open-apis/auth/v3/tenant_access_token/internal", bytes.NewReader(body))
	req.Header.Set("Content-Type", "application/json")
	resp, err := c.http.Do(req)
	if err != nil {
		return "", err
	}
	defer resp.Body.Close()
	raw, _ := io.ReadAll(io.LimitReader(resp.Body, 1<<20))
	var out struct {
		Code              int    `json:"code"`
		Msg               string `json:"msg"`
		TenantAccessToken string `json:"tenant_access_token"`
		Expire            int    `json:"expire"`
	}
	if err := json.Unmarshal(raw, &out); err != nil {
		return "", err
	}
	if out.Code != 0 || out.TenantAccessToken == "" {
		return "", fmt.Errorf("feishu auth error (%d): %s", out.Code, out.Msg)
	}
	ttl := time.Duration(max(60, out.Expire-120)) * time.Second
	c.mu.Lock()
	c.token = out.TenantAccessToken
	c.expiresAt = time.Now().Add(ttl)
	c.mu.Unlock()
	return out.TenantAccessToken, nil
}

// ReplyCard sends a Card 2.0 reply to a message_id (or sends to chat_id if replyToMsgID is empty).
func (c *Client) ReplyCard(ctx context.Context, replyToMsgID, chatID string, card map[string]any) (string, error) {
	tok, err := c.TenantToken(ctx)
	if err != nil {
		return "", err
	}
	cardJSON, _ := json.Marshal(card)
	var url string
	var payload map[string]any
	if replyToMsgID != "" {
		url = fmt.Sprintf("https://open.feishu.cn/open-apis/im/v1/messages/%s/reply", replyToMsgID)
		payload = map[string]any{"msg_type": "interactive", "content": string(cardJSON)}
	} else {
		url = "https://open.feishu.cn/open-apis/im/v1/messages?receive_id_type=chat_id"
		payload = map[string]any{"receive_id": chatID, "msg_type": "interactive", "content": string(cardJSON)}
	}
	b, _ := json.Marshal(payload)
	req, _ := http.NewRequestWithContext(ctx, http.MethodPost, url, bytes.NewReader(b))
	req.Header.Set("Authorization", "Bearer "+tok)
	req.Header.Set("Content-Type", "application/json; charset=utf-8")
	resp, err := c.http.Do(req)
	if err != nil {
		return "", err
	}
	defer resp.Body.Close()
	raw, _ := io.ReadAll(io.LimitReader(resp.Body, 1<<20))
	var res struct {
		Code int    `json:"code"`
		Msg  string `json:"msg"`
		Data struct {
			MessageID string `json:"message_id"`
		} `json:"data"`
	}
	if json.Unmarshal(raw, &res) == nil && res.Code != 0 {
		return "", fmt.Errorf("feishu reply (%d): %s", res.Code, res.Msg)
	}
	return res.Data.MessageID, nil
}

// PatchCard updates an existing interactive card in place.
func (c *Client) PatchCard(ctx context.Context, messageID string, card map[string]any) error {
	tok, err := c.TenantToken(ctx)
	if err != nil {
		return err
	}
	cardJSON, _ := json.Marshal(card)
	b, _ := json.Marshal(map[string]any{"content": string(cardJSON)})
	req, _ := http.NewRequestWithContext(ctx, http.MethodPatch,
		fmt.Sprintf("https://open.feishu.cn/open-apis/im/v1/messages/%s", messageID), bytes.NewReader(b))
	req.Header.Set("Authorization", "Bearer "+tok)
	req.Header.Set("Content-Type", "application/json; charset=utf-8")
	resp, err := c.http.Do(req)
	if err != nil {
		return err
	}
	defer resp.Body.Close()
	return nil
}

// AppendLivingDoc appends a markdown summary block to a Feishu Docx document.
func (c *Client) AppendLivingDoc(ctx context.Context, docToken, title, markdownBody string) error {
	if strings.TrimSpace(docToken) == "" {
		return nil
	}
	tok, err := c.TenantToken(ctx)
	if err != nil {
		return err
	}
	content := fmt.Sprintf("[%s] %s\n%s", time.Now().Format("2006-01-02 15:04"), title, FormatForFeishu(markdownBody))
	if len([]rune(content)) > 1800 {
		content = string([]rune(content)[:1800]) + "..."
	}
	payload := map[string]any{
		"index": -1,
		"children": []map[string]any{{
			"block_type": 2,
			"text": map[string]any{
				"elements": []map[string]any{{
					"text_run": map[string]any{"content": content},
				}},
			},
		}},
	}
	b, _ := json.Marshal(payload)
	url := fmt.Sprintf("https://open.feishu.cn/open-apis/docx/v1/documents/%s/blocks/%s/children", docToken, docToken)
	req, _ := http.NewRequestWithContext(ctx, http.MethodPost, url, bytes.NewReader(b))
	req.Header.Set("Authorization", "Bearer "+tok)
	req.Header.Set("Content-Type", "application/json; charset=utf-8")
	resp, err := c.http.Do(req)
	if err != nil {
		return err
	}
	defer resp.Body.Close()
	return nil
}
