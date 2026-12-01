package entry

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"log"
	"path/filepath"
	"strings"
	"sync"
	"time"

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

	seenMu  sync.Mutex
	seenIDs map[string]time.Time
}

func NewHostEntryController(hm *harness.Manager, sessionStorePath string) *HostEntryController {
	return &HostEntryController{
		harnessMgr: hm,
		sessions:   feishu.NewSessionStore(sessionStorePath),
		wsLoops:    make(map[string]context.CancelFunc),
		seenIDs:    make(map[string]time.Time),
	}
}

func (c *HostEntryController) markSeen(id string) bool {
	if id == "" {
		return true
	}
	now := time.Now()
	c.seenMu.Lock()
	defer c.seenMu.Unlock()
	if exp, ok := c.seenIDs[id]; ok && now.Before(exp) {
		return false
	}
	if len(c.seenIDs) > 512 {
		for k, exp := range c.seenIDs {
			if !now.Before(exp) {
				delete(c.seenIDs, k)
			}
		}
	}
	c.seenIDs[id] = now.Add(10 * time.Minute)
	return true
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

	log.Printf("feishu ws: starting outbound loop conn=%s harness=%s root=%s", connID, defaultHarness, rootID)
	client := feishu.NewClient(appID, appSecret)
	go func() {
		err := feishu.RunWSClient(wctx, appID, appSecret, func(hctx context.Context, msgType string, payload []byte) ([]byte, error) {
			return c.handleFeishuWSPayload(hctx, client, rootID, scopeName, defaultHarness, model, chatAllow, livingDoc, msgType, payload)
		})
		if err != nil && !errors.Is(err, context.Canceled) {
			log.Printf("feishu ws: stopped conn=%s err=%v", connID, err)
		}
	}()
}

type feishuIncomingMessage struct {
	MessageID string `json:"message_id"`
	ParentID  string `json:"parent_id"`
	RootID    string `json:"root_id"`
	ThreadID  string `json:"thread_id"`
	ChatID    string `json:"chat_id"`
	ChatType  string `json:"chat_type"`
	Content   string `json:"content"`
	Mentions  []any  `json:"mentions"`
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
		EventType string `json:"event_type"`
		Header    struct {
			EventID   string `json:"event_id"`
			EventType string `json:"event_type"`
		} `json:"header"`
		Action struct {
			Value map[string]any `json:"value"`
		} `json:"action"`
		Context struct {
			OpenChatID    string `json:"open_chat_id"`
			OpenMessageID string `json:"open_message_id"`
		} `json:"context"`
		Event struct {
			Message feishuIncomingMessage `json:"message"`
			Action  struct {
				Value map[string]any `json:"value"`
			} `json:"action"`
			Context struct {
				OpenChatID    string `json:"open_chat_id"`
				OpenMessageID string `json:"open_message_id"`
			} `json:"context"`
		} `json:"event"`
	}
	if err := json.Unmarshal(payload, &ev); err != nil {
		return nil, err
	}

	eventType := firstString(ev.Header.EventType, ev.EventType)
	if eventType == "card.action.trigger" || msgType == "card" {
		val := ev.Event.Action.Value
		if len(val) == 0 {
			val = ev.Action.Value
		}
		actionName, _ := val["action"].(string)
		valChatID, _ := val["chat_id"].(string)
		chatID := firstString(valChatID, ev.Event.Context.OpenChatID, ev.Context.OpenChatID)

		switch actionName {
		case "reins_select_model":
			targetHarness, _ := val["harness"].(string)
			chosenModel, _ := val["model"].(string)
			chosenEffort, _ := val["effort"].(string)
			if chatID != "" {
				c.sessions.UpdatePrefs(chatID, func(p *feishu.ChatPrefs) {
					if targetHarness != "" {
						p.Harness = targetHarness
					}
					p.Model = chosenModel
					if chosenEffort != "" {
						p.Effort = chosenEffort
					}
				})
			}
			label := chosenModel
			if label == "" {
				label = "Default (Profile)"
			}
			if chosenEffort != "" {
				label += " · " + chosenEffort
			}
			card := feishu.BuildCardV2("Model Updated", targetHarness, fmt.Sprintf("Active model for this chat switched to **`%s`**.", label), "Send any prompt or `/reins models` to switch again", "green", nil)
			return json.Marshal(map[string]any{
				"toast": map[string]any{"type": "success", "content": "Model switched to " + label},
				"card":  map[string]any{"type": "raw", "data": card},
			})

		case "reins_select_mode":
			chosenMode, _ := val["mode"].(string)
			if chatID != "" {
				c.sessions.UpdatePrefs(chatID, func(p *feishu.ChatPrefs) { p.PermissionMode = chosenMode })
			}
			card := feishu.BuildCardV2("Permission Mode Updated", chosenMode, fmt.Sprintf("Execution mode for this chat set to **`%s`**.", chosenMode), "OpenReins Remote Console", "green", nil)
			return json.Marshal(map[string]any{
				"toast": map[string]any{"type": "success", "content": "Mode set to " + chosenMode},
				"card":  map[string]any{"type": "raw", "data": card},
			})
		}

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
			return json.Marshal(map[string]any{
				"toast": map[string]any{"type": "success", "content": fmt.Sprintf("Tool %s", label)},
				"card":  map[string]any{"type": "raw", "data": card},
			})
		}
		return nil, nil
	}

	if eventType != "im.message.receive_v1" {
		return nil, nil
	}

	msg := ev.Event.Message
	if len(chatAllow) > 0 && !chatAllow[msg.ChatID] {
		return nil, nil
	}
	dedupKey := firstString(msg.MessageID, ev.Header.EventID)
	if !c.markSeen(dedupKey) {
		return nil, nil
	}

	// Acknowledge immediately (<3s limit) and run dispatch/API replies asynchronously
	go func() {
		mctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
		defer cancel()
		c.processFeishuMessage(mctx, client, defaultRootID, defaultScope, defaultHarness, defaultModel, livingDoc, msg)
	}()
	return nil, nil
}

func (c *HostEntryController) processFeishuMessage(
	ctx context.Context,
	client *feishu.Client,
	defaultRootID, defaultScope, defaultHarness, defaultModel, livingDoc string,
	msg feishuIncomingMessage,
) {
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

	effModel := defaultModel
	if prefs.Model != "" {
		effModel = prefs.Model
	}
	effEffort := prefs.Effort
	effPerm := prefs.PermissionMode

	plan := feishu.ParseMessage(contentObj.Text, quotedPtr, effHarness, addressed)
	if plan == nil {
		return
	}

	replyAndLog := func(card map[string]any) string {
		mid, rerr := client.ReplyCard(ctx, msg.MessageID, msg.ChatID, card)
		if rerr != nil {
			log.Printf("feishu ws: reply card err=%v", rerr)
		}
		return mid
	}

	switch plan.Action {
	case "help":
		replyAndLog(c.buildHelpCard(effHarness, effRoot, effModel, effEffort, effPerm))
		return

	case "hosts":
		card := feishu.BuildCardV2("Host & GPU Telemetry", "OpenReins Workstation", c.buildHostsMarkdown(), "OpenReins Remote Console", "blue", nil)
		replyAndLog(card)
		return

	case "roots":
		card := feishu.BuildCardV2("Workspace Roots", "Switch with `/reins cd <root_id>`", c.buildRootsMarkdown(effRoot), "OpenReins Remote Console", "blue", nil)
		replyAndLog(card)
		return

	case "use":
		targetH := plan.Harness
		if targetH == "" {
			targetH = defaultHarness
		}
		c.sessions.UpdatePrefs(msg.ChatID, func(p *feishu.ChatPrefs) {
			if p.Harness != targetH {
				p.Model = ""
				p.Effort = ""
				p.PermissionMode = ""
			}
			p.Harness = targetH
		})
		replyAndLog(feishu.BuildCardV2("Harness Switched", msg.ChatID, fmt.Sprintf("Default harness set to **`%s`**.\nUse `/reins models` to view or pick its models.", targetH), "OpenReins", "green", nil))
		return

	case "cd":
		c.sessions.UpdatePrefs(msg.ChatID, func(p *feishu.ChatPrefs) { p.RootID = plan.TargetRoot })
		replyAndLog(feishu.BuildCardV2("Workspace Root Switched", msg.ChatID, fmt.Sprintf("Default root set to `%s`.", plan.TargetRoot), "OpenReins", "green", nil))
		return

	case "clear":
		c.sessions.ClearChatLast(msg.ChatID)
		replyAndLog(feishu.BuildCardV2("Context Reset", msg.ChatID, "Cleared cached session pointer for this chat. Your next message will open a fresh conversation (unless you quote-reply a specific card).", "OpenReins", "blue", nil))
		return

	case "models":
		targetH := effHarness
		if plan.Harness != "" {
			targetH = plan.Harness
		}
		card, ids := c.buildModelsCard(msg.ChatID, targetH, effModel, effEffort)
		c.sessions.SetModelCache(msg.ChatID, ids)
		replyAndLog(card)
		return

	case "model":
		chosen := strings.TrimSpace(plan.Model)
		if plan.TargetIndex > 0 {
			mid, ok := c.sessions.LookupModelIndex(msg.ChatID, plan.TargetIndex)
			if !ok {
				replyAndLog(feishu.BuildCardV2("Model Not Found", effHarness, fmt.Sprintf("Model index `#%d` is not cached. Run `/reins models` first.", plan.TargetIndex), "", "orange", nil))
				return
			}
			chosen = mid
		}
		if strings.EqualFold(chosen, "reset") || strings.EqualFold(chosen, "default") || strings.EqualFold(chosen, "auto") {
			chosen = ""
		}
		c.sessions.UpdatePrefs(msg.ChatID, func(p *feishu.ChatPrefs) {
			p.Model = chosen
			if chosen == "" && plan.Effort == "" {
				p.Effort = ""
			} else if plan.Effort != "" {
				p.Effort = plan.Effort
			}
		})
		disp := chosen
		if disp == "" {
			disp = "Default (Harness Profile)"
		}
		if plan.Effort != "" {
			disp += " · effort=" + plan.Effort
		}
		replyAndLog(feishu.BuildCardV2("Model Updated", effHarness, fmt.Sprintf("Active model for this chat set to **`%s`**.", disp), "OpenReins", "green", nil))
		return

	case "mode":
		if strings.TrimSpace(plan.PermissionMode) == "" {
			replyAndLog(c.buildModesCard(msg.ChatID, effHarness, effPerm))
			return
		}
		chosenMode := plan.PermissionMode
		if chosenMode == "reset" {
			chosenMode = ""
		}
		c.sessions.UpdatePrefs(msg.ChatID, func(p *feishu.ChatPrefs) { p.PermissionMode = chosenMode })
		disp := chosenMode
		if disp == "" {
			disp = "Harness Default"
		}
		replyAndLog(feishu.BuildCardV2("Permission Mode Updated", effHarness, fmt.Sprintf("Execution mode for this chat set to **`%s`**.", disp), "OpenReins", "green", nil))
		return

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
		replyAndLog(feishu.BuildCardV2("Recent Harness Sessions", "Reply with `#1 <instruction>`", strings.Join(lines, "\n"), "OpenReins", "blue", nil))
		return

	case "handoff":
		src := quotedPtr
		if src == nil {
			if last, ok := c.sessions.LastSession(msg.ChatID); ok {
				src = &last
			}
		}
		if src == nil || src.SessionID == "" {
			replyAndLog(feishu.BuildCardV2("Handoff Needs Source Session", effHarness, "Quote-reply any OpenReins session card (or run a session in this chat first), then type `/reins handoff <harness> <task>`.", "", "orange", nil))
			return
		}
		run, err := c.harnessMgr.Handoff(ctx, harness.HandoffRequest{
			SourceHarness:   src.Harness,
			SourceSessionID: src.SessionID,
			SourceScope:     src.Scope,
			TargetHarness:   plan.TargetHarness,
			TargetScope:     defaultScope,
			RootID:          effRoot,
			Mode:            "continue",
			Instruction:     plan.Instruction,
			Model:           effModel,
		})
		if err != nil {
			replyAndLog(feishu.BuildCardV2("Handoff Failed", plan.TargetHarness, err.Error(), "", "red", nil))
			return
		}
		ackCard := feishu.BuildCardV2(
			fmt.Sprintf("Handoff · %s -> %s", src.Harness, run.Harness),
			fmt.Sprintf("Run %s · Session #%s", run.RunID, truncateID(run.SessionID)),
			fmt.Sprintf("**Prompt**: %s\n\n_Streaming response…_", plan.Instruction),
			"Reply to this card to continue the handed-off session",
			"blue",
			nil,
		)
		replyMID := replyAndLog(ackCard)
		binding := feishu.SessionBinding{Harness: run.Harness, Scope: run.Scope, SessionID: run.SessionID, RootID: effRoot, Model: effModel}
		c.sessions.Bind(binding, []string{msg.MessageID, replyMID}, msg.ThreadID, msg.RootID, msg.ChatID)
		go c.watchRunToFeishu(client, binding, msg.ChatID, replyMID, msg.ThreadID, msg.RootID, livingDoc, plan.Instruction, run)
		return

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
		} else if plan.Mode == "continue_last" {
			if b, ok := c.sessions.LastSession(msg.ChatID); ok {
				sid = b.SessionID
				hName = b.Harness
				scName = b.Scope
			}
		}
		var atts []harness.PromptAttachment
		for _, rel := range plan.Mentions {
			atts = append(atts, harness.PromptAttachment{Name: filepath.Base(rel), RelPath: rel})
		}
		runModel := effModel
		if hName != effHarness && prefs.Model != "" {
			// Do not leak another harness's per-chat model override into a one-off @harness or /harness call.
			runModel = ""
		}
		run, err := c.harnessMgr.StartRun(ctx, harness.RunRequest{
			Harness:        hName,
			Scope:          scName,
			RootID:         effRoot,
			SessionID:      sid,
			Prompt:         plan.Instruction,
			Model:          runModel,
			Effort:         effEffort,
			PermissionMode: effPerm,
			Attachments:    atts,
		})
		if err != nil {
			replyAndLog(feishu.BuildCardV2("Run Failed", hName, err.Error(), "", "red", nil))
			return
		}
		sub := fmt.Sprintf("Run %s · Session #%s", run.RunID, truncateID(run.SessionID))
		if runModel != "" {
			sub += " · " + runModel
		}
		ackCard := feishu.BuildCardV2(
			"Running · "+hName,
			sub,
			fmt.Sprintf("**Prompt**: %s\n\n_Waiting for agent response…_", plan.Instruction),
			"Reply to this card to continue the same session",
			"blue",
			nil,
		)
		replyMID := replyAndLog(ackCard)
		binding := feishu.SessionBinding{
			Harness:   hName,
			Scope:     run.Scope,
			SessionID: run.SessionID,
			RootID:    effRoot,
			Model:     runModel,
		}
		c.sessions.Bind(binding, []string{msg.MessageID, replyMID}, msg.ThreadID, msg.RootID, msg.ChatID)
		go c.watchRunToFeishu(client, binding, msg.ChatID, replyMID, msg.ThreadID, msg.RootID, livingDoc, plan.Instruction, run)
	}
}

func (c *HostEntryController) watchRunToFeishu(
	client *feishu.Client,
	binding feishu.SessionBinding,
	chatID, replyMID, threadID, rootID, livingDoc, promptText string,
	run *harness.ActiveRun,
) {
	wctx, cancel := context.WithTimeout(context.Background(), 20*time.Minute)
	defer cancel()

	ch := make(chan harness.LiveEvent, 256)
	unsub := c.harnessMgr.SubscribeRun(run.RunID, func(ev harness.LiveEvent) {
		select {
		case ch <- ev:
		default:
		}
	})
	defer unsub()

	var textBuf strings.Builder
	var errMsgs []string
	toolCount := 0
	seenApproval := make(map[string]bool)
	seenTextIdx := make(map[int]bool)
	lastStatus := run.Status
	lastPatch := time.Time{}

	buildProgressCard := func(title, color, bodyMD string) map[string]any {
		sub := fmt.Sprintf("Run %s · Session #%s", run.RunID, truncateID(binding.SessionID))
		if binding.Model != "" {
			sub += " · " + binding.Model
		}
		footer := fmt.Sprintf("OpenReins · %s · Tools %d · Reply to continue", binding.Harness, toolCount)
		return feishu.BuildCardV2(title, sub, bodyMD, footer, color, nil)
	}

	ticker := time.NewTicker(2 * time.Second)
	defer ticker.Stop()

	for {
		select {
		case <-wctx.Done():
			if replyMID != "" {
				body := strings.TrimSpace(textBuf.String())
				if body == "" {
					body = "_Run timed out while waiting for completion._"
				} else {
					body += "\n\n_(Stream watcher timed out after 20m)_"
				}
				_ = client.PatchCard(context.Background(), replyMID, buildProgressCard("Timed Out · "+binding.Harness, "orange", body))
			}
			return

		case ev := <-ch:
			if ev.SessionID != "" && ev.SessionID != binding.SessionID {
				binding.SessionID = ev.SessionID
				c.sessions.Bind(binding, []string{replyMID}, threadID, rootID, chatID)
			}
			if ev.Status != "" {
				lastStatus = ev.Status
			}
			switch ev.Event.Kind {
			case "assistant_text":
				if ev.Event.Index == 0 || !seenTextIdx[ev.Event.Index] {
					if ev.Event.Index > 0 {
						seenTextIdx[ev.Event.Index] = true
					}
					if part := strings.TrimSpace(ev.Event.Content); part != "" {
						if textBuf.Len() > 0 {
							textBuf.WriteString("\n\n")
						}
						textBuf.WriteString(part)
					}
				}
			case "tool_call":
				if ev.Event.ToolStatus == "running" || ev.Event.ToolStatus == "" {
					toolCount++
				}
			case "error":
				if msg := strings.TrimSpace(ev.Event.Content); msg != "" {
					errMsgs = append(errMsgs, msg)
				}
			case "approval_request":
				aid := ev.Event.ApprovalID
				if aid != "" && !seenApproval[aid] {
					seenApproval[aid] = true
					args := ev.Event.ToolArgs
					if len([]rune(args)) > 600 {
						args = string([]rune(args)[:600]) + "…"
					}
					body := fmt.Sprintf("Tool **`%s`** requested approval.\n```text\n%s\n```", ev.Event.ToolName, args)
					card := feishu.BuildCardV2(
						"Approval Required · "+ev.Event.ToolName,
						fmt.Sprintf("%s · Session #%s", binding.Harness, truncateID(binding.SessionID)),
						body,
						"Click below to approve or deny",
						"orange",
						&feishu.ApprovalButtons{ApprovalID: aid, ToolName: ev.Event.ToolName},
					)
					_, _ = client.ReplyCard(wctx, replyMID, chatID, card)
				}
			}

			if lastStatus == "completed" || lastStatus == "cancelled" || lastStatus == "error" {
				finalBody := strings.TrimSpace(textBuf.String())
				if len(errMsgs) > 0 {
					errBlock := "```text\n" + strings.Join(errMsgs, "\n") + "\n```"
					if finalBody == "" {
						finalBody = "**Error**\n" + errBlock
					} else {
						finalBody += "\n\n**Error**\n" + errBlock
					}
				}
				if finalBody == "" {
					if lastStatus == "cancelled" {
						finalBody = "_Run cancelled._"
					} else {
						finalBody = "_Run completed with no text output._"
					}
				}
				title := "Completed · " + binding.Harness
				color := "green"
				if lastStatus == "error" || len(errMsgs) > 0 {
					title = "Error · " + binding.Harness
					color = "red"
				} else if lastStatus == "cancelled" {
					title = "Cancelled · " + binding.Harness
					color = "orange"
				}
				chunks := feishu.ChunkMarkdownSafe(finalBody, 3200)
				if replyMID != "" {
					if perr := client.PatchCard(wctx, replyMID, buildProgressCard(title, color, chunks[0])); perr != nil {
						log.Printf("feishu ws: patch card err=%v", perr)
					}
				}
				var extraIDs []string
				for i := 1; i < len(chunks); i++ {
					partTitle := fmt.Sprintf("%s (%d/%d)", title, i+1, len(chunks))
					if mid, rerr := client.ReplyCard(wctx, replyMID, chatID, buildProgressCard(partTitle, color, chunks[i])); rerr == nil && mid != "" {
						extraIDs = append(extraIDs, mid)
					}
				}
				if len(extraIDs) > 0 {
					c.sessions.Bind(binding, extraIDs, threadID, rootID, chatID)
				}
				if livingDoc != "" {
					summary := finalBody
					if len([]rune(summary)) > 800 {
						summary = string([]rune(summary)[:800]) + "\n…"
					}
					_ = client.AppendLivingDoc(wctx, livingDoc, binding.Harness+" · #"+truncateID(binding.SessionID), fmt.Sprintf("Prompt: %s\n\n%s", promptText, summary))
				}
				return
			}

		case <-ticker.C:
			if replyMID != "" && textBuf.Len() > 0 && time.Since(lastPatch) >= 2*time.Second {
				chunks := feishu.ChunkMarkdownSafe(textBuf.String(), 3200)
				_ = client.PatchCard(wctx, replyMID, buildProgressCard("Streaming · "+binding.Harness, "blue", chunks[0]))
				lastPatch = time.Now()
			}
		}
	}
}

func (c *HostEntryController) findCatalog(harnessID string) (harness.HarnessCatalog, bool) {
	for _, cat := range c.harnessMgr.Catalogs() {
		if cat.Harness == harnessID {
			return cat, true
		}
	}
	return harness.HarnessCatalog{}, false
}

func (c *HostEntryController) buildHelpCard(activeHarness, activeRoot, activeModel, activeEffort, activePerm string) map[string]any {
	modelDesc := activeModel
	if modelDesc == "" {
		modelDesc = "default"
	}
	if activeEffort != "" {
		modelDesc += " (" + activeEffort + ")"
	}
	modeDesc := activePerm
	if modeDesc == "" {
		modeDesc = "default"
	}

	var sb strings.Builder
	sb.WriteString(fmt.Sprintf("**Active**: Harness `%s` · Root `%s` · Model `%s` · Mode `%s`\n\n", activeHarness, activeRoot, modelDesc, modeDesc))
	sb.WriteString("**Remote Control Commands**\n")
	sb.WriteString("- `help` / `帮助` / `/reins help` — Show this command card\n")
	sb.WriteString("- `hosts` / `roots` / `/reins cd <root_id>` — Host GPU/RAM status & workspace roots\n")
	sb.WriteString("- `/reins use <harness>` or `@codex` / `@claude` / `@ag` — Switch active harness (or `@codex <task>` for one-off run)\n")
	sb.WriteString("- `models` / `模型` / `/reins models` — Interactive Model Picker card\n")
	sb.WriteString("- `/model <id|#N> [effort]` — Set model & effort (`low`/`medium`/`high`/`xhigh`/`reset`)\n")
	sb.WriteString("- `/mode [perm]` — List or set permission mode (`plan`/`default`/`hitl`/`auto`/`turbo`)\n")
	sb.WriteString("- `sessions` / `/reins sessions` — Recent numbered sessions (`#1 <task>` or quote-reply card)\n")
	sb.WriteString("- `/reins handoff <harness> <task>` — Hand off quoted/last session to another harness\n")
	sb.WriteString("- `clear` / `/clear` / `/new <task>` — Reset continuation pointer or start a fresh session\n")

	if cat, ok := c.findCatalog(activeHarness); ok && len(cat.Actions) > 0 {
		sb.WriteString(fmt.Sprintf("\n**CLI `/` Slash Commands (`%s`)**\n", activeHarness))
		for _, act := range cat.Actions {
			sb.WriteString(fmt.Sprintf("- `%s` — %s\n", act.Command, act.Description))
		}
	}
	sb.WriteString("\n**Workspace `@` Mentions**\n")
	sb.WriteString("- Use `@path/to/file` anywhere in your message (e.g. `explain @internal/entry/runtime.go`) to attach files.\n")
	sb.WriteString("- Prefix with `@codex <task>`, `@claude <task>`, or `@ag <task>` to route directly to that harness.")

	return feishu.BuildCardV2("OpenReins Remote Console", "Commands, Models, /Slash & @Mentions", sb.String(), "OpenReins v1", "blue", nil)
}

func (c *HostEntryController) buildModelsCard(chatID, targetHarness, activeModel, activeEffort string) (map[string]any, []string) {
	cat, ok := c.findCatalog(targetHarness)
	if !ok {
		return feishu.BuildCardV2("Unknown Harness", targetHarness, fmt.Sprintf("No model catalog found for `%s`.", targetHarness), "", "orange", nil), nil
	}

	var ids []string
	seen := make(map[string]bool)
	var buttons []feishu.ChoiceButton
	var sb strings.Builder

	cur := activeModel
	if cur == "" {
		cur = firstString(cat.DefaultModel, "Profile Default")
	}
	sb.WriteString(fmt.Sprintf("**Harness**: `%s` · **Current**: `%s`", targetHarness, cur))
	if activeEffort != "" {
		sb.WriteString(fmt.Sprintf(" (`%s`)", activeEffort))
	}
	sb.WriteString("\n\n")

	addOption := func(id, label, defEffort string, efforts []string) {
		canon := strings.TrimPrefix(id, "orchestrator:")
		if canon == "" || seen[canon] {
			return
		}
		seen[canon] = true
		ids = append(ids, canon)
		idx := len(ids)
		effStr := ""
		if len(efforts) > 0 {
			effStr = " [" + strings.Join(efforts, "/") + "]"
		}
		sb.WriteString(fmt.Sprintf("%d. `%s` — %s%s\n", idx, canon, label, effStr))
		if len(buttons) < 8 {
			btnType := "default"
			if canon == activeModel || id == activeModel {
				btnType = "primary"
			}
			buttons = append(buttons, feishu.ChoiceButton{
				Label: fmt.Sprintf("#%d %s", idx, shortModelLabel(label)),
				Type:  btnType,
				Value: map[string]any{
					"action":  "reins_select_model",
					"chat_id": chatID,
					"harness": targetHarness,
					"model":   canon,
					"effort":  defEffort,
				},
			})
		}
	}

	for _, m := range cat.Models {
		if len(m.Submodels) > 0 {
			for _, sm := range m.Submodels {
				addOption(sm.ID, sm.Label, sm.DefaultEffort, sm.Efforts)
			}
			continue
		}
		if m.ID == "" {
			// Profile default entry
			sb.WriteString("0. `reset` — Default (Harness Profile)\n")
			continue
		}
		addOption(m.ID, m.Label, m.DefaultEffort, m.Efforts)
	}
	if len(ids) == 0 {
		sb.WriteString("_This harness uses its host profile default model._\n")
	}
	sb.WriteString("\nSwitch with button below or `/reins model #1` · `/model <id> [effort]` · `/model reset`")
	return feishu.BuildActionCardV2("Model Picker · "+targetHarness, "Click a button or send `/model #N`", sb.String(), "OpenReins Remote Console", "blue", buttons), ids
}

func (c *HostEntryController) buildModesCard(chatID, targetHarness, activePerm string) map[string]any {
	cat, ok := c.findCatalog(targetHarness)
	if !ok {
		return feishu.BuildCardV2("Unknown Harness", targetHarness, fmt.Sprintf("No permission modes found for `%s`.", targetHarness), "", "orange", nil)
	}
	cur := activePerm
	if cur == "" {
		cur = firstString(cat.DefaultPermission, "default")
	}
	var sb strings.Builder
	var buttons []feishu.ChoiceButton
	sb.WriteString(fmt.Sprintf("**Harness**: `%s` · **Active Mode**: `%s`\n\n", targetHarness, cur))
	for _, p := range cat.Permissions {
		sb.WriteString(fmt.Sprintf("- `%s` (**%s**) — %s\n", p.ID, p.Label, p.Description))
		btnType := "default"
		if p.ID == cur {
			btnType = "primary"
		}
		if len(buttons) < 6 {
			buttons = append(buttons, feishu.ChoiceButton{
				Label: p.Label,
				Type:  btnType,
				Value: map[string]any{
					"action":  "reins_select_mode",
					"chat_id": chatID,
					"mode":    p.ID,
				},
			})
		}
	}
	return feishu.BuildActionCardV2("Permission Mode · "+targetHarness, "Click a button or send `/mode <id>`", sb.String(), "OpenReins Remote Console", "blue", buttons)
}

func (c *HostEntryController) buildHostsMarkdown() string {
	info := c.harnessMgr.HostInfo()
	runs := c.harnessMgr.ActiveRuns()
	var scopeNames []string
	for _, sc := range info.Scopes {
		if sc.Available {
			scopeNames = append(scopeNames, sc.Name)
		} else {
			scopeNames = append(scopeNames, sc.Name+"(down)")
		}
	}
	var harnesses []string
	for _, cat := range c.harnessMgr.Catalogs() {
		harnesses = append(harnesses, cat.Harness)
	}
	var sb strings.Builder
	sb.WriteString(fmt.Sprintf("**Host**: `%s` (`%s/%s`, `v%s`)\n", firstString(info.Name, info.Hostname), info.OS, info.Arch, info.Version))
	sb.WriteString(fmt.Sprintf("**Scopes**: `%s` · **Roots**: `%d`\n", strings.Join(scopeNames, ", "), len(info.Roots)))
	sb.WriteString(fmt.Sprintf("**Harnesses**: `%s`\n", strings.Join(harnesses, ", ")))
	sb.WriteString(fmt.Sprintf("**Active Runs**: `%d`\n", len(runs)))
	for _, r := range runs {
		sb.WriteString(fmt.Sprintf("- `%s` · `%s` `#%s` · status=`%s`\n", r.Harness, r.Scope, truncateID(r.SessionID), r.Status))
	}
	return sb.String()
}

func (c *HostEntryController) buildRootsMarkdown(activeRoot string) string {
	info := c.harnessMgr.HostInfo()
	if len(info.Roots) == 0 {
		return "No workspace roots registered on this host daemon."
	}
	var sb strings.Builder
	for _, r := range info.Roots {
		mark := ""
		if r.ID == activeRoot {
			mark = " *(active)*"
		}
		sb.WriteString(fmt.Sprintf("- `%s` (`%s`)%s — `%s`\n", r.ID, r.Mode, mark, r.Path))
	}
	return sb.String()
}

func firstString(vals ...string) string {
	for _, v := range vals {
		if strings.TrimSpace(v) != "" {
			return strings.TrimSpace(v)
		}
	}
	return ""
}

func shortModelLabel(label string) string {
	s := strings.TrimSpace(label)
	for _, pfx := range []string{"Gemini 4 ", "Gemini ", "Claude ", "GPT-"} {
		if strings.HasPrefix(s, pfx) && len(s) > len(pfx)+2 {
			s = strings.TrimPrefix(s, pfx)
			break
		}
	}
	return s
}

func truncateID(id string) string {
	if len(id) <= 8 {
		return id
	}
	return id[:8]
}
