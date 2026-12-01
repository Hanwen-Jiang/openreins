package entry

import (
	"context"
	"encoding/json"
	"fmt"
	"strings"
	"sync"

	"github.com/Hanwen-Jiang/openreins/internal/entry/feishu"
	"github.com/Hanwen-Jiang/openreins/internal/harness"
	"github.com/Hanwen-Jiang/openreins/internal/protocol"
)

// HostEntryController manages host-side entry dispatch, HITL Feishu callbacks, and opt-in Feishu WS loops.
type HostEntryController struct {
	harnessMgr *harness.Manager
	sessions   *feishu.SessionStore

	mu      sync.Mutex
	wsLoops map[string]context.CancelFunc
}

func NewHostEntryController(hm *harness.Manager, sessionStorePath string) *HostEntryController {
	return &HostEntryController{
		harnessMgr: hm,
		sessions:   feishu.NewSessionStore(sessionStorePath),
		wsLoops:    make(map[string]context.CancelFunc),
	}
}

func (c *HostEntryController) Close() {
	c.mu.Lock()
	for id, cancel := range c.wsLoops {
		cancel()
		delete(c.wsLoops, id)
	}
	c.mu.Unlock()
}

// HandleRPC registers entry.dispatch, entry.card_action, and entry.sync on agent.Daemon.
func (c *HostEntryController) HandleRPC(ctx context.Context, method string, params json.RawMessage) (any, *protocol.RPCError, bool) {
	switch method {
	case "entry.dispatch":
		var req struct {
			Connection Connection `json:"connection"`
			Trigger    Trigger    `json:"trigger"`
			RawEvent   any        `json:"raw_event,omitempty"`
		}
		if err := json.Unmarshal(params, &req); err != nil {
			return nil, protocol.NewRPCError(protocol.CodeInvalidParams, err.Error()), true
		}
		res, err := c.dispatchToHarness(ctx, req.Connection, req.Trigger)
		if err != nil {
			return nil, protocol.NewRPCError(protocol.CodeHarnessError, err.Error()), true
		}
		return res, nil, true

	case "entry.card_action":
		var req struct {
			ApprovalID string `json:"approval_id"`
			Approved   bool   `json:"approved"`
			Note       string `json:"note"`
		}
		if err := json.Unmarshal(params, &req); err != nil || req.ApprovalID == "" {
			return nil, protocol.NewRPCError(protocol.CodeInvalidParams, "approval_id required"), true
		}
		prompt, resolved := c.harnessMgr.Broker().Resolve(req.ApprovalID, req.Approved, req.Note)
		return map[string]any{"resolved": resolved, "tool_name": prompt.ToolName, "approved": req.Approved}, nil, true

	case "entry.feishu_ws_sync":
		// Explicitly starts or stops an opt-in Feishu WS connection using credentials from the user's Entry Connection.
		var req struct {
			ConnectionID string `json:"connection_id"`
			Enabled      bool   `json:"enabled"`
			AppID        string `json:"app_id"`
			AppSecret    string `json:"app_secret"`
			RootID       string `json:"root_id"`
			Scope        string `json:"scope"`
			Harness      string `json:"harness"`
			Model        string `json:"model"`
			AllowedChats string `json:"allowed_chats"`
			LivingDoc    string `json:"living_doc_token"`
		}
		if err := json.Unmarshal(params, &req); err != nil || req.ConnectionID == "" {
			return nil, protocol.NewRPCError(protocol.CodeInvalidParams, "connection_id required"), true
		}
		c.syncFeishuWS(req.ConnectionID, req.Enabled, req.AppID, req.AppSecret, req.RootID, req.Scope, req.Harness, req.Model, req.AllowedChats, req.LivingDoc)
		return map[string]any{"ok": true, "running": req.Enabled && req.AppID != "" && req.AppSecret != ""}, nil, true
	}
	return nil, nil, false
}

func (c *HostEntryController) dispatchToHarness(ctx context.Context, conn Connection, trig Trigger) (map[string]any, error) {
	harnessID := conn.Harness
	if harnessID == "" {
		harnessID = "antigravity"
	}
	prompt := trig.Instruction
	if prompt == "" {
		prompt = trig.Materials
	}
	run, err := c.harnessMgr.StartRun(ctx, harness.RunRequest{
		Harness:   harnessID,
		Scope:     conn.Scope,
		RootID:    conn.RootID,
		SessionID: trig.SessionID,
		Prompt:    prompt,
		Model:     conn.Model,
	})
	if err != nil {
		return nil, err
	}
	return map[string]any{
		"run_id":     run.RunID,
		"session_id": run.SessionID,
		"harness":    run.Harness,
		"status":     run.Status,
	}, nil
}

func (c *HostEntryController) syncFeishuWS(connID string, enabled bool, appID, appSecret, rootID, scopeName, defaultHarness, model, allowedChats, livingDoc string) {
	c.mu.Lock()
	if cancel, ok := c.wsLoops[connID]; ok {
		cancel()
		delete(c.wsLoops, connID)
	}
	if !enabled || strings.TrimSpace(appID) == "" || strings.TrimSpace(appSecret) == "" {
		c.mu.Unlock()
		return
	}
	wctx, cancel := context.WithCancel(context.Background())
	c.wsLoops[connID] = cancel
	c.mu.Unlock()

	var chatAllow map[string]bool
	if strings.TrimSpace(allowedChats) != "" {
		chatAllow = make(map[string]bool)
		for _, item := range strings.Split(allowedChats, ",") {
			if id := strings.TrimSpace(item); id != "" {
				chatAllow[id] = true
			}
		}
	}

	client := feishu.NewClient(appID, appSecret)
	go func() {
		_ = feishu.RunWSClient(wctx, appID, appSecret, func(hctx context.Context, msgType string, payload []byte) ([]byte, error) {
			return c.handleFeishuWSPayload(hctx, client, rootID, scopeName, defaultHarness, model, chatAllow, livingDoc, msgType, payload)
		})
	}()
}

func (c *HostEntryController) handleFeishuWSPayload(
	ctx context.Context,
	client *feishu.Client,
	defaultRootID, defaultScope, defaultHarness, defaultModel string,
	chatAllow map[string]bool,
	livingDoc string,
	msgType string,
	payload []byte,
) ([]byte, error) {
	var ev struct {
		Header struct {
			EventType string `json:"event_type"`
		} `json:"header"`
		Event struct {
			Message struct {
				MessageID string `json:"message_id"`
				ParentID  string `json:"parent_id"`
				RootID    string `json:"root_id"`
				ThreadID  string `json:"thread_id"`
				ChatID    string `json:"chat_id"`
				ChatType  string `json:"chat_type"`
				Content   string `json:"content"`
				Mentions  []any  `json:"mentions"`
			} `json:"message"`
			Action struct {
				Value map[string]any `json:"value"`
			} `json:"action"`
		} `json:"event"`
	}
	if err := json.Unmarshal(payload, &ev); err != nil {
		return nil, err
	}

	if ev.Header.EventType == "card.action.trigger" || msgType == "card" {
		val := ev.Event.Action.Value
		if aid, _ := val["approval_id"].(string); aid != "" {
			approved, _ := val["approved"].(bool)
			prompt, ok := c.harnessMgr.Broker().Resolve(aid, approved, "via Feishu Card 2.0")
			label := "Denied"
			color := "red"
			if approved {
				label = "Approved"
				color = "green"
			}
			card := feishu.BuildCardV2(
				fmt.Sprintf("Tool %s: %s", label, prompt.ToolName),
				"OpenReins HITL",
				fmt.Sprintf("Approval `%s` marked **%s** (resolved=%v).", aid, label, ok),
				"OpenReins Remote Console",
				color,
				nil,
			)
			return json.Marshal(map[string]any{"card": map[string]any{"type": "raw", "data": card}})
		}
		return []byte(`{}`), nil
	}

	if ev.Header.EventType != "im.message.receive_v1" {
		return []byte(`{}`), nil
	}

	msg := ev.Event.Message
	if len(chatAllow) > 0 && !chatAllow[msg.ChatID] {
		return []byte(`{}`), nil
	}
	var contentObj struct {
		Text string `json:"text"`
	}
	_ = json.Unmarshal([]byte(msg.Content), &contentObj)
	addressed := msg.ChatType == "p2p" || len(msg.Mentions) > 0 || strings.Contains(contentObj.Text, "@_user_")

	var quotedPtr *feishu.SessionBinding
	if q, ok := c.sessions.Lookup(msg.ParentID, msg.RootID, msg.ThreadID); ok {
		quotedPtr = &q
	}
	prefs := c.sessions.GetPrefs(msg.ChatID)
	effHarness := defaultHarness
	if prefs.Harness != "" {
		effHarness = prefs.Harness
	}
	effRoot := defaultRootID
	if prefs.RootID != "" {
		effRoot = prefs.RootID
	}

	plan := feishu.ParseMessage(contentObj.Text, quotedPtr, effHarness, addressed)
	if plan == nil {
		return []byte(`{}`), nil
	}

	switch plan.Action {
	case "help":
		card := feishu.BuildCardV2(
			"OpenReins Remote Console",
			"Slash Commands & Continuation",
			"- `/reins hosts` — Host & GPU telemetry\n- `/reins roots` · `/reins cd <root>` — Workspace roots\n- `/reins use <harness>` — Switch harness (`antigravity`, `claude-code`, `codex`, `dsh`, `opencode`, `codebuddy`)\n- `/reins sessions` — Numbered `#1..#N` sessions\n- `/reins handoff <harness> <task>` — 1-click Handoff\n- Reply to any card to continue that session, or `#1 <task>`",
			"OpenReins v1",
			"blue",
			nil,
		)
		_, _ = client.ReplyCard(ctx, msg.MessageID, msg.ChatID, card)
		return []byte(`{}`), nil

	case "use":
		c.sessions.UpdatePrefs(msg.ChatID, func(p *feishu.ChatPrefs) { p.Harness = plan.Harness })
		card := feishu.BuildCardV2("Harness Switched", msg.ChatID, fmt.Sprintf("Default harness for this chat set to `%s`.", plan.Harness), "", "green", nil)
		_, _ = client.ReplyCard(ctx, msg.MessageID, msg.ChatID, card)
		return []byte(`{}`), nil

	case "cd":
		c.sessions.UpdatePrefs(msg.ChatID, func(p *feishu.ChatPrefs) { p.RootID = plan.TargetRoot })
		card := feishu.BuildCardV2("Workspace Root Switched", msg.ChatID, fmt.Sprintf("Default root set to `%s`.", plan.TargetRoot), "", "green", nil)
		_, _ = client.ReplyCard(ctx, msg.MessageID, msg.ChatID, card)
		return []byte(`{}`), nil

	case "sessions":
		items, _ := c.harnessMgr.ListSessions(ctx, plan.Harness, 8)
		var lines []string
		var cache []feishu.SessionBinding
		for i, s := range items {
			lines = append(lines, fmt.Sprintf("%d. `%s` `[%s]` **#%s** · %s", i+1, s.Harness, s.Scope, truncateID(s.ID), s.Title))
			cache = append(cache, feishu.SessionBinding{Harness: s.Harness, Scope: s.Scope, SessionID: s.ID, Title: s.Title})
		}
		c.sessions.SetListCache(msg.ChatID, cache)
		if len(lines) == 0 {
			lines = []string{"No discovered sessions yet."}
		}
		card := feishu.BuildCardV2("Recent Harness Sessions", "Reply with `#1 <instruction>`", strings.Join(lines, "\n"), "OpenReins", "blue", nil)
		_, _ = client.ReplyCard(ctx, msg.MessageID, msg.ChatID, card)
		return []byte(`{}`), nil

	case "run":
		sid := plan.TargetSession
		hName := plan.Harness
		scName := defaultScope
		if plan.Mode == "continue_index" {
			if b, ok := c.sessions.LookupIndex(msg.ChatID, plan.TargetIndex); ok {
				sid = b.SessionID
				hName = b.Harness
				scName = b.Scope
			}
		}
		run, err := c.harnessMgr.StartRun(ctx, harness.RunRequest{
			Harness:   hName,
			Scope:     scName,
			RootID:    effRoot,
			SessionID: sid,
			Prompt:    plan.Instruction,
			Model:     defaultModel,
		})
		if err != nil {
			card := feishu.BuildCardV2("Run Failed", hName, err.Error(), "", "red", nil)
			_, _ = client.ReplyCard(ctx, msg.MessageID, msg.ChatID, card)
			return []byte(`{}`), nil
		}
		ackCard := feishu.BuildCardV2(
			"Accepted · "+hName,
			fmt.Sprintf("Run %s · Session #%s", run.RunID, truncateID(run.SessionID)),
			fmt.Sprintf("**Prompt**: %s", plan.Instruction),
			"Reply to this card to continue the same session",
			"blue",
			nil,
		)
		replyMID, _ := client.ReplyCard(ctx, msg.MessageID, msg.ChatID, ackCard)
		c.sessions.Bind(feishu.SessionBinding{
			Harness:   hName,
			Scope:     run.Scope,
			SessionID: run.SessionID,
			RootID:    effRoot,
		}, []string{msg.MessageID, replyMID}, msg.ThreadID, msg.RootID, msg.ChatID)

		if livingDoc != "" {
			_ = client.AppendLivingDoc(ctx, livingDoc, hName+" · "+truncateID(run.SessionID), plan.Instruction)
		}
	}
	return []byte(`{}`), nil
}

func truncateID(id string) string {
	if len(id) <= 8 {
		return id
	}
	return id[:8]
}
