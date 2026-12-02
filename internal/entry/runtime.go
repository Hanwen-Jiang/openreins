package entry

import (
	"context"
	"encoding/base64"
	"encoding/json"
	"errors"
	"fmt"
	"log"
	"os"
	"path/filepath"
	"sort"
	"strconv"
	"strings"
	"sync"
	"time"

	"github.com/Hanwen-Jiang/openreins/internal/entry/feishu"
	"github.com/Hanwen-Jiang/openreins/internal/harness"
	"github.com/Hanwen-Jiang/openreins/internal/protocol"
)

type pendingChatQuestion struct {
	ApprovalID string
	CardMsgID  string
}

type reviewRecord struct {
	ReviewRunID     string
	ReviewerHarness string
	WriterHarness   string
	WriterSessionID string
	WriterScope     string
	RootID          string
	SubPath         string
	ReviewText      string
}

type activeFeishuWatch struct {
	id         string
	replyMID   string
	cancel     context.CancelFunc
	superseded bool
}

// HostEntryController manages host-side entry dispatch, HITL Feishu callbacks, and opt-in Feishu WS loops.
type HostEntryController struct {
	harnessMgr *harness.Manager
	sessions   *feishu.SessionStore

	mu      sync.Mutex
	wsLoops map[string]context.CancelFunc
	wsSpecs map[string]feishu.CachedWSConfig

	catchUpMu     sync.Mutex
	catchUpWarned map[string]bool

	seenMu  sync.Mutex
	seenIDs map[string]time.Time

	qMu           sync.Mutex
	chatQuestions map[string]pendingChatQuestion

	revMu   sync.Mutex
	reviews map[string]reviewRecord

	watchMu        sync.Mutex
	activeWatchers map[string]*activeFeishuWatch
}

func NewHostEntryController(hm *harness.Manager, sessionStorePath string) *HostEntryController {
	c := &HostEntryController{
		harnessMgr:     hm,
		sessions:       feishu.NewSessionStore(sessionStorePath),
		wsLoops:        make(map[string]context.CancelFunc),
		wsSpecs:        make(map[string]feishu.CachedWSConfig),
		catchUpWarned:  make(map[string]bool),
		seenIDs:        make(map[string]time.Time),
		chatQuestions:  make(map[string]pendingChatQuestion),
		reviews:        make(map[string]reviewRecord),
		activeWatchers: make(map[string]*activeFeishuWatch),
	}
	for _, cfg := range c.sessions.ListWSConfigs() {
		if cfg.Enabled && cfg.AppID != "" && cfg.AppSecret != "" {
			cfgCopy := cfg
			go c.syncFeishuWS(
				cfgCopy.ConnectionID,
				cfgCopy.Enabled,
				cfgCopy.AppID,
				cfgCopy.AppSecret,
				cfgCopy.RootID,
				cfgCopy.Scope,
				cfgCopy.Harness,
				cfgCopy.Model,
				cfgCopy.AllowedChats,
				cfgCopy.LivingDoc,
			)
		}
	}
	return c
}

func (c *HostEntryController) setPendingChatQuestion(chatID, approvalID, cardMsgID string) {
	if chatID == "" || approvalID == "" {
		return
	}
	c.qMu.Lock()
	c.chatQuestions[chatID] = pendingChatQuestion{ApprovalID: approvalID, CardMsgID: cardMsgID}
	c.qMu.Unlock()
}

func (c *HostEntryController) getPendingChatQuestion(chatID string) (pendingChatQuestion, bool) {
	if chatID == "" {
		return pendingChatQuestion{}, false
	}
	c.qMu.Lock()
	pq, ok := c.chatQuestions[chatID]
	c.qMu.Unlock()
	if !ok || pq.ApprovalID == "" {
		return pendingChatQuestion{}, false
	}
	if _, _, _, alive := c.harnessMgr.Broker().GetPendingState(pq.ApprovalID); !alive {
		c.clearPendingChatQuestion(chatID, pq.ApprovalID)
		return pendingChatQuestion{}, false
	}
	return pq, true
}

func (c *HostEntryController) clearPendingChatQuestion(chatID, approvalID string) {
	if chatID == "" {
		return
	}
	c.qMu.Lock()
	if cur, ok := c.chatQuestions[chatID]; ok && (approvalID == "" || cur.ApprovalID == approvalID) {
		delete(c.chatQuestions, chatID)
	}
	c.qMu.Unlock()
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
			ApprovalID string            `json:"approval_id"`
			Approved   bool              `json:"approved"`
			Note       string            `json:"note"`
			Answers    map[string]string `json:"answers,omitempty"`
		}
		if err := json.Unmarshal(params, &req); err != nil || req.ApprovalID == "" {
			return nil, protocol.NewRPCError(protocol.CodeInvalidParams, "approval_id required"), true
		}
		prompt, resolved := c.harnessMgr.Broker().ResolveWithAnswers(req.ApprovalID, req.Approved, req.Note, req.Answers)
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

func parseAllowedChats(allowedChats string) map[string]bool {
	if strings.TrimSpace(allowedChats) == "" {
		return nil
	}
	out := make(map[string]bool)
	for _, item := range strings.Split(allowedChats, ",") {
		if id := strings.TrimSpace(item); id != "" {
			out[id] = true
		}
	}
	return out
}

func (c *HostEntryController) syncFeishuWS(connID string, enabled bool, appID, appSecret, rootID, scopeName, defaultHarness, model, allowedChats, livingDoc string) {
	spec := feishu.CachedWSConfig{
		ConnectionID: connID,
		Enabled:      enabled,
		AppID:        strings.TrimSpace(appID),
		AppSecret:    strings.TrimSpace(appSecret),
		RootID:       rootID,
		Scope:        scopeName,
		Harness:      defaultHarness,
		Model:        model,
		AllowedChats: allowedChats,
		LivingDoc:    livingDoc,
	}
	chatAllow := parseAllowedChats(allowedChats)

	c.mu.Lock()
	if !enabled || spec.AppID == "" || spec.AppSecret == "" {
		if cancel, ok := c.wsLoops[connID]; ok {
			cancel()
			delete(c.wsLoops, connID)
		}
		delete(c.wsSpecs, connID)
		c.mu.Unlock()
		if !enabled {
			c.sessions.RemoveWSConfig(connID)
		}
		return
	}
	if prevSpec, ok := c.wsSpecs[connID]; ok && prevSpec == spec {
		if _, running := c.wsLoops[connID]; running {
			c.mu.Unlock()
			client := feishu.NewClient(spec.AppID, spec.AppSecret)
			go func() {
				cctx, cancel := context.WithTimeout(context.Background(), 20*time.Second)
				defer cancel()
				c.catchUpMissedMessages(cctx, client, rootID, scopeName, defaultHarness, model, chatAllow, livingDoc)
			}()
			return
		}
	}
	if cancel, ok := c.wsLoops[connID]; ok {
		cancel()
		delete(c.wsLoops, connID)
	}
	wctx, cancel := context.WithCancel(context.Background())
	c.wsLoops[connID] = cancel
	c.wsSpecs[connID] = spec
	c.mu.Unlock()

	c.sessions.UpsertWSConfig(spec)
	log.Printf("feishu ws: starting outbound loop conn=%s harness=%s root=%s", connID, defaultHarness, rootID)
	client := feishu.NewClient(spec.AppID, spec.AppSecret)

	var catchMu sync.Mutex
	runCatchUp := func(parentCtx context.Context) {
		if !catchMu.TryLock() {
			return
		}
		defer catchMu.Unlock()
		cctx, ccancel := context.WithTimeout(parentCtx, 25*time.Second)
		defer ccancel()
		c.catchUpMissedMessages(cctx, client, rootID, scopeName, defaultHarness, model, chatAllow, livingDoc)
	}

	go func() {
		tk := time.NewTicker(45 * time.Second)
		defer tk.Stop()
		for {
			select {
			case <-wctx.Done():
				return
			case <-tk.C:
				runCatchUp(wctx)
			}
		}
	}()

	go func() {
		err := feishu.RunWSClientWithHooks(wctx, spec.AppID, spec.AppSecret, func(connCtx context.Context) {
			runCatchUp(connCtx)
		}, func(hctx context.Context, msgType string, payload []byte) ([]byte, error) {
			return c.handleFeishuWSPayload(hctx, client, rootID, scopeName, defaultHarness, model, chatAllow, livingDoc, msgType, payload)
		})
		if err != nil && !errors.Is(err, context.Canceled) {
			log.Printf("feishu ws: stopped conn=%s err=%v", connID, err)
		}
	}()
}

func (c *HostEntryController) catchUpMissedMessages(
	ctx context.Context,
	client *feishu.Client,
	defaultRootID, defaultScope, defaultHarness, defaultModel string,
	chatAllow map[string]bool,
	livingDoc string,
) {
	now := time.Now().Unix()
	for _, chatID := range c.sessions.ListSyncChatIDs() {
		if ctx.Err() != nil {
			return
		}
		if len(chatAllow) > 0 && !chatAllow[chatID] && !c.sessions.IsBoundProjectChat(chatID) {
			continue
		}
		start := c.sessions.GetChatWatermark(chatID)
		if start <= 0 {
			start = now - 180
		} else if now-start > 900 {
			start = now - 900
		}
		items, err := client.ListChatMessages(ctx, chatID, start, 20)
		if err != nil {
			c.catchUpMu.Lock()
			if !c.catchUpWarned[chatID] {
				c.catchUpWarned[chatID] = true
				log.Printf("feishu catch-up: skipped chat=%s err=%v", chatID, err)
			}
			c.catchUpMu.Unlock()
			continue
		}
		for _, it := range items {
			if it.CreateTimeSec > 0 {
				c.sessions.AdvanceChatWatermark(chatID, it.CreateTimeSec)
			}
			if it.Deleted || it.MessageID == "" || !strings.EqualFold(it.SenderType, "user") {
				continue
			}
			if !c.markSeen(it.MessageID) || !c.sessions.MarkSeenMessage(it.MessageID, now) {
				continue
			}
			msg := feishuIncomingMessage{
				MessageID:   it.MessageID,
				ParentID:    it.ParentID,
				RootID:      it.RootID,
				ThreadID:    it.ThreadID,
				ChatID:      firstString(it.ChatID, chatID),
				ChatType:    "group",
				MessageType: it.MessageType,
				Content:     it.Content,
				Mentions:    it.Mentions,
			}
			senderID := it.SenderID
			log.Printf("feishu catch-up: recovered missed message msg=%s chat=%s", it.MessageID, msg.ChatID)
			go func(inMsg feishuIncomingMessage, sOpenID string) {
				mctx, cancel := context.WithTimeout(context.Background(), 90*time.Second)
				defer cancel()
				c.processFeishuMessage(mctx, client, defaultRootID, defaultScope, defaultHarness, defaultModel, livingDoc, inMsg, sOpenID)
			}(msg, senderID)
		}
	}
}

type feishuIncomingMessage struct {
	MessageID   string `json:"message_id"`
	ParentID    string `json:"parent_id"`
	RootID      string `json:"root_id"`
	ThreadID    string `json:"thread_id"`
	ChatID      string `json:"chat_id"`
	ChatType    string `json:"chat_type"`
	MessageType string `json:"message_type"`
	Content     string `json:"content"`
	Mentions    []any  `json:"mentions"`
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
		OpenID    string `json:"open_id"`
		Header    struct {
			EventID   string `json:"event_id"`
			EventType string `json:"event_type"`
		} `json:"header"`
		Operator struct {
			OpenID string `json:"open_id"`
		} `json:"operator"`
		Action struct {
			Value map[string]any `json:"value"`
		} `json:"action"`
		Context struct {
			OpenChatID    string `json:"open_chat_id"`
			OpenMessageID string `json:"open_message_id"`
		} `json:"context"`
		Event struct {
			Sender struct {
				SenderID struct {
					OpenID string `json:"open_id"`
				} `json:"sender_id"`
			} `json:"sender"`
			Operator struct {
				OpenID string `json:"open_id"`
			} `json:"operator"`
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
	senderOpenID := firstString(ev.Event.Sender.SenderID.OpenID, ev.Event.Operator.OpenID, ev.Operator.OpenID, ev.OpenID)
	if senderOpenID != "" {
		c.sessions.RememberUserOpenID(senderOpenID)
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
			if cat, ok := c.findCatalog(targetHarness); ok {
				if chosenModel == "" {
					chosenEffort = ""
				} else {
					chosenEffort = harness.NormalizeCatalogEffort(cat, chosenModel, chosenEffort)
				}
			}
			if chatID != "" {
				c.sessions.UpdatePrefs(chatID, func(p *feishu.ChatPrefs) {
					if targetHarness != "" {
						p.Harness = targetHarness
					}
					p.Model = chosenModel
					p.Effort = chosenEffort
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

		case "reins_open_projects":
			card, keys := c.buildProjectsCard(ctx, chatID)
			if chatID != "" {
				c.sessions.SetProjectCache(chatID, keys)
			}
			return json.Marshal(map[string]any{
				"toast": map[string]any{"type": "info", "content": "Loaded workspace projects"},
				"card":  map[string]any{"type": "raw", "data": card},
			})

		case "reins_open_models":
			targetH, _ := val["harness"].(string)
			if targetH == "" {
				targetH = defaultHarness
			}
			prefs := c.sessions.GetPrefs(chatID)
			if prefs.Harness != "" {
				targetH = prefs.Harness
			}
			card, ids := c.buildModelsCard(chatID, targetH, firstString(prefs.Model, defaultModel), prefs.Effort, false)
			if chatID != "" {
				c.sessions.SetModelCache(chatID, ids)
			}
			return json.Marshal(map[string]any{
				"toast": map[string]any{"type": "info", "content": "Loaded models for " + targetH},
				"card":  map[string]any{"type": "raw", "data": card},
			})

		case "reins_refresh_models":
			targetH, _ := val["harness"].(string)
			prefs := c.sessions.GetPrefs(chatID)
			if targetH == "" {
				targetH = firstString(prefs.Harness, defaultHarness)
			}
			card, ids := c.buildModelsCard(chatID, targetH, firstString(prefs.Model, defaultModel), prefs.Effort, true)
			if chatID != "" {
				c.sessions.SetModelCache(chatID, ids)
			}
			return json.Marshal(map[string]any{
				"toast": map[string]any{"type": "success", "content": fmt.Sprintf("已实时刷新 %s 模型列表 (%d)", targetH, len(ids))},
				"card":  map[string]any{"type": "raw", "data": card},
			})

		case "reins_refresh_quota":
			targetH, _ := val["harness"].(string)
			prefs := c.sessions.GetPrefs(chatID)
			if targetH == "" {
				targetH = firstString(prefs.Harness, defaultHarness)
			}
			sessID := prefs.PinnedSessionID
			if sessID == "" {
				if last, ok := c.sessions.LastSession(chatID); ok {
					sessID = last.SessionID
				}
			}
			card := c.buildQuotaCard(ctx, chatID, targetH, sessID, true)
			return json.Marshal(map[string]any{
				"toast": map[string]any{"type": "success", "content": "已实时刷新各 Harness 剩余额度"},
				"card":  map[string]any{"type": "raw", "data": card},
			})

		case "reins_open_project_group":
			projKey, _ := val["project_key"].(string)
			userOpenID := firstString(senderOpenID, c.sessions.GetLastUserOpenID())
			go c.openOrCreateProjectGroupAsync(client, chatID, projKey, userOpenID, defaultHarness, defaultModel)
			return json.Marshal(map[string]any{
				"toast": map[string]any{"type": "info", "content": "正在创建/打开项目专属群组…"},
			})

		case "reins_sync_project_groups":
			userOpenID := firstString(senderOpenID, c.sessions.GetLastUserOpenID())
			go c.syncActiveProjectGroupsAsync(client, chatID, userOpenID, defaultHarness, defaultModel)
			return json.Marshal(map[string]any{
				"toast": map[string]any{"type": "info", "content": "正在为活跃项目批量创建专属群组…"},
			})

		case "reins_bind_session":
			sid, _ := val["session_id"].(string)
			hName, _ := val["harness"].(string)
			scName, _ := val["scope"].(string)
			title, _ := val["title"].(string)
			if chatID != "" && sid != "" {
				c.sessions.Bind(feishu.SessionBinding{
					Harness:   hName,
					Scope:     scName,
					SessionID: sid,
					Title:     title,
				}, nil, "", "", chatID)
				c.sessions.UpdatePrefs(chatID, func(p *feishu.ChatPrefs) {
					p.PinnedSessionID = sid
					if hName != "" {
						p.Harness = hName
					}
				})
			}
			card := feishu.BuildCardV2(
				"Session Pinned",
				fmt.Sprintf("%s · #%s", hName, truncateID(sid)),
				fmt.Sprintf("已将当前会话绑定到 **`#%s`** (%s)。\n现在直接发送文字或图片即可继续该对话；发送 `/new <任务>` 或 `clear` 可开启新对话。", truncateID(sid), title),
				"OpenReins Remote Console",
				"green",
				nil,
			)
			return json.Marshal(map[string]any{
				"toast": map[string]any{"type": "success", "content": "已切换到会话 #" + truncateID(sid)},
				"card":  map[string]any{"type": "raw", "data": card},
			})

		case "reins_answer_question":
			aid, _ := val["approval_id"].(string)
			if aid == "" {
				return json.Marshal(map[string]any{
					"toast": map[string]any{"type": "warning", "content": "Missing question approval ID"},
				})
			}
			useRec, _ := val["use_recommended"].(bool)
			if useRec {
				prompt, finalAns, ok := c.harnessMgr.Broker().ApplyRecommendedAll(aid)
				if !ok {
					c.clearPendingChatQuestion(chatID, aid)
					return json.Marshal(map[string]any{
						"toast": map[string]any{"type": "info", "content": "该问题已完成或已失效"},
					})
				}
				c.clearPendingChatQuestion(chatID, aid)
				card := c.buildQuestionResolvedCard(prompt, finalAns)
				return json.Marshal(map[string]any{
					"toast": map[string]any{"type": "success", "content": "已采用推荐选项并继续运行"},
					"card":  map[string]any{"type": "raw", "data": card},
				})
			}

			qIdx := intFromAny(val["q_index"])
			optIdx := intFromAny(val["opt_index"])
			submitMulti, _ := val["submit_multi"].(bool)
			customText, _ := val["custom_text"].(string)
			prompt, partial, multi, finished, finalAns, ok := c.harnessMgr.Broker().StepQuestionChoice(aid, qIdx, optIdx, customText, submitMulti)
			if !ok {
				c.clearPendingChatQuestion(chatID, aid)
				return json.Marshal(map[string]any{
					"toast": map[string]any{"type": "info", "content": "该问题已完成或已失效"},
				})
			}
			if finished {
				c.clearPendingChatQuestion(chatID, aid)
				card := c.buildQuestionResolvedCard(prompt, finalAns)
				return json.Marshal(map[string]any{
					"toast": map[string]any{"type": "success", "content": "已回传选择并继续运行"},
					"card":  map[string]any{"type": "raw", "data": card},
				})
			}
			card := c.buildQuestionCard(chatID, prompt.Harness, prompt.SessionID, aid, prompt.Questions, partial, multi)
			toastMsg := fmt.Sprintf("已记录 Q%d，请继续下一题", qIdx+1)
			if qIdx >= 0 && qIdx < len(prompt.Questions) && prompt.Questions[qIdx].MultiSelect && !submitMulti {
				toastMsg = "已更新多选勾选项"
			}
			return json.Marshal(map[string]any{
				"toast": map[string]any{"type": "info", "content": toastMsg},
				"card":  map[string]any{"type": "raw", "data": card},
			})

		case "reins_toggle_autoreview":
			if chatID != "" {
				c.sessions.UpdatePrefs(chatID, func(p *feishu.ChatPrefs) {
					p.AutoReview = !p.AutoReview
				})
			}
			prefs := c.sessions.GetPrefs(chatID)
			card := c.buildAutoReviewCard(chatID, firstString(prefs.Harness, defaultHarness), prefs.AutoReview, prefs.ReviewerHarness)
			stateWord := "关闭"
			if prefs.AutoReview {
				stateWord = "开启"
			}
			return json.Marshal(map[string]any{
				"toast": map[string]any{"type": "success", "content": "Auto-Review 已" + stateWord},
				"card":  map[string]any{"type": "raw", "data": card},
			})

		case "reins_trigger_review":
			srcH, _ := val["source_harness"].(string)
			srcSID, _ := val["source_session_id"].(string)
			srcSc, _ := val["source_scope"].(string)
			rID, _ := val["root_id"].(string)
			revH, _ := val["reviewer_harness"].(string)
			if revH == "" {
				revH = harness.DefaultReviewerFor(srcH)
			}
			go c.triggerReviewAsync(client, chatID, rID, defaultScope, livingDoc, srcH, srcSID, srcSc, revH)
			return json.Marshal(map[string]any{
				"toast": map[string]any{"type": "info", "content": fmt.Sprintf("正在交由 %s 进行只读 Review…", revH)},
			})

		case "reins_apply_review_fix":
			revRunID, _ := val["review_run_id"].(string)
			c.revMu.Lock()
			rec, ok := c.reviews[revRunID]
			c.revMu.Unlock()
			if !ok {
				if rr, rok := c.harnessMgr.GetRun(revRunID); rok {
					rec = reviewRecord{
						ReviewRunID:     revRunID,
						ReviewerHarness: rr.Harness,
						WriterHarness:   rr.OriginHarness,
						WriterSessionID: rr.OriginSessionID,
						WriterScope:     rr.OriginScope,
						RootID:          rr.RootID,
						SubPath:         rr.SubPath,
					}
					ok = true
				}
			}
			if !ok || rec.WriterHarness == "" {
				return json.Marshal(map[string]any{
					"toast": map[string]any{"type": "warning", "content": "未找到对应的原写作会话，请手动回复调整"},
				})
			}
			go c.applyReviewFixAsync(client, chatID, defaultScope, livingDoc, rec)
			card := feishu.BuildCardV2(
				"已派发修复 · "+rec.WriterHarness,
				fmt.Sprintf("Review #%s -> Session #%s", truncateID(revRunID), truncateID(rec.WriterSessionID)),
				fmt.Sprintf("已将 `%s` 的 Review 意见回传给 **`%s`** 开始修复，稍后推送修复结果卡片。", rec.ReviewerHarness, rec.WriterHarness),
				"OpenReins Pipeline",
				"blue",
				nil,
			)
			return json.Marshal(map[string]any{
				"toast": map[string]any{"type": "success", "content": "已交由 " + rec.WriterHarness + " 修复"},
				"card":  map[string]any{"type": "raw", "data": card},
			})

		case "reins_dismiss_review":
			revRunID, _ := val["review_run_id"].(string)
			c.harnessMgr.DismissReview(revRunID)
			card := feishu.BuildCardV2(
				"Review 已通过 / 忽略",
				"Run #"+truncateID(revRunID),
				"已确认结束本次 Review 流程，未触发额外修改。",
				"OpenReins Pipeline",
				"neutral",
				nil,
			)
			return json.Marshal(map[string]any{
				"toast": map[string]any{"type": "info", "content": "已忽略本次 Review 建议"},
				"card":  map[string]any{"type": "raw", "data": card},
			})

		case "reins_export_feishu_doc":
			hName, _ := val["harness"].(string)
			scName, _ := val["scope"].(string)
			sid, _ := val["session_id"].(string)
			rID, _ := val["root_id"].(string)
			go c.exportSessionToFeishuAsync(client, chatID, "", hName, scName, sid, rID, "")
			return json.Marshal(map[string]any{
				"toast": map[string]any{"type": "info", "content": "正在生成飞书云文档并发送至群组…"},
			})

		case "reins_sync_session":
			hName, _ := val["harness"].(string)
			scName, _ := val["scope"].(string)
			sid, _ := val["session_id"].(string)
			rID, _ := val["root_id"].(string)
			card, toastMsg := c.buildSyncedSessionCard(ctx, chatID, hName, scName, sid, rID)
			return json.Marshal(map[string]any{
				"toast": map[string]any{"type": "info", "content": toastMsg},
				"card":  map[string]any{"type": "raw", "data": card},
			})

		case "reins_resume_session":
			hName, _ := val["harness"].(string)
			scName, _ := val["scope"].(string)
			sid, _ := val["session_id"].(string)
			rID, _ := val["root_id"].(string)
			go c.resumeSessionAsync(client, chatID, hName, scName, sid, rID, livingDoc)
			return json.Marshal(map[string]any{
				"toast": map[string]any{"type": "info", "content": "正在续接会话继续执行…"},
			})

		case "reins_stop_session":
			rid, _ := val["run_id"].(string)
			sid, _ := val["session_id"].(string)
			cancelled := false
			if rid != "" {
				cancelled = c.harnessMgr.CancelRun(rid)
			}
			if sid != "" {
				for _, ar := range c.harnessMgr.ActiveRuns() {
					if ar.SessionID == sid && (ar.Status == "running" || ar.Status == "waiting_approval") {
						if c.harnessMgr.CancelRun(ar.RunID) {
							cancelled = true
						}
					}
				}
			}
			msgText := "已尝试停止该运行（若在 IDE 内执行已停止则当前已空闲）。"
			if cancelled {
				msgText = "已发送取消指令终止当前运行。"
			}
			card := feishu.BuildCardV2(
				"Stopped · "+firstString(rid, truncateID(sid)),
				"Session #"+truncateID(sid),
				msgText,
				"OpenReins Remote Console",
				"neutral",
				nil,
			)
			return json.Marshal(map[string]any{
				"toast": map[string]any{"type": "info", "content": "已发送终止信号"},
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
	if len(chatAllow) > 0 && !chatAllow[msg.ChatID] && !c.sessions.IsBoundProjectChat(msg.ChatID) {
		return nil, nil
	}
	nowUnix := time.Now().Unix()
	dedupKey := firstString(msg.MessageID, ev.Header.EventID)
	if !c.markSeen(dedupKey) || (msg.MessageID != "" && !c.sessions.MarkSeenMessage(msg.MessageID, nowUnix)) {
		return nil, nil
	}
	if msg.ChatID != "" {
		c.sessions.AdvanceChatWatermark(msg.ChatID, nowUnix)
	}

	// Acknowledge immediately (<3s limit) and run dispatch/API replies asynchronously
	go func() {
		mctx, cancel := context.WithTimeout(context.Background(), 90*time.Second)
		defer cancel()
		c.processFeishuMessage(mctx, client, defaultRootID, defaultScope, defaultHarness, defaultModel, livingDoc, msg, senderOpenID)
	}()
	return nil, nil
}

func (c *HostEntryController) processFeishuMessage(
	ctx context.Context,
	client *feishu.Client,
	defaultRootID, defaultScope, defaultHarness, defaultModel, livingDoc string,
	msg feishuIncomingMessage,
	senderOpenID string,
) {
	extractedText, resources, postMentioned := feishu.ExtractIncomingContent(msg.MessageType, msg.Content)
	prefs := c.sessions.GetPrefs(msg.ChatID)
	addressed := msg.ChatType == "p2p" || prefs.DedicatedGroup || len(msg.Mentions) > 0 || postMentioned || strings.Contains(extractedText, "@_user_")

	var quotedPtr *feishu.SessionBinding
	if q, ok := c.sessions.Lookup(msg.ParentID, msg.RootID, msg.ThreadID); ok {
		quotedPtr = &q
	}
	effHarness := defaultHarness
	if prefs.Harness != "" {
		effHarness = prefs.Harness
	}
	effRoot := defaultRootID
	if prefs.RootID != "" {
		effRoot = prefs.RootID
	}
	effSubPath := prefs.SubPath

	effModel := defaultModel
	if prefs.Model != "" {
		effModel = prefs.Model
	}
	effEffort := prefs.Effort
	effPerm := prefs.PermissionMode

	plan := feishu.ParseMessage(extractedText, quotedPtr, effHarness, addressed)

	// Intercept plain-text replies (custom answers or "1"/"2" shortcuts) when a structured question is pending in this chat.
	if pq, hasPQ := c.getPendingChatQuestion(msg.ChatID); hasPQ && addressed && strings.TrimSpace(extractedText) != "" && len(resources) == 0 {
		if plan != nil && (plan.Action == "clear" || plan.ExplicitNew) {
			c.harnessMgr.Broker().ResolveWithAnswers(pq.ApprovalID, false, "Cancelled by user", nil)
			c.clearPendingChatQuestion(msg.ChatID, pq.ApprovalID)
		} else if plan == nil || plan.Action == "run" {
			if prompt, partial, _, ok := c.harnessMgr.Broker().GetPendingState(pq.ApprovalID); ok {
				finalAns := harness.ParseFreeTextQuestionAnswer(prompt.Questions, partial, extractedText)
				c.harnessMgr.Broker().ResolveWithAnswers(pq.ApprovalID, true, strings.TrimSpace(extractedText), finalAns)
				c.clearPendingChatQuestion(msg.ChatID, pq.ApprovalID)
				if pq.CardMsgID != "" {
					_ = client.PatchCard(ctx, pq.CardMsgID, c.buildQuestionResolvedCard(prompt, finalAns))
				}
				ansSummary := harness.FormatQuestionAnswersForAgent(prompt.Questions, finalAns, extractedText, true)
				_, _ = client.ReplyCard(ctx, msg.MessageID, msg.ChatID, feishu.BuildCardV2(
					"Answer Received · Continuing #"+truncateID(prompt.SessionID),
					prompt.Harness,
					ansSummary,
					"OpenReins HITL",
					"green",
					nil,
				))
				return
			}
		}
	}

	if plan == nil && addressed && len(resources) > 0 {
		const defImgPrompt = "Please inspect the attached image/file."
		if quotedPtr != nil {
			plan = &feishu.DispatchPlan{Action: "run", Mode: "continue_quoted", Harness: quotedPtr.Harness, TargetSession: quotedPtr.SessionID, Instruction: defImgPrompt}
		} else if prefs.PinnedSessionID != "" {
			plan = &feishu.DispatchPlan{Action: "run", Mode: "continue_id", Harness: effHarness, TargetSession: prefs.PinnedSessionID, Instruction: defImgPrompt}
		} else if last, ok := c.sessions.LastSession(msg.ChatID); ok && time.Now().Unix()-last.UpdatedAt < 1800 {
			plan = &feishu.DispatchPlan{Action: "run", Mode: "continue_last", Harness: last.Harness, Instruction: defImgPrompt}
		} else {
			plan = &feishu.DispatchPlan{Action: "run", Mode: "new", Harness: effHarness, Instruction: defImgPrompt}
		}
	}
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
		replyAndLog(c.buildHelpCard(msg.ChatID, effHarness, effRoot, prefs.ProjectName, effSubPath, effModel, effEffort, effPerm))
		return

	case "hosts":
		card := feishu.BuildCardV2("Host & GPU Telemetry", "OpenReins Workstation", c.buildHostsMarkdown(), "OpenReins Remote Console", "blue", nil)
		replyAndLog(card)
		return

	case "roots":
		card := feishu.BuildCardV2("Workspace Roots", "Switch with `/reins cd <root_id>`", c.buildRootsMarkdown(effRoot), "OpenReins Remote Console", "blue", nil)
		replyAndLog(card)
		return

	case "projects":
		card, keys := c.buildProjectsCard(ctx, msg.ChatID)
		c.sessions.SetProjectCache(msg.ChatID, keys)
		replyAndLog(card)
		return

	case "project_group":
		proj, err := c.resolveProjectTarget(ctx, msg.ChatID, plan.TargetRoot, plan.TargetIndex)
		if err != nil {
			replyAndLog(feishu.BuildCardV2("Project Not Found", "Projects", err.Error(), "Send `项目` to view available projects", "orange", nil))
			return
		}
		userOpenID := firstString(senderOpenID, c.sessions.GetLastUserOpenID())
		groupChatID, created, err := c.ensureProjectGroup(ctx, client, proj, userOpenID, effHarness, effModel)
		if err != nil {
			replyAndLog(feishu.BuildCardV2("Failed to Create Project Group", proj.Name, err.Error(), "Check Feishu App permissions", "red", nil))
			return
		}
		statusTitle := "Opened Existing Project Group"
		statusVerb := "已定位到项目专属群组"
		if created {
			statusTitle = "Created Project Group"
			statusVerb = "已创建项目专属群组并拉你入群"
		}
		replyAndLog(feishu.BuildCardV2(
			statusTitle,
			proj.DisplayPath,
			fmt.Sprintf("%s: **`Reins · %s`** (`%s`)\n请在飞书群聊列表中进入该群，群内已发送项目控制台卡片。", statusVerb, proj.Name, groupChatID),
			"OpenReins Project Router",
			"green",
			nil,
		))
		return

	case "sync_projects":
		userOpenID := firstString(senderOpenID, c.sessions.GetLastUserOpenID())
		summaryCard := c.runSyncActiveProjectGroups(ctx, client, userOpenID, effHarness, effModel)
		replyAndLog(summaryCard)
		return

	case "bind_project":
		proj, err := c.resolveProjectTarget(ctx, msg.ChatID, plan.TargetRoot, plan.TargetIndex)
		if err != nil {
			replyAndLog(feishu.BuildCardV2("Bind Project Failed", msg.ChatID, err.Error(), "Send `项目` to see project keys", "orange", nil))
			return
		}
		c.sessions.BindProjectChat(proj.Key, msg.ChatID, feishu.ChatPrefs{
			RootID:         proj.RootID,
			SubPath:        proj.SubPath,
			ProjectName:    proj.Name,
			ProjectKey:     proj.Key,
			DedicatedGroup: true,
			Harness:        effHarness,
			Model:          effModel,
		})
		replyAndLog(feishu.BuildCardV2(
			"Group Bound to Project",
			proj.DisplayPath,
			fmt.Sprintf("已将当前会话绑定到项目 **`%s`** (`%s`)。\n群内可直接发消息或截图，无需再 `@机器人`。", proj.Name, proj.AbsPath),
			"OpenReins Project Router",
			"green",
			nil,
		))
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
		c.sessions.UpdatePrefs(msg.ChatID, func(p *feishu.ChatPrefs) {
			p.RootID = plan.TargetRoot
			p.SubPath = ""
			p.ProjectName = ""
			p.ProjectKey = ""
		})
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
		card, ids := c.buildModelsCard(msg.ChatID, targetH, effModel, effEffort, plan.RefreshModels)
		c.sessions.SetModelCache(msg.ChatID, ids)
		replyAndLog(card)
		return

	case "quota":
		targetH := effHarness
		if plan.Harness != "" {
			targetH = plan.Harness
		}
		sessID := prefs.PinnedSessionID
		if sessID == "" {
			if last, ok := c.sessions.LastSession(msg.ChatID); ok {
				sessID = last.SessionID
			}
		}
		card := c.buildQuotaCard(ctx, msg.ChatID, targetH, sessID, plan.RefreshModels)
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
		normEffort := strings.TrimSpace(plan.Effort)
		if cat, ok := c.findCatalog(effHarness); ok {
			if chosen == "" {
				normEffort = ""
			} else {
				normEffort = harness.NormalizeCatalogEffort(cat, chosen, normEffort)
			}
		}
		c.sessions.UpdatePrefs(msg.ChatID, func(p *feishu.ChatPrefs) {
			p.Model = chosen
			p.Effort = normEffort
		})
		disp := chosen
		if disp == "" {
			disp = "Default (Harness Profile)"
		}
		if normEffort != "" {
			disp += " · effort=" + normEffort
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

	case "autoreview":
		arg := strings.ToLower(strings.TrimSpace(plan.TargetHarness))
		if arg == "on" || arg == "true" || arg == "enable" {
			c.sessions.UpdatePrefs(msg.ChatID, func(p *feishu.ChatPrefs) { p.AutoReview = true })
		} else if arg == "off" || arg == "false" || arg == "disable" {
			c.sessions.UpdatePrefs(msg.ChatID, func(p *feishu.ChatPrefs) { p.AutoReview = false })
		} else if arg == "reset" {
			c.sessions.UpdatePrefs(msg.ChatID, func(p *feishu.ChatPrefs) { p.AutoReview = false; p.ReviewerHarness = "" })
		} else if arg != "" {
			norm := normalizeHarnessInput(arg)
			c.sessions.UpdatePrefs(msg.ChatID, func(p *feishu.ChatPrefs) {
				p.AutoReview = true
				p.ReviewerHarness = norm
			})
		}
		updated := c.sessions.GetPrefs(msg.ChatID)
		replyAndLog(c.buildAutoReviewCard(msg.ChatID, effHarness, updated.AutoReview, updated.ReviewerHarness))
		return

	case "review_last":
		src := quotedPtr
		if src == nil {
			if last, ok := c.sessions.LastSession(msg.ChatID); ok {
				src = &last
			}
		}
		if src == nil || src.SessionID == "" {
			replyAndLog(feishu.BuildCardV2("No Session to Review", effHarness, "请先运行一个会话或引用回复某张结果卡片后再发送 `审阅` / `/reins review`。", "", "orange", nil))
			return
		}
		revH := firstString(plan.TargetHarness, prefs.ReviewerHarness, harness.DefaultReviewerFor(src.Harness))
		run, err := c.harnessMgr.Handoff(ctx, harness.HandoffRequest{
			SourceHarness:   src.Harness,
			SourceSessionID: src.SessionID,
			SourceScope:     src.Scope,
			TargetHarness:   revH,
			TargetScope:     defaultScope,
			RootID:          firstString(src.RootID, effRoot),
			SubPath:         effSubPath,
			Mode:            "review",
			OriginHarness:   src.Harness,
			OriginSessionID: src.SessionID,
			OriginScope:     src.Scope,
		})
		if err != nil {
			replyAndLog(feishu.BuildCardV2("Review Launch Failed", revH, err.Error(), "", "red", nil))
			return
		}
		ackCard := feishu.BuildCardV2(
			"Reviewing · "+revH,
			fmt.Sprintf("Inspecting %s #%s (Read-Only)", src.Harness, truncateID(src.SessionID)),
			"_正在分析改动与 Git Diff，完成后推送 Review 卡片（含一键修复按钮）…_",
			"OpenReins Pipeline",
			"blue",
			nil,
		)
		replyMID := replyAndLog(ackCard)
		binding := feishu.SessionBinding{Harness: run.Harness, Scope: run.Scope, SessionID: run.SessionID, RootID: effRoot}
		c.sessions.Bind(binding, []string{msg.MessageID, replyMID}, msg.ThreadID, msg.RootID, msg.ChatID)
		go c.watchRunToFeishu(client, binding, msg.ChatID, replyMID, msg.ThreadID, msg.RootID, livingDoc, "Code Review", run)
		return

	case "export_doc":
		srcH, srcSc, srcSID, srcRoot := effHarness, defaultScope, "", effRoot
		if quotedPtr != nil && quotedPtr.SessionID != "" {
			srcH = firstString(quotedPtr.Harness, srcH)
			srcSc = firstString(quotedPtr.Scope, srcSc)
			srcSID = quotedPtr.SessionID
			srcRoot = firstString(quotedPtr.RootID, srcRoot)
		} else if prefs.PinnedSessionID != "" {
			srcSID = prefs.PinnedSessionID
		} else if last, ok := c.sessions.LastSession(msg.ChatID); ok && last.SessionID != "" {
			srcH = firstString(last.Harness, srcH)
			srcSc = firstString(last.Scope, srcSc)
			srcSID = last.SessionID
			srcRoot = firstString(last.RootID, srcRoot)
		}
		replyMID := replyAndLog(feishu.BuildCardV2(
			"正在生成飞书云文档…",
			fmt.Sprintf("%s · Session #%s", srcH, truncateID(srcSID)),
			"_正在提取本轮输出与生成的 Markdown / CSV 表格，完成后自动发送到群组…_",
			"OpenReins Feishu Docs Publisher",
			"blue",
			nil,
		))
		go c.exportSessionToFeishuAsync(client, msg.ChatID, replyMID, srcH, srcSc, srcSID, srcRoot, plan.Instruction)
		return

	case "sync_session":
		srcH, srcSc, srcSID, srcRoot := effHarness, defaultScope, "", effRoot
		if quotedPtr != nil && quotedPtr.SessionID != "" {
			srcH = firstString(quotedPtr.Harness, srcH)
			srcSc = firstString(quotedPtr.Scope, srcSc)
			srcSID = quotedPtr.SessionID
			srcRoot = firstString(quotedPtr.RootID, srcRoot)
		} else if prefs.PinnedSessionID != "" {
			srcSID = prefs.PinnedSessionID
		} else if last, ok := c.sessions.LastSession(msg.ChatID); ok && last.SessionID != "" {
			srcH = firstString(last.Harness, srcH)
			srcSc = firstString(last.Scope, srcSc)
			srcSID = last.SessionID
			srcRoot = firstString(last.RootID, srcRoot)
		}
		card, _ := c.buildSyncedSessionCard(ctx, msg.ChatID, srcH, srcSc, srcSID, srcRoot)
		replyAndLog(card)
		return

	case "sessions":
		items, _ := c.harnessMgr.ListSessions(ctx, plan.Harness, 40)
		projAbs := c.absPathForProject(effRoot, effSubPath)
		if effSubPath != "" && projAbs != "" {
			var filtered []harness.SessionSummary
			for _, s := range items {
				if sessionMatchesProject(s.CWD, projAbs) {
					filtered = append(filtered, s)
				}
			}
			if len(filtered) > 0 {
				items = filtered
			}
		}
		if len(items) > 8 {
			items = items[:8]
		}
		var lines []string
		var cache []feishu.SessionBinding
		var buttons []feishu.ChoiceButton
		for i, s := range items {
			lines = append(lines, fmt.Sprintf("%d. `%s` `[%s]` **#%s** · %s", i+1, s.Harness, s.Scope, truncateID(s.ID), s.Title))
			cache = append(cache, feishu.SessionBinding{Harness: s.Harness, Scope: s.Scope, SessionID: s.ID, RootID: effRoot, Title: s.Title})
			if len(buttons) < 4 {
				buttons = append(buttons, feishu.ChoiceButton{
					Label: fmt.Sprintf("Pin #%d (%s)", i+1, truncateID(s.ID)),
					Type:  "default",
					Value: map[string]any{
						"action":     "reins_bind_session",
						"chat_id":    msg.ChatID,
						"harness":    s.Harness,
						"scope":      s.Scope,
						"session_id": s.ID,
						"title":      s.Title,
					},
				})
			}
		}
		c.sessions.SetListCache(msg.ChatID, cache)
		if len(lines) == 0 {
			lines = []string{"No discovered sessions yet."}
		}
		sub := "Reply with `#1 <instruction>` or click Pin below"
		if prefs.ProjectName != "" {
			sub = fmt.Sprintf("Project: %s · %s", prefs.ProjectName, sub)
		}
		replyAndLog(feishu.BuildActionCardV2("Recent Harness Sessions", sub, strings.Join(lines, "\n"), "OpenReins", "blue", buttons))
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
			SubPath:         effSubPath,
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
		} else if plan.Mode == "new" && !plan.ExplicitNew && sid == "" && prefs.PinnedSessionID != "" && (prefs.Harness == "" || hName == prefs.Harness) {
			sid = prefs.PinnedSessionID
		}
		var atts []harness.PromptAttachment
		for _, rel := range plan.Mentions {
			atts = append(atts, harness.PromptAttachment{Name: filepath.Base(rel), RelPath: rel})
		}
		var downloadWarnings []string
		for _, res := range resources {
			data, mimeType, derr := client.DownloadMessageResource(ctx, msg.MessageID, res.Key, res.Type)
			if derr != nil {
				log.Printf("feishu ws: download resource msg=%s key=%s err=%v", msg.MessageID, res.Key, derr)
				downloadWarnings = append(downloadWarnings, derr.Error())
				continue
			}
			fname := ensureResourceExt(res.Name, mimeType, res.Type)
			atts = append(atts, harness.PromptAttachment{
				Name:     fname,
				MimeType: mimeType,
				DataB64:  base64.StdEncoding.EncodeToString(data),
			})
		}
		runModel := effModel
		if hName != effHarness && prefs.Model != "" {
			// Do not leak another harness's per-chat model override into a one-off @harness or /harness call.
			runModel = ""
		}
		autoRev := plan.AutoReview || prefs.AutoReview
		revHarness := firstString(plan.ReviewerHarness, prefs.ReviewerHarness)
		runPrompt := plan.Instruction + buildFeishuDeliveryPromptHint(plan.Instruction)
		run, err := c.harnessMgr.StartRun(ctx, harness.RunRequest{
			Harness:         hName,
			Scope:           scName,
			RootID:          effRoot,
			SubPath:         effSubPath,
			SessionID:       sid,
			Prompt:          runPrompt,
			Model:           runModel,
			Effort:          effEffort,
			PermissionMode:  effPerm,
			Attachments:     atts,
			AutoReview:      autoRev,
			ReviewerHarness: revHarness,
		})
		if err != nil {
			replyAndLog(feishu.BuildCardV2("Run Failed", hName, err.Error(), "", "red", nil))
			return
		}
		sub := fmt.Sprintf("Run %s · Session #%s", run.RunID, truncateID(run.SessionID))
		if prefs.ProjectName != "" {
			sub = prefs.ProjectName + " · " + sub
		}
		if runModel != "" {
			sub += " · " + runModel
		}
		if run.AutoReview {
			sub += fmt.Sprintf(" · Pipeline → %s", run.ReviewerHarness)
		}
		var ackBody strings.Builder
		ackBody.WriteString(fmt.Sprintf("**Prompt**: %s\n", plan.Instruction))
		if run.AutoReview {
			ackBody.WriteString(fmt.Sprintf("**Pipeline**: Stage 1/2 (`%s`) → Stage 2/2 Read-Only Review (`%s`)\n", hName, run.ReviewerHarness))
		}
		if len(resources) > 0 {
			stagedCount := len(atts) - len(plan.Mentions)
			ackBody.WriteString(fmt.Sprintf("**Attachments**: `%d/%d` downloaded\n", max(0, stagedCount), len(resources)))
		}
		if len(downloadWarnings) > 0 {
			ackBody.WriteString("**Attachment Warning**: `" + strings.Join(downloadWarnings, "; ") + "`\n")
		}
		ackBody.WriteString("\n_Waiting for agent response…_")
		ackCard := feishu.BuildCardV2(
			"Running · "+hName,
			sub,
			ackBody.String(),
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

func watcherKey(chatID, harnessName, sessionID string) string {
	if strings.TrimSpace(chatID) == "" || strings.TrimSpace(sessionID) == "" {
		return ""
	}
	return strings.TrimSpace(chatID) + ":" + strings.TrimSpace(harnessName) + ":" + strings.TrimSpace(sessionID)
}

func (c *HostEntryController) registerActiveWatch(key string, w *activeFeishuWatch, client *feishu.Client, harnessName, sessionID string) {
	if key == "" || w == nil {
		return
	}
	c.watchMu.Lock()
	prev := c.activeWatchers[key]
	if prev != nil && prev != w {
		prev.superseded = true
	}
	c.activeWatchers[key] = w
	c.watchMu.Unlock()

	if prev != nil && prev != w {
		if prev.cancel != nil {
			prev.cancel()
		}
		if prev.replyMID != "" && prev.replyMID != w.replyMID && client != nil {
			mergedCard := feishu.BuildCardV2(
				"Merged · "+harnessName,
				"Session #"+truncateID(sessionID),
				"_本条消息/图片已自动并入同一会话的后续提问，请查看下方最新卡片获取完整回复。_",
				"OpenReins Stream Coalescer",
				"blue",
				nil,
			)
			_ = client.PatchCard(context.Background(), prev.replyMID, mergedCard)
		}
	}
}

func (c *HostEntryController) unregisterActiveWatch(key string, w *activeFeishuWatch) {
	if key == "" || w == nil {
		return
	}
	c.watchMu.Lock()
	if cur, ok := c.activeWatchers[key]; ok && cur == w {
		delete(c.activeWatchers, key)
	}
	c.watchMu.Unlock()
}

func (c *HostEntryController) isWatchSuperseded(w *activeFeishuWatch) bool {
	if w == nil {
		return false
	}
	c.watchMu.Lock()
	defer c.watchMu.Unlock()
	return w.superseded
}

func (c *HostEntryController) watchRunToFeishu(
	client *feishu.Client,
	binding feishu.SessionBinding,
	chatID, replyMID, threadID, rootID, livingDoc, promptText string,
	run *harness.ActiveRun,
) {
	wctx, cancel := context.WithCancel(context.Background())
	defer cancel()

	myWatch := &activeFeishuWatch{
		id:       run.RunID,
		replyMID: replyMID,
		cancel:   cancel,
	}
	curWatchKey := watcherKey(chatID, binding.Harness, binding.SessionID)
	if curWatchKey != "" {
		c.registerActiveWatch(curWatchKey, myWatch, client, binding.Harness, binding.SessionID)
	}
	defer func() {
		if curWatchKey != "" {
			c.unregisterActiveWatch(curWatchKey, myWatch)
		}
	}()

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
	lastToolName := ""
	seenTools := make(map[string]bool)
	seenApproval := make(map[string]bool)
	seenTextIdx := make(map[int]bool)
	lastStatus := run.Status
	linkedRunID := run.LinkedRunID
	lastPatch := time.Time{}
	lastActivity := time.Now()
	dirty := false

	buildProgressCard := func(title, color, bodyMD string, btns []feishu.ChoiceButton) map[string]any {
		sub := fmt.Sprintf("Run %s · Session #%s", run.RunID, truncateID(binding.SessionID))
		if binding.Model != "" {
			sub += " · " + binding.Model
		}
		footer := fmt.Sprintf("OpenReins · %s · Tools %d · Reply to continue", binding.Harness, toolCount)
		if len(btns) > 0 {
			return feishu.BuildActionCardV2(title, sub, bodyMD, footer, color, btns)
		}
		return feishu.BuildCardV2(title, sub, bodyMD, footer, color, nil)
	}

	buildRecoveryButtons := func() []feishu.ChoiceButton {
		return []feishu.ChoiceButton{
			{
				Label: "同步最新结果 · Sync",
				Type:  "primary",
				Value: map[string]any{
					"action":     "reins_sync_session",
					"chat_id":    chatID,
					"harness":    binding.Harness,
					"scope":      binding.Scope,
					"session_id": binding.SessionID,
					"root_id":    binding.RootID,
				},
			},
			{
				Label: "继续执行 · Resume",
				Type:  "default",
				Value: map[string]any{
					"action":     "reins_resume_session",
					"chat_id":    chatID,
					"harness":    binding.Harness,
					"scope":      binding.Scope,
					"session_id": binding.SessionID,
					"root_id":    binding.RootID,
				},
			},
			{
				Label: "终止运行 · Stop",
				Type:  "danger",
				Value: map[string]any{
					"action":     "reins_stop_session",
					"chat_id":    chatID,
					"run_id":     run.RunID,
					"session_id": binding.SessionID,
				},
			},
		}
	}

	ticker := time.NewTicker(2 * time.Second)
	defer ticker.Stop()

	for {
		select {
		case <-wctx.Done():
			if c.isWatchSuperseded(myWatch) {
				return
			}
			if replyMID != "" {
				body := strings.TrimSpace(textBuf.String())
				if body == "" {
					body = "_Stream watcher interrupted while waiting for completion. Click **Sync** below to pull the latest session result._"
				} else {
					body += "\n\n_(Stream watcher interrupted — click **Sync** to check latest output)_"
				}
				_ = client.PatchCard(context.Background(), replyMID, buildProgressCard("Stalled / Interrupted · "+binding.Harness, "orange", body, buildRecoveryButtons()))
			}
			return

		case ev := <-ch:
			lastActivity = time.Now()
			if ev.SessionID != "" && ev.SessionID != binding.SessionID {
				if curWatchKey != "" {
					c.unregisterActiveWatch(curWatchKey, myWatch)
				}
				binding.SessionID = ev.SessionID
				c.sessions.Bind(binding, []string{replyMID}, threadID, rootID, chatID)
				curWatchKey = watcherKey(chatID, binding.Harness, binding.SessionID)
				if curWatchKey != "" {
					c.registerActiveWatch(curWatchKey, myWatch, client, binding.Harness, binding.SessionID)
				}
			}
			if ev.LinkedRunID != "" {
				linkedRunID = ev.LinkedRunID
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
						dirty = true
					}
				}
			case "tool_call":
				if ev.Event.ToolName != "tool_output" && ev.Event.ToolName != "tool_result" {
					key := firstString(ev.Event.ToolID, fmt.Sprintf("idx_%d_%s", ev.Event.Index, ev.Event.ToolName))
					if !seenTools[key] {
						seenTools[key] = true
						toolCount++
						lastToolName = ev.Event.ToolName
						dirty = true
					}
				}
			case "error":
				if msg := strings.TrimSpace(ev.Event.Content); msg != "" {
					errMsgs = append(errMsgs, msg)
					dirty = true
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
			case "question_request":
				aid := ev.Event.ApprovalID
				if aid != "" && !seenApproval[aid] {
					seenApproval[aid] = true
					qCard := c.buildQuestionCard(chatID, binding.Harness, binding.SessionID, aid, ev.Event.Questions, nil, nil)
					if qMsgID, rerr := client.ReplyCard(wctx, replyMID, chatID, qCard); rerr == nil && qMsgID != "" {
						c.sessions.Bind(binding, []string{qMsgID}, threadID, rootID, chatID)
						c.setPendingChatQuestion(chatID, aid, qMsgID)
					} else {
						c.setPendingChatQuestion(chatID, aid, "")
					}
				}
			case "approval_resolved":
				c.clearPendingChatQuestion(chatID, ev.Event.ApprovalID)
			}

			if lastStatus == "completed" || lastStatus == "cancelled" || lastStatus == "error" {
				rawBody := strings.TrimSpace(textBuf.String())
				cleanBody, taggedDocs, taggedSheets := feishu.ParseFeishuArtifacts(rawBody)
				finalBody := cleanBody
				var pubButtons []feishu.ChoiceButton
				var pubSummary string

				if lastStatus == "completed" && run.PipelineRole != "reviewer" {
					runSnap, ok := c.harnessMgr.GetRun(run.RunID)
					if !ok {
						runSnap = run
					}
					pubButtons, pubSummary = c.publishFeishuRunArtifacts(
						wctx, client, binding, chatID, replyMID, promptText,
						rawBody, cleanBody, taggedDocs, taggedSheets, runSnap, false,
					)
				}

				if len(errMsgs) > 0 {
					errBlock := "```text\n" + strings.Join(errMsgs, "\n") + "\n```"
					if finalBody == "" {
						finalBody = "**Error**\n" + errBlock
					} else {
						finalBody += "\n\n**Error**\n" + errBlock
					}
				}
				if pubSummary != "" {
					if finalBody != "" {
						finalBody += "\n\n" + pubSummary
					} else {
						finalBody = pubSummary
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
				var actionBtns []feishu.ChoiceButton

				if lastStatus == "error" || len(errMsgs) > 0 {
					title = "Error · " + binding.Harness
					color = "red"
				} else if lastStatus == "cancelled" {
					title = "Cancelled · " + binding.Harness
					color = "orange"
				} else if run.PipelineRole == "reviewer" {
					title = "Review Complete · " + binding.Harness
					if strings.Contains(finalBody, "CHANGES_REQUESTED") {
						color = "orange"
					}
					c.saveReviewRecord(reviewRecord{
						ReviewRunID:     run.RunID,
						ReviewerHarness: binding.Harness,
						WriterHarness:   run.OriginHarness,
						WriterSessionID: run.OriginSessionID,
						WriterScope:     run.OriginScope,
						RootID:          run.RootID,
						SubPath:         run.SubPath,
						ReviewText:      finalBody,
					})
					if run.OriginHarness != "" {
						actionBtns = []feishu.ChoiceButton{
							{
								Label: fmt.Sprintf("一键让 %s 修复", run.OriginHarness),
								Type:  "primary",
								Value: map[string]any{
									"action":        "reins_apply_review_fix",
									"chat_id":       chatID,
									"review_run_id": run.RunID,
								},
							},
							{
								Label: "忽略 / 通过 · Dismiss",
								Type:  "default",
								Value: map[string]any{
									"action":        "reins_dismiss_review",
									"chat_id":       chatID,
									"review_run_id": run.RunID,
								},
							},
						}
					}
				} else if run.AutoReview && run.PipelineRole == "writer" {
					title = "Stage 1/2 Completed · " + binding.Harness
					actionBtns = append(actionBtns, pubButtons...)
				} else {
					if run.PipelineRole == "fixer" {
						title = "Fix Completed · " + binding.Harness
					}
					actionBtns = append(actionBtns, pubButtons...)
					revH := harness.DefaultReviewerFor(binding.Harness)
					actionBtns = append(actionBtns, feishu.ChoiceButton{
						Label: fmt.Sprintf("让 %s Review 改动", revH),
						Type:  "default",
						Value: map[string]any{
							"action":            "reins_trigger_review",
							"chat_id":           chatID,
							"source_harness":    binding.Harness,
							"source_session_id": binding.SessionID,
							"source_scope":      binding.Scope,
							"root_id":           binding.RootID,
							"reviewer_harness":  revH,
						},
					})
					if len(pubButtons) == 0 {
						actionBtns = append(actionBtns, feishu.ChoiceButton{
							Label: "生成飞书云文档",
							Type:  "default",
							Value: map[string]any{
								"action":     "reins_export_feishu_doc",
								"chat_id":    chatID,
								"harness":    binding.Harness,
								"scope":      binding.Scope,
								"session_id": binding.SessionID,
								"root_id":    binding.RootID,
							},
						})
					}
				}

				chunks := feishu.ChunkMarkdownSafe(finalBody, 3200)
				if replyMID != "" {
					if perr := client.PatchCard(wctx, replyMID, buildProgressCard(title, color, chunks[0], actionBtns)); perr != nil {
						log.Printf("feishu ws: patch card err=%v", perr)
					}
				}
				var extraIDs []string
				for i := 1; i < len(chunks); i++ {
					partTitle := fmt.Sprintf("%s (%d/%d)", title, i+1, len(chunks))
					if mid, rerr := client.ReplyCard(wctx, replyMID, chatID, buildProgressCard(partTitle, color, chunks[i], nil)); rerr == nil && mid != "" {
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

				// If Stage 1 of a Pipeline completed cleanly, attach Stage 2 reviewer card & watcher.
				if lastStatus == "completed" && run.AutoReview && run.PipelineRole == "writer" {
					for w := 0; w < 10 && linkedRunID == ""; w++ {
						if curRun, ok := c.harnessMgr.GetRun(run.RunID); ok && curRun.LinkedRunID != "" {
							linkedRunID = curRun.LinkedRunID
							break
						}
						time.Sleep(150 * time.Millisecond)
					}
					if linkedRunID != "" {
						if revRun, ok := c.harnessMgr.GetRun(linkedRunID); ok {
							revAck := feishu.BuildCardV2(
								"Stage 2/2 · Reviewing with "+revRun.Harness,
								fmt.Sprintf("Inspecting diff from %s #%s (Read-Only)", binding.Harness, truncateID(binding.SessionID)),
								"_正在自动审阅改动并生成 Findings 报告…_",
								"OpenReins Pipeline",
								"blue",
								nil,
							)
							revMID, _ := client.ReplyCard(wctx, replyMID, chatID, revAck)
							revBinding := feishu.SessionBinding{
								Harness:   revRun.Harness,
								Scope:     revRun.Scope,
								SessionID: revRun.SessionID,
								RootID:    binding.RootID,
							}
							if revMID != "" {
								c.sessions.Bind(revBinding, []string{revMID}, threadID, rootID, chatID)
							}
							go c.watchRunToFeishu(client, revBinding, chatID, revMID, threadID, rootID, livingDoc, "Auto-Review", revRun)
						}
					}
				}
				return
			}

		case <-ticker.C:
			if c.isWatchSuperseded(myWatch) {
				return
			}
			idleLimit := 15 * time.Minute
			if lastStatus == "waiting_approval" {
				idleLimit = 2 * time.Hour
			}
			if time.Since(lastActivity) > idleLimit {
				if replyMID != "" {
					body := strings.TrimSpace(textBuf.String())
					if body == "" {
						body = fmt.Sprintf("_超过 %s 无新事件响应（已统计工具调用 %d 次）。请点击下方按钮同步最新状态、续接或终止。_", idleLimit, toolCount)
					} else {
						body += fmt.Sprintf("\n\n_(已超过 %s 无新响应 — 可点击下方按钮同步最新状态、续接或终止)_", idleLimit)
					}
					_ = client.PatchCard(context.Background(), replyMID, buildProgressCard("Stalled · "+binding.Harness, "orange", body, buildRecoveryButtons()))
				}
				return
			}
			if dirty && replyMID != "" && time.Since(lastPatch) >= 3*time.Second {
				dirty = false
				lastPatch = time.Now()
				if textBuf.Len() > 0 {
					chunks := feishu.ChunkMarkdownSafe(textBuf.String(), 3200)
					_ = client.PatchCard(wctx, replyMID, buildProgressCard("Streaming · "+binding.Harness, "blue", chunks[0], nil))
				} else if toolCount > 0 {
					statusBody := fmt.Sprintf("_⚙️ 正在执行中 · 已调用 **%d** 个工具（最新：`%s`）…_", toolCount, firstString(lastToolName, "tool"))
					_ = client.PatchCard(wctx, replyMID, buildProgressCard("Running · "+binding.Harness, "blue", statusBody, nil))
				}
			}
		}
	}
}

func (c *HostEntryController) buildSyncedSessionCard(ctx context.Context, chatID, harnessName, scopeName, sessionID, rootID string) (map[string]any, string) {
	if strings.TrimSpace(sessionID) == "" {
		if last, ok := c.sessions.LastSession(chatID); ok {
			harnessName = firstString(harnessName, last.Harness)
			scopeName = firstString(scopeName, last.Scope)
			sessionID = last.SessionID
			rootID = firstString(rootID, last.RootID)
		}
	}
	if strings.TrimSpace(sessionID) == "" {
		return feishu.BuildCardV2("未找到会话", "Sync Session", "当前会话没有绑定的历史 Session ID，请先发送一条任务或引用回复某张卡片。", "OpenReins Sync", "orange", nil), "未找到可同步的会话"
	}

	evs, err := c.harnessMgr.GetTranscript(ctx, harnessName, scopeName, sessionID)
	if err != nil {
		return feishu.BuildCardV2("同步失败 · "+harnessName, "#"+truncateID(sessionID), err.Error(), "OpenReins Sync", "red", nil), "同步会话失败"
	}

	// Collect events after the last user prompt (falling back to the turn containing the latest assistant_text)
	lastUserIdx := -1
	for i := len(evs) - 1; i >= 0; i-- {
		if evs[i].Kind == "user" {
			lastUserIdx = i
			break
		}
	}
	collectFrom := lastUserIdx + 1
	collectTurn := func(start int) ([]string, int) {
		var texts []string
		tools := 0
		seenT := make(map[string]bool)
		for i := start; i < len(evs); i++ {
			switch evs[i].Kind {
			case "assistant_text":
				if s := strings.TrimSpace(evs[i].Content); s != "" {
					texts = append(texts, s)
				}
			case "tool_call":
				if evs[i].ToolName != "tool_output" && evs[i].ToolName != "tool_result" {
					k := firstString(evs[i].ToolID, fmt.Sprintf("idx_%d_%s", evs[i].Index, evs[i].ToolName))
					if !seenT[k] {
						seenT[k] = true
						tools++
					}
				}
			}
		}
		return texts, tools
	}

	texts, toolCnt := collectTurn(collectFrom)
	if len(texts) == 0 && lastUserIdx > 0 {
		prevUser := -1
		for i := lastUserIdx - 1; i >= 0; i-- {
			if evs[i].Kind == "user" {
				prevUser = i
				break
			}
		}
		if prevTexts, prevTools := collectTurn(prevUser + 1); len(prevTexts) > 0 {
			texts = prevTexts
			if prevTools > toolCnt {
				toolCnt = prevTools
			}
		}
	}

	isStillRunning := false
	if sessions, lerr := c.harnessMgr.ListSessions(ctx, harnessName, 40); lerr == nil {
		lowSID := strings.ToLower(sessionID)
		for _, s := range sessions {
			if strings.EqualFold(s.ID, sessionID) || strings.HasPrefix(strings.ToLower(s.ID), lowSID) {
				if s.Status == "running" {
					isStillRunning = true
				}
				break
			}
		}
	}
	if !isStillRunning {
		for _, ar := range c.harnessMgr.ActiveRuns() {
			if ar.SessionID == sessionID && (ar.Status == "running" || ar.Status == "waiting_approval") {
				isStillRunning = true
				break
			}
		}
	}

	title := "Synced Result · " + harnessName
	color := "green"
	toast := "已同步最新会话结果"
	if isStillRunning {
		title = "Still Running · " + harnessName
		color = "blue"
		toast = "该会话仍在运行中"
	} else if len(texts) == 0 {
		title = "Synced Status · " + harnessName
		color = "orange"
	}

	body := strings.Join(texts, "\n\n")
	if body == "" {
		if isStillRunning {
			body = fmt.Sprintf("_会话仍在后台运行中（本轮已调用 **%d** 个工具），暂未输出最终正文；请稍后再点 **Sync** 或直接追问。_", toolCnt)
		} else {
			body = fmt.Sprintf("_本轮已调用 **%d** 个工具，未检测到最终正文输出；可点击 **Resume** 让 Agent 汇总结果。_", toolCnt)
		}
	}
	chunks := feishu.ChunkMarkdownSafe(body, 3200)
	revH := harness.DefaultReviewerFor(harnessName)
	btns := []feishu.ChoiceButton{
		{
			Label: fmt.Sprintf("让 %s Review 改动", revH),
			Type:  "default",
			Value: map[string]any{
				"action":            "reins_trigger_review",
				"chat_id":           chatID,
				"source_harness":    harnessName,
				"source_session_id": sessionID,
				"source_scope":      scopeName,
				"root_id":           rootID,
				"reviewer_harness":  revH,
			},
		},
		{
			Label: "生成飞书云文档",
			Type:  "default",
			Value: map[string]any{
				"action":     "reins_export_feishu_doc",
				"chat_id":    chatID,
				"harness":    harnessName,
				"scope":      scopeName,
				"session_id": sessionID,
				"root_id":    rootID,
			},
		},
		{
			Label: "刷新 · Sync",
			Type:  "primary",
			Value: map[string]any{
				"action":     "reins_sync_session",
				"chat_id":    chatID,
				"harness":    harnessName,
				"scope":      scopeName,
				"session_id": sessionID,
				"root_id":    rootID,
			},
		},
	}
	sub := fmt.Sprintf("Session #%s · Tools %d", truncateID(sessionID), toolCnt)
	footer := fmt.Sprintf("OpenReins Sync · %s · Tools %d · Reply to continue", harnessName, toolCnt)
	return feishu.BuildActionCardV2(title, sub, chunks[0], footer, color, btns), toast
}

func (c *HostEntryController) resumeSessionAsync(
	client *feishu.Client,
	chatID, harnessName, scopeName, sessionID, rootID, livingDoc string,
) {
	ctx, cancel := context.WithTimeout(context.Background(), 2*time.Minute)
	defer cancel()
	prefs := c.sessions.GetPrefs(chatID)
	effH := firstString(harnessName, prefs.Harness, "antigravity")
	effRoot := firstString(rootID, prefs.RootID)
	prompt := "请继续完成刚才未完成的任务，并给出完整清晰的最终结果汇总。"
	run, err := c.harnessMgr.StartRun(ctx, harness.RunRequest{
		Harness:        effH,
		Scope:          scopeName,
		RootID:         effRoot,
		SubPath:        prefs.SubPath,
		SessionID:      sessionID,
		Prompt:         prompt,
		Model:          prefs.Model,
		Effort:         prefs.Effort,
		PermissionMode: prefs.PermissionMode,
	})
	if err != nil {
		if chatID != "" {
			_, _ = client.ReplyCard(ctx, "", chatID, feishu.BuildCardV2("Resume Failed", effH, err.Error(), "", "red", nil))
		}
		return
	}
	ack := feishu.BuildCardV2(
		"Resuming · "+effH,
		fmt.Sprintf("Run %s · Session #%s", run.RunID, truncateID(run.SessionID)),
		"**Prompt**: "+prompt+"\n\n_已续接该会话继续执行，稍后自动推送结果…_",
		"OpenReins · Reply to continue",
		"blue",
		nil,
	)
	mid, _ := client.ReplyCard(ctx, "", chatID, ack)
	binding := feishu.SessionBinding{Harness: effH, Scope: run.Scope, SessionID: run.SessionID, RootID: effRoot, Model: prefs.Model}
	if mid != "" {
		c.sessions.Bind(binding, []string{mid}, "", "", chatID)
	}
	go c.watchRunToFeishu(client, binding, chatID, mid, "", "", livingDoc, prompt, run)
}

func (c *HostEntryController) findCatalogWithRefresh(harnessID string, refresh bool) (harness.HarnessCatalog, bool) {
	for _, cat := range c.harnessMgr.CatalogsWithRefresh(refresh) {
		if cat.Harness == harnessID {
			return cat, true
		}
	}
	return harness.HarnessCatalog{}, false
}

func (c *HostEntryController) findCatalog(harnessID string) (harness.HarnessCatalog, bool) {
	return c.findCatalogWithRefresh(harnessID, false)
}

func (c *HostEntryController) buildHelpCard(chatID, activeHarness, activeRoot, activeProject, activeSubPath, activeModel, activeEffort, activePerm string) map[string]any {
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
	projDesc := activeRoot
	if activeProject != "" {
		projDesc = activeProject
		if activeSubPath != "" {
			projDesc += " (`" + activeSubPath + "`)"
		}
	}

	var sb strings.Builder
	sb.WriteString(fmt.Sprintf("**Active**: Harness `%s` · Project %s · Model `%s` · Mode `%s`\n", activeHarness, projDesc, modelDesc, modeDesc))
	if qSummary := c.activeQuotaInline(context.Background(), activeHarness, ""); qSummary != "" {
		sb.WriteString(fmt.Sprintf("**Quota**: %s\n", qSummary))
	}
	sb.WriteString("\n**Remote Control Commands**\n")
	sb.WriteString("- `help` / `帮助` / `/reins help` — Show this command card\n")
	sb.WriteString("- `项目` / `projects` / `/reins projects` — Discover projects & auto-create dedicated Feishu group chats\n")
	sb.WriteString("- `建群 <项目名|#N>` / `一键建群` — Auto-create project group chat & invite you\n")
	sb.WriteString("- `hosts` / `roots` / `/reins cd <root_id>` — Host GPU/RAM status & workspace roots\n")
	sb.WriteString("- `/reins use <harness>` or `@codex` / `@claude` / `@ag` — Switch active harness (or `@codex <task>` for one-off run)\n")
	sb.WriteString("- `models` / `模型` / `刷新模型` / `/reins models` — Interactive Model Picker card\n")
	sb.WriteString("- `额度` / `/quota` / `刷新额度` — Remaining 5h / weekly quota, API balance, context & tok/s\n")
	sb.WriteString("- `同步` / `/sync` — Pull latest completed output or live status from active session\n")
	sb.WriteString("- `/model <id|#N> [effort]` — Set model & effort (`low`/`medium`/`high`/`xhigh`/`reset`)\n")
	sb.WriteString("- `/mode [perm]` — List or set permission mode (`plan`/`default`/`hitl`/`auto`/`turbo`)\n")
	sb.WriteString("- `sessions` / `/reins sessions` — Recent numbered sessions (`#1 <task>`, click Pin, or quote-reply card)\n")
	sb.WriteString("- `转飞书文档` / `/doc` — Publish recent output & Markdown/CSV files as native Feishu Cloud Doc & Sheet to group\n")
	sb.WriteString("- `/pipeline <task>` / `自动审阅` — Stage 1 Write → Stage 2 Cross-Harness Review (+ 1-Click Fix)\n")
	sb.WriteString("- `审阅` / `/reins review` — Run read-only review on the latest or quoted session\n")
	sb.WriteString("- `/reins handoff <harness> <task>` — Hand off quoted/last session to another harness\n")
	sb.WriteString("- `clear` / `/clear` / `/new <task>` — Reset continuation pointer or start a fresh session\n")
	sb.WriteString("- **Images & Files**: Send images, rich-text (`post`) with images, or files directly (or after a text prompt)\n")

	if cat, ok := c.findCatalog(activeHarness); ok && len(cat.Actions) > 0 {
		sb.WriteString(fmt.Sprintf("\n**CLI `/` Slash Commands (`%s`)**\n", activeHarness))
		for _, act := range cat.Actions {
			sb.WriteString(fmt.Sprintf("- `%s` — %s\n", act.Command, act.Description))
		}
	}
	sb.WriteString("\n**Workspace `@` Mentions**\n")
	sb.WriteString("- Use `@path/to/file` anywhere in your message (e.g. `explain @internal/entry/runtime.go`) to attach files.\n")
	sb.WriteString("- Prefix with `@codex <task>`, `@claude <task>`, or `@ag <task>` to route directly to that harness.")

	buttons := []feishu.ChoiceButton{
		{
			Label: "项目群管理 · Projects",
			Type:  "primary",
			Value: map[string]any{
				"action":  "reins_open_projects",
				"chat_id": chatID,
			},
		},
		{
			Label: "切换 Auto-Review",
			Type:  "default",
			Value: map[string]any{
				"action":  "reins_toggle_autoreview",
				"chat_id": chatID,
			},
		},
	}
	return feishu.BuildActionCardV2("OpenReins Remote Console", "Commands, Projects, Models & Media", sb.String(), "OpenReins v1", "blue", buttons)
}

func (c *HostEntryController) buildModelsCard(chatID, targetHarness, activeModel, activeEffort string, refresh bool) (map[string]any, []string) {
	cat, ok := c.findCatalogWithRefresh(targetHarness, refresh)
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
	if qSummary := c.activeQuotaInline(context.Background(), targetHarness, ""); qSummary != "" {
		sb.WriteString(fmt.Sprintf("\n**Quota**: %s", qSummary))
	}
	sb.WriteString("\n\n")

	lastCategory := ""
	const maxDisplayedModels = 24
	addOption := func(opt harness.ModelOption) {
		canon := opt.ID
		if canon == "" || seen[canon] {
			return
		}
		seen[canon] = true
		ids = append(ids, canon)
		idx := len(ids)
		if idx > maxDisplayedModels {
			return
		}
		if opt.Category != "" && opt.Category != lastCategory {
			if lastCategory != "" {
				sb.WriteByte('\n')
			}
			sb.WriteString(fmt.Sprintf("**%s**\n", opt.Category))
			lastCategory = opt.Category
		}

		var metaParts []string
		isOrch := strings.HasPrefix(canon, "orchestrator:") || strings.Contains(strings.ToLower(opt.Category), "orchestrator")
		if isOrch && opt.ThinkingModel != "" {
			metaParts = append(metaParts, "_(Planner: "+opt.ThinkingModel+")_")
		}
		if len(opt.Efforts) > 0 {
			metaParts = append(metaParts, "["+strings.Join(opt.Efforts, "/")+"]")
		} else {
			metaParts = append(metaParts, "_(Fixed tier)_")
		}

		sb.WriteString(fmt.Sprintf("%d. `%s` — **%s** %s\n", idx, canon, opt.Label, strings.Join(metaParts, " ")))
		if isOrch && opt.Description != "" {
			sb.WriteString(fmt.Sprintf("   ↳ %s\n", opt.Description))
		}
		if len(buttons) < 8 {
			btnType := "default"
			if canon == activeModel || opt.ID == activeModel {
				btnType = "primary"
			}
			buttons = append(buttons, feishu.ChoiceButton{
				Label: fmt.Sprintf("#%d %s", idx, shortModelLabel(opt.Label)),
				Type:  btnType,
				Value: map[string]any{
					"action":  "reins_select_model",
					"chat_id": chatID,
					"harness": targetHarness,
					"model":   canon,
					"effort":  opt.DefaultEffort,
				},
			})
		}
	}

	for _, m := range cat.Models {
		if len(m.Submodels) > 0 {
			for _, sm := range m.Submodels {
				addOption(sm)
			}
			continue
		}
		if m.ID == "" {
			effStr := ""
			if len(m.Efforts) > 0 {
				effStr = " [" + strings.Join(m.Efforts, "/") + "]"
			}
			sb.WriteString(fmt.Sprintf("0. `reset` — **%s**%s\n", m.Label, effStr))
			continue
		}
		addOption(m)
	}
	if len(ids) == 0 {
		sb.WriteString("_This harness uses its host profile default model._\n")
	} else if len(ids) > maxDisplayedModels {
		sb.WriteString(fmt.Sprintf("\n_… plus %d more live models (use `/model <id>` or Web Model Picker to search all %d models)_\n", len(ids)-maxDisplayedModels, len(ids)))
	}
	sb.WriteString("\nSwitch with button below or `/reins model #1` · `/model <id> [effort]` · `/model reset` · `刷新模型`")
	buttons = append(buttons, feishu.ChoiceButton{
		Label: "刷新模型列表 · Refresh",
		Type:  "default",
		Value: map[string]any{
			"action":  "reins_refresh_models",
			"chat_id": chatID,
			"harness": targetHarness,
		},
	})
	return feishu.BuildActionCardV2("Model Picker · "+targetHarness, "Click a button or send `/model #N`", sb.String(), "OpenReins Remote Console", "blue", buttons), ids
}

func formatCompactTokensGo(n int64) string {
	if n <= 0 {
		return "0"
	}
	if n >= 1_000_000 {
		return strings.TrimSuffix(fmt.Sprintf("%.1f", float64(n)/1_000_000), ".0") + "M"
	}
	if n >= 1_000 {
		return strings.TrimSuffix(fmt.Sprintf("%.1f", float64(n)/1_000), ".0") + "k"
	}
	return fmt.Sprintf("%d", n)
}

func formatResetETAGo(resetsAt int64) string {
	if resetsAt <= 0 {
		return ""
	}
	diff := resetsAt - time.Now().Unix()
	if diff <= 0 {
		return "Reset ready"
	}
	mins := (diff + 59) / 60
	if mins < 60 {
		return fmt.Sprintf("%dm后重置", mins)
	}
	hrs := mins / 60
	remM := mins % 60
	if hrs < 24 {
		if remM > 0 {
			return fmt.Sprintf("%dh%dm后重置", hrs, remM)
		}
		return fmt.Sprintf("%dh后重置", hrs)
	}
	days := hrs / 24
	remH := hrs % 24
	if remH > 0 {
		return fmt.Sprintf("%dd%dh后重置", days, remH)
	}
	return fmt.Sprintf("%dd后重置", days)
}

func formatQuotaInline(q harness.HarnessQuota) string {
	var parts []string
	if q.PrimaryWindow != nil && q.PrimaryWindow.RemainingPercent != nil {
		parts = append(parts, fmt.Sprintf("5h 剩 %.0f%%", *q.PrimaryWindow.RemainingPercent))
		if q.SecondaryWindow != nil && q.SecondaryWindow.RemainingPercent != nil {
			parts = append(parts, fmt.Sprintf("周剩 %.0f%%", *q.SecondaryWindow.RemainingPercent))
		}
	}
	if q.BalanceText != "" {
		parts = append(parts, q.BalanceText)
	}
	if q.Tokens5h > 0 || q.Tokens7d > 0 {
		if len(parts) == 0 {
			parts = append(parts, fmt.Sprintf("5h %s · 周 %s", formatCompactTokensGo(q.Tokens5h), formatCompactTokensGo(q.Tokens7d)))
		} else {
			parts = append(parts, fmt.Sprintf("5h %s", formatCompactTokensGo(q.Tokens5h)))
		}
	}
	if q.ContextUsed > 0 && q.ContextLimit > 0 {
		pct := float64(q.ContextUsed) / float64(q.ContextLimit) * 100
		parts = append(parts, fmt.Sprintf("Ctx %.0f%%", pct))
	}
	if q.LastTokPerSec > 0 {
		parts = append(parts, fmt.Sprintf("%.1f tok/s", q.LastTokPerSec))
	}
	if len(parts) == 0 {
		return "Ready"
	}
	return strings.Join(parts, " · ")
}

func (c *HostEntryController) activeQuotaInline(ctx context.Context, targetHarness, sessionID string) string {
	if c == nil || c.harnessMgr == nil {
		return ""
	}
	qCtx, cancel := context.WithTimeout(ctx, 2*time.Second)
	defer cancel()
	list := c.harnessMgr.Quotas(qCtx, targetHarness, sessionID, false)
	for _, q := range list {
		if strings.EqualFold(q.Harness, targetHarness) {
			return formatQuotaInline(q)
		}
	}
	return ""
}

func (c *HostEntryController) buildQuotaCard(ctx context.Context, chatID, targetHarness, sessionID string, refresh bool) map[string]any {
	qCtx, cancel := context.WithTimeout(ctx, 8*time.Second)
	defer cancel()
	list := c.harnessMgr.Quotas(qCtx, targetHarness, sessionID, refresh)

	var sb strings.Builder
	var active *harness.HarnessQuota
	for i := range list {
		if strings.EqualFold(list[i].Harness, targetHarness) {
			active = &list[i]
			break
		}
	}
	if active == nil && len(list) > 0 {
		active = &list[0]
	}

	if active != nil {
		sb.WriteString(fmt.Sprintf("**当前 Harness**: `%s`", active.Harness))
		if active.PlanType != "" {
			sb.WriteString(fmt.Sprintf(" · Plan `%s`", active.PlanType))
		}
		sb.WriteString("\n")
		if active.PrimaryWindow != nil && active.PrimaryWindow.RemainingPercent != nil {
			eta := formatResetETAGo(active.PrimaryWindow.ResetsAt)
			if eta != "" {
				eta = " (" + eta + ")"
			}
			sb.WriteString(fmt.Sprintf("- **5h 剩余**: **%.0f%%**%s · 5h Tokens `%s`\n", *active.PrimaryWindow.RemainingPercent, eta, formatCompactTokensGo(active.Tokens5h)))
		} else {
			sb.WriteString(fmt.Sprintf("- **5h 用量**: `%s` tokens\n", formatCompactTokensGo(active.Tokens5h)))
		}
		if active.SecondaryWindow != nil && active.SecondaryWindow.RemainingPercent != nil {
			eta := formatResetETAGo(active.SecondaryWindow.ResetsAt)
			if eta != "" {
				eta = " (" + eta + ")"
			}
			sb.WriteString(fmt.Sprintf("- **周额度剩余**: **%.0f%%**%s · 周 Tokens `%s`\n", *active.SecondaryWindow.RemainingPercent, eta, formatCompactTokensGo(active.Tokens7d)))
		} else {
			sb.WriteString(fmt.Sprintf("- **周用量**: `%s` tokens\n", formatCompactTokensGo(active.Tokens7d)))
		}
		if active.BalanceText != "" {
			sb.WriteString(fmt.Sprintf("- **API 余额**: `%s`\n", active.BalanceText))
		}
		if active.ContextLimit > 0 {
			pct := float64(active.ContextUsed) / float64(active.ContextLimit) * 100
			sb.WriteString(fmt.Sprintf("- **上下文窗口**: `%s` / `%s` (**%.0f%%**)\n", formatCompactTokensGo(active.ContextUsed), formatCompactTokensGo(active.ContextLimit), pct))
		} else if active.ContextUsed > 0 {
			sb.WriteString(fmt.Sprintf("- **当前上下文**: `%s`\n", formatCompactTokensGo(active.ContextUsed)))
		}
		if active.LastTokPerSec > 0 {
			sb.WriteString(fmt.Sprintf("- **最近吞吐**: `%.1f tok/s`\n", active.LastTokPerSec))
		}
		if active.Source != "" {
			sb.WriteString(fmt.Sprintf("- **数据来源**: `%s`\n", active.Source))
		}
	}

	if len(list) > 1 {
		sb.WriteString("\n**其他 Harness 概览**\n")
		for _, q := range list {
			if active != nil && q.Harness == active.Harness {
				continue
			}
			line := formatQuotaInline(q)
			if q.PlanType != "" {
				line = q.PlanType + " · " + line
			}
			sb.WriteString(fmt.Sprintf("- `%s`: %s\n", q.Harness, line))
		}
	}

	buttons := []feishu.ChoiceButton{
		{
			Label: "刷新额度 · Refresh",
			Type:  "primary",
			Value: map[string]any{
				"action":  "reins_refresh_quota",
				"chat_id": chatID,
				"harness": targetHarness,
			},
		},
		{
			Label: "切换模型 · Models",
			Type:  "default",
			Value: map[string]any{
				"action":  "reins_open_models",
				"chat_id": chatID,
				"harness": targetHarness,
			},
		},
	}
	subtitle := "5h / Weekly Quota & Throughput"
	if targetHarness != "" {
		subtitle = targetHarness + " · " + subtitle
	}
	return feishu.BuildActionCardV2("Harness Quota · 额度与用量", subtitle, sb.String(), "OpenReins Telemetry", "blue", buttons)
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

// DiscoveredProject describes a project directory under an authorized workspace root.
type DiscoveredProject struct {
	Key          string
	Name         string
	DisplayPath  string
	RootID       string
	SubPath      string
	AbsPath      string
	SessionCount int
	LastActive   int64
	BoundChatID  string
}

func isProjectMarkerDir(absPath string) bool {
	markers := []string{".git", "go.mod", "package.json", "pyproject.toml", "Cargo.toml", "CLAUDE.md", "AGENTS.md"}
	for _, m := range markers {
		if _, err := os.Stat(filepath.Join(absPath, m)); err == nil {
			return true
		}
	}
	return false
}

func shouldSkipProjectDirName(name string) bool {
	if name == "" || strings.HasPrefix(name, ".") || strings.HasPrefix(name, "_") {
		return true
	}
	switch strings.ToLower(name) {
	case "node_modules", "vendor", "dist", "build", "target", "archive", "venv", ".venv", "__pycache__":
		return true
	}
	return false
}

func (c *HostEntryController) absPathForProject(rootID, subPath string) string {
	info := c.harnessMgr.HostInfo()
	for _, r := range info.Roots {
		if r.ID == rootID {
			if strings.TrimSpace(subPath) == "" {
				return filepath.Clean(r.Path)
			}
			return filepath.Clean(filepath.Join(r.Path, filepath.FromSlash(subPath)))
		}
	}
	return ""
}

func sessionMatchesProject(sessCWD, projAbs string) bool {
	sc := strings.TrimRight(filepath.Clean(strings.TrimSpace(sessCWD)), `/\`)
	pa := strings.TrimRight(filepath.Clean(strings.TrimSpace(projAbs)), `/\`)
	if sc == "" || pa == "" {
		return false
	}
	return strings.EqualFold(sc, pa) || strings.HasPrefix(strings.ToLower(sc), strings.ToLower(pa)+string(filepath.Separator))
}

func (c *HostEntryController) discoverProjects(ctx context.Context) []DiscoveredProject {
	info := c.harnessMgr.HostInfo()
	byKey := make(map[string]*DiscoveredProject)

	addProj := func(root protocol.WorkspaceRoot, sub string) {
		sub = filepath.ToSlash(strings.Trim(strings.TrimSpace(sub), `/\`))
		if sub == "" || sub == "." {
			return
		}
		abs := filepath.Clean(filepath.Join(root.Path, filepath.FromSlash(sub)))
		key := root.ID + ":" + sub
		if _, exists := byKey[key]; exists {
			return
		}
		name := filepath.Base(abs)
		byKey[key] = &DiscoveredProject{
			Key:         key,
			Name:        name,
			DisplayPath: sub,
			RootID:      root.ID,
			SubPath:     sub,
			AbsPath:     abs,
		}
	}

	for _, r := range info.Roots {
		rootClean := filepath.Clean(r.Path)
		entries1, err := os.ReadDir(rootClean)
		if err != nil {
			continue
		}
		for _, d1 := range entries1 {
			if !d1.IsDir() || shouldSkipProjectDirName(d1.Name()) {
				continue
			}
			p1 := filepath.Join(rootClean, d1.Name())
			entries2, _ := os.ReadDir(p1)
			hasChildProject := false
			for _, d2 := range entries2 {
				if !d2.IsDir() || shouldSkipProjectDirName(d2.Name()) {
					continue
				}
				p2 := filepath.Join(p1, d2.Name())
				if isProjectMarkerDir(p2) {
					hasChildProject = true
					addProj(r, d1.Name()+"/"+d2.Name())
				}
			}
			if !hasChildProject && isProjectMarkerDir(p1) {
				addProj(r, d1.Name())
			}
		}
	}

	sessions, _ := c.harnessMgr.ListSessions(ctx, "", 80)
	for _, s := range sessions {
		sc := strings.TrimRight(strings.TrimSpace(s.CWD), `/\`)
		if sc == "" {
			continue
		}
		var best *DiscoveredProject
		bestLen := -1
		for _, p := range byKey {
			if sessionMatchesProject(sc, p.AbsPath) && len(p.AbsPath) > bestLen {
				best = p
				bestLen = len(p.AbsPath)
			}
		}
		if best == nil {
			for _, r := range info.Roots {
				rp := strings.TrimRight(filepath.Clean(r.Path), `/\`)
				if len(sc) > len(rp) && strings.HasPrefix(strings.ToLower(sc), strings.ToLower(rp)+string(filepath.Separator)) {
					rel := filepath.ToSlash(strings.TrimPrefix(sc[len(rp):], string(filepath.Separator)))
					parts := strings.Split(rel, "/")
					if len(parts) > 2 {
						rel = parts[0] + "/" + parts[1]
					}
					if rel != "" {
						addProj(r, rel)
						best = byKey[r.ID+":"+rel]
					}
					break
				}
			}
		}
		if best != nil {
			best.SessionCount++
			if s.UpdatedAt > best.LastActive {
				best.LastActive = s.UpdatedAt
			}
		}
	}

	out := make([]DiscoveredProject, 0, len(byKey))
	for _, p := range byKey {
		if cid, ok := c.sessions.LookupProjectChat(p.Key); ok {
			p.BoundChatID = cid
		}
		out = append(out, *p)
	}
	sort.Slice(out, func(i, j int) bool {
		hi := out[i].SessionCount > 0
		hj := out[j].SessionCount > 0
		if hi != hj {
			return hi
		}
		if out[i].LastActive != out[j].LastActive {
			return out[i].LastActive > out[j].LastActive
		}
		if out[i].BoundChatID != "" != (out[j].BoundChatID != "") {
			return out[i].BoundChatID != ""
		}
		return strings.ToLower(out[i].DisplayPath) < strings.ToLower(out[j].DisplayPath)
	})
	return out
}

func (c *HostEntryController) resolveProjectTarget(ctx context.Context, chatID, targetRoot string, targetIdx int) (DiscoveredProject, error) {
	projects := c.discoverProjects(ctx)
	if len(projects) == 0 {
		return DiscoveredProject{}, fmt.Errorf("未在授权目录中找到项目")
	}
	if targetIdx > 0 {
		if key, ok := c.sessions.LookupProjectIndex(chatID, targetIdx); ok {
			for _, p := range projects {
				if p.Key == key {
					return p, nil
				}
			}
		}
		if targetIdx <= len(projects) {
			return projects[targetIdx-1], nil
		}
		return DiscoveredProject{}, fmt.Errorf("项目编号 #%d 不存在", targetIdx)
	}
	q := strings.ToLower(strings.TrimSpace(targetRoot))
	if q == "" {
		return DiscoveredProject{}, fmt.Errorf("请指定项目名称、路径或编号（先发 `项目` 查看）")
	}
	for _, p := range projects {
		if strings.ToLower(p.Key) == q || strings.ToLower(p.DisplayPath) == q || strings.ToLower(p.Name) == q {
			return p, nil
		}
	}
	for _, p := range projects {
		if strings.Contains(strings.ToLower(p.DisplayPath), q) || strings.Contains(strings.ToLower(p.Name), q) {
			return p, nil
		}
	}
	return DiscoveredProject{}, fmt.Errorf("未匹配到项目 %q，请发送 `项目` 查看列表", targetRoot)
}

func (c *HostEntryController) buildProjectsCard(ctx context.Context, chatID string) (map[string]any, []string) {
	projects := c.discoverProjects(ctx)
	var keys []string
	var sb strings.Builder
	var buttons []feishu.ChoiceButton

	if len(projects) == 0 {
		sb.WriteString("_暂未在工作区根目录下检测到项目（`.git` / `go.mod` / `package.json` 等）。_")
		return feishu.BuildCardV2("Workspace Projects", "OpenReins", sb.String(), "OpenReins Project Router", "blue", nil), nil
	}

	sb.WriteString("按项目创建专属飞书群组（Bot 会自动建群并拉你入群；群内可直接发送任务或截图，互不串线）：\n\n")
	maxShow := len(projects)
	if maxShow > 12 {
		maxShow = 12
	}
	for i := 0; i < maxShow; i++ {
		p := projects[i]
		keys = append(keys, p.Key)
		status := "未建群"
		if p.BoundChatID != "" {
			status = "已建群 `" + truncateID(p.BoundChatID) + "`"
		}
		sessBadge := ""
		if p.SessionCount > 0 {
			sessBadge = fmt.Sprintf(" · **%d sessions**", p.SessionCount)
		}
		sb.WriteString(fmt.Sprintf("%d. **%s** (`%s`)%s — %s\n", i+1, p.Name, p.DisplayPath, sessBadge, status))

		if len(buttons) < 6 {
			lbl := fmt.Sprintf("建群 · %s", p.Name)
			btnType := "default"
			if p.BoundChatID != "" {
				lbl = fmt.Sprintf("推送控制台 · %s", p.Name)
			} else if p.SessionCount > 0 {
				btnType = "primary"
			}
			buttons = append(buttons, feishu.ChoiceButton{
				Label: lbl,
				Type:  btnType,
				Value: map[string]any{
					"action":      "reins_open_project_group",
					"chat_id":     chatID,
					"project_key": p.Key,
				},
			})
		}
	}
	buttons = append(buttons, feishu.ChoiceButton{
		Label: "一键为活跃项目建群",
		Type:  "primary",
		Value: map[string]any{
			"action":  "reins_sync_project_groups",
			"chat_id": chatID,
		},
	})
	sb.WriteString("\n也可以发送 `建群 <项目名>` 或 `建群 #1` 手动创建对应项目群。")
	return feishu.BuildActionCardV2("Workspace Projects · 项目控制台", "每个项目独立飞书群 · 点击直接建群并拉你进入", sb.String(), "OpenReins Project Router", "blue", buttons), keys
}

func (c *HostEntryController) ensureProjectGroup(
	ctx context.Context,
	client *feishu.Client,
	proj DiscoveredProject,
	userOpenID, defaultHarness, defaultModel string,
) (string, bool, error) {
	if existingID, ok := c.sessions.LookupProjectChat(proj.Key); ok && existingID != "" {
		if client.ChatExists(ctx, existingID) {
			if userOpenID != "" {
				_ = client.AddChatMembers(ctx, existingID, []string{userOpenID})
			}
			c.sendProjectWelcomeCard(ctx, client, existingID, proj, defaultHarness, defaultModel, false)
			return existingID, false, nil
		}
		c.sessions.UnbindProjectChat(proj.Key)
	}

	if strings.TrimSpace(userOpenID) == "" {
		return "", false, fmt.Errorf("尚未获取到你的飞书 open_id：请先向机器人发送一条任意消息后再试")
	}

	groupName := "Reins · " + proj.Name
	desc := fmt.Sprintf("OpenReins 项目专属工作台 · %s (%s)", proj.AbsPath, proj.RootID)
	newChatID, err := client.CreateProjectChat(ctx, groupName, desc, userOpenID)
	if err != nil {
		return "", false, err
	}
	c.sessions.BindProjectChat(proj.Key, newChatID, feishu.ChatPrefs{
		RootID:         proj.RootID,
		SubPath:        proj.SubPath,
		ProjectName:    proj.Name,
		ProjectKey:     proj.Key,
		DedicatedGroup: true,
		Harness:        defaultHarness,
		Model:          defaultModel,
	})
	c.sendProjectWelcomeCard(ctx, client, newChatID, proj, defaultHarness, defaultModel, true)
	return newChatID, true, nil
}

func (c *HostEntryController) sendProjectWelcomeCard(
	ctx context.Context,
	client *feishu.Client,
	chatID string,
	proj DiscoveredProject,
	defaultHarness, defaultModel string,
	created bool,
) {
	prefs := c.sessions.GetPrefs(chatID)
	effHarness := firstString(prefs.Harness, defaultHarness)
	effModel := firstString(prefs.Model, defaultModel, "Profile Default")

	items, _ := c.harnessMgr.ListSessions(ctx, "", 40)
	var projSessions []harness.SessionSummary
	for _, s := range items {
		if sessionMatchesProject(s.CWD, proj.AbsPath) {
			projSessions = append(projSessions, s)
		}
	}

	var sb strings.Builder
	if created {
		sb.WriteString(fmt.Sprintf("已为项目 **`%s`** 创建专属群组！\n", proj.Name))
	} else {
		sb.WriteString(fmt.Sprintf("项目 **`%s`** 专属控制台已就绪。\n", proj.Name))
	}
	sb.WriteString(fmt.Sprintf("- **Workspace**: `%s` (`%s`)\n", proj.AbsPath, proj.RootID))
	sb.WriteString(fmt.Sprintf("- **Active Harness**: `%s` · **Model**: `%s`\n", effHarness, effModel))
	sb.WriteString("- **使用方式**: 在本群**直接发消息或图片**即可在本项目目录下执行，无需 `@机器人`。\n")

	var buttons []feishu.ChoiceButton
	var cache []feishu.SessionBinding
	if len(projSessions) > 0 {
		sb.WriteString("\n**本项目最近会话**：\n")
		limit := min(5, len(projSessions))
		for i := 0; i < limit; i++ {
			s := projSessions[i]
			sb.WriteString(fmt.Sprintf("%d. `%s` **#%s** · %s\n", i+1, s.Harness, truncateID(s.ID), s.Title))
			cache = append(cache, feishu.SessionBinding{Harness: s.Harness, Scope: s.Scope, SessionID: s.ID, RootID: proj.RootID, Title: s.Title})
			if len(buttons) < 4 {
				buttons = append(buttons, feishu.ChoiceButton{
					Label: fmt.Sprintf("绑定会话 #%d (%s)", i+1, truncateID(s.ID)),
					Type:  "default",
					Value: map[string]any{
						"action":     "reins_bind_session",
						"chat_id":    chatID,
						"harness":    s.Harness,
						"scope":      s.Scope,
						"session_id": s.ID,
						"title":      s.Title,
					},
				})
			}
		}
		c.sessions.SetListCache(chatID, cache)
	} else {
		sb.WriteString("\n_当前项目暂无历史会话，直接发送第一条指令即可开始。_")
	}
	buttons = append(buttons, feishu.ChoiceButton{
		Label: "查看/切换模型 · Models",
		Type:  "primary",
		Value: map[string]any{
			"action":  "reins_open_models",
			"chat_id": chatID,
			"harness": effHarness,
		},
	})
	card := feishu.BuildActionCardV2("Project · "+proj.Name, proj.DisplayPath, sb.String(), "发送 `sessions` / `models` / `help` 管理本项目", "blue", buttons)
	if _, err := client.ReplyCard(ctx, "", chatID, card); err != nil {
		log.Printf("feishu ws: welcome card chat=%s err=%v", chatID, err)
	}
}

func (c *HostEntryController) openOrCreateProjectGroupAsync(
	client *feishu.Client,
	originChatID, projKey, userOpenID, defaultHarness, defaultModel string,
) {
	ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
	defer cancel()

	proj, err := c.resolveProjectTarget(ctx, originChatID, projKey, 0)
	if err != nil {
		if originChatID != "" {
			_, _ = client.ReplyCard(ctx, "", originChatID, feishu.BuildCardV2("Project Not Found", projKey, err.Error(), "", "orange", nil))
		}
		return
	}
	groupChatID, created, err := c.ensureProjectGroup(ctx, client, proj, userOpenID, defaultHarness, defaultModel)
	if err != nil {
		log.Printf("feishu ws: create project group key=%s err=%v", projKey, err)
		if originChatID != "" {
			_, _ = client.ReplyCard(ctx, "", originChatID, feishu.BuildCardV2("创建项目群失败 · "+proj.Name, proj.DisplayPath, err.Error(), "请在飞书开放平台确认已开通 im:chat 权限并发布应用版本", "red", nil))
		}
		return
	}
	if originChatID != "" {
		msg := fmt.Sprintf("已定位到 **`Reins · %s`** (`%s`)，并已刷新群内控制台。", proj.Name, groupChatID)
		title := "Project Group Ready"
		if created {
			title = "Project Group Created"
			msg = fmt.Sprintf("已创建 **`Reins · %s`** (`%s`) 并拉你入群！请前往该群继续对话。", proj.Name, groupChatID)
		}
		_, _ = client.ReplyCard(ctx, "", originChatID, feishu.BuildCardV2(title, proj.DisplayPath, msg, "OpenReins Project Router", "green", nil))
	}
}

func (c *HostEntryController) runSyncActiveProjectGroups(
	ctx context.Context,
	client *feishu.Client,
	userOpenID, defaultHarness, defaultModel string,
) map[string]any {
	projects := c.discoverProjects(ctx)
	var targets []DiscoveredProject
	for _, p := range projects {
		if p.SessionCount > 0 {
			targets = append(targets, p)
		}
	}
	if len(targets) == 0 {
		for i := 0; i < len(projects) && i < 5; i++ {
			targets = append(targets, projects[i])
		}
	}
	if len(targets) > 6 {
		targets = targets[:6]
	}
	if len(targets) == 0 {
		return feishu.BuildCardV2("No Projects Found", "Sync Projects", "未检测到可建群的工作区项目。", "", "orange", nil)
	}

	var lines []string
	var errCount int
	for _, p := range targets {
		cid, created, err := c.ensureProjectGroup(ctx, client, p, userOpenID, defaultHarness, defaultModel)
		if err != nil {
			errCount++
			lines = append(lines, fmt.Sprintf("- **%s** (`%s`): 失败 — `%s`", p.Name, p.DisplayPath, err.Error()))
			continue
		}
		tag := "已存在"
		if created {
			tag = "新建并拉群"
		}
		lines = append(lines, fmt.Sprintf("- **%s** (`%s`): %s (`%s`)", p.Name, p.DisplayPath, tag, cid))
	}
	color := "green"
	if errCount == len(targets) {
		color = "red"
	} else if errCount > 0 {
		color = "orange"
	}
	return feishu.BuildCardV2("Project Groups Synced", fmt.Sprintf("Processed %d projects", len(targets)), strings.Join(lines, "\n"), "请在飞书群聊列表中进入对应项目群", color, nil)
}

func (c *HostEntryController) syncActiveProjectGroupsAsync(
	client *feishu.Client,
	originChatID, userOpenID, defaultHarness, defaultModel string,
) {
	ctx, cancel := context.WithTimeout(context.Background(), 60*time.Second)
	defer cancel()
	card := c.runSyncActiveProjectGroups(ctx, client, userOpenID, defaultHarness, defaultModel)
	if originChatID != "" {
		if _, err := client.ReplyCard(ctx, "", originChatID, card); err != nil {
			log.Printf("feishu ws: sync project groups reply err=%v", err)
		}
	}
}

func ensureResourceExt(name, mimeType, resType string) string {
	name = filepath.Base(strings.TrimSpace(name))
	if name == "" || name == "." || name == ".." {
		if resType == "image" {
			name = "feishu-image"
		} else {
			name = "feishu-file"
		}
	}
	if filepath.Ext(name) != "" {
		return name
	}
	mt := strings.ToLower(strings.TrimSpace(strings.Split(mimeType, ";")[0]))
	switch mt {
	case "image/png":
		return name + ".png"
	case "image/jpeg", "image/jpg":
		return name + ".jpg"
	case "image/webp":
		return name + ".webp"
	case "image/gif":
		return name + ".gif"
	case "application/pdf":
		return name + ".pdf"
	case "text/plain":
		return name + ".txt"
	case "application/json":
		return name + ".json"
	}
	if resType == "image" {
		return name + ".png"
	}
	return name
}

func intFromAny(v any) int {
	switch tv := v.(type) {
	case int:
		return tv
	case int64:
		return int(tv)
	case float64:
		return int(tv)
	case string:
		n, err := strconv.Atoi(strings.TrimSpace(tv))
		if err == nil {
			return n
		}
	}
	return 0
}

func shortButtonLabel(s string, maxRunes int) string {
	s = strings.TrimSpace(strings.ReplaceAll(s, "\n", " "))
	if idx := strings.IndexAny(s, "（("); idx > 4 && !strings.HasPrefix(s, "(") {
		s = strings.TrimSpace(s[:idx])
	}
	if strings.HasPrefix(s, "(Recommended) ") {
		s = "★ " + strings.TrimPrefix(s, "(Recommended) ")
	}
	rs := []rune(s)
	if maxRunes > 0 && len(rs) > maxRunes {
		return string(rs[:maxRunes-1]) + "…"
	}
	return s
}

func (c *HostEntryController) buildQuestionCard(
	chatID, harnessName, sessionID, approvalID string,
	questions []harness.QuestionItem,
	partial map[int]string,
	multi map[int]map[int]bool,
) map[string]any {
	total := len(questions)
	if total == 0 {
		return feishu.BuildCardV2("Agent Question", harnessName, "Waiting for user input.", "Reply directly with your answer", "orange", nil)
	}
	curIdx := 0
	for i := range questions {
		if strings.TrimSpace(partial[i]) == "" {
			curIdx = i
			break
		}
	}
	q := questions[curIdx]

	var sb strings.Builder
	for i := 0; i < total; i++ {
		if ans := strings.TrimSpace(partial[i]); ans != "" {
			sb.WriteString(fmt.Sprintf("✅ **Q%d**: %s\n> %s\n\n", i+1, questions[i].Question, ans))
		}
	}
	titlePrefix := fmt.Sprintf("Q%d/%d", curIdx+1, total)
	if q.Header != "" {
		titlePrefix += " · " + q.Header
	}
	sb.WriteString(fmt.Sprintf("**%s**: %s\n", titlePrefix, q.Question))
	if q.MultiSelect {
		sb.WriteString("_(可多选：点击选项切换勾选，再点下方「确认提交本题」)_\n")
	}
	sb.WriteByte('\n')

	selMap := multi[curIdx]
	var buttons []feishu.ChoiceButton
	for oi, opt := range q.Options {
		prefix := fmt.Sprintf("%d.", oi+1)
		btnType := "default"
		if q.MultiSelect {
			if selMap[oi] {
				prefix = fmt.Sprintf("[✓] %d.", oi+1)
				btnType = "primary"
			} else {
				prefix = fmt.Sprintf("[ ] %d.", oi+1)
			}
		} else if oi == 0 && strings.Contains(strings.ToLower(opt.Label), "recommended") {
			btnType = "primary"
		}
		if opt.Description != "" {
			sb.WriteString(fmt.Sprintf("%s **%s** — %s\n", prefix, opt.Label, opt.Description))
		} else {
			sb.WriteString(fmt.Sprintf("%s **%s**\n", prefix, opt.Label))
		}
		if len(buttons) < 8 {
			buttons = append(buttons, feishu.ChoiceButton{
				Label: fmt.Sprintf("#%d %s", oi+1, shortButtonLabel(opt.Label, 20)),
				Type:  btnType,
				Value: map[string]any{
					"action":      "reins_answer_question",
					"chat_id":     chatID,
					"approval_id": approvalID,
					"q_index":     curIdx,
					"opt_index":   oi,
				},
			})
		}
	}
	if q.MultiSelect && len(q.Options) > 0 {
		buttons = append(buttons, feishu.ChoiceButton{
			Label: "确认提交本题",
			Type:  "primary",
			Value: map[string]any{
				"action":       "reins_answer_question",
				"chat_id":      chatID,
				"approval_id":  approvalID,
				"q_index":      curIdx,
				"submit_multi": true,
			},
		})
	}
	if total > 1 {
		buttons = append(buttons, feishu.ChoiceButton{
			Label: "全部采用推荐项",
			Type:  "primary",
			Value: map[string]any{
				"action":          "reins_answer_question",
				"chat_id":         chatID,
				"approval_id":     approvalID,
				"use_recommended": true,
			},
		})
	}
	sb.WriteString("\n_点击下方按钮选择，或直接发送文字 / 编号（如 `1`）输入自定义回答_")
	sub := fmt.Sprintf("%s · Session #%s · Question %d/%d", harnessName, truncateID(sessionID), curIdx+1, total)
	return feishu.BuildActionCardV2("需要你确认 · Clarifying Question", sub, sb.String(), "OpenReins HILOOP · 回答后将自动继续执行", "orange", buttons)
}

func (c *HostEntryController) buildQuestionResolvedCard(prompt harness.ApprovalPrompt, answers map[string]string) map[string]any {
	var sb strings.Builder
	if len(prompt.Questions) > 0 {
		for i, q := range prompt.Questions {
			ans := strings.TrimSpace(answers[strconv.Itoa(i)])
			if ans == "" {
				ans = "Skipped"
			}
			sb.WriteString(fmt.Sprintf("✅ **Q%d (%s)**: %s\n", i+1, q.Question, ans))
		}
	} else {
		sb.WriteString("✅ Answered via Feishu Card 2.0.")
	}
	sub := fmt.Sprintf("%s · Session #%s", prompt.Harness, truncateID(prompt.SessionID))
	return feishu.BuildCardV2("已提交回答 · Answers Submitted", sub, sb.String(), "OpenReins HITL · Resuming agent execution", "green", nil)
}

func normalizeHarnessInput(raw string) string {
	switch strings.ToLower(strings.TrimSpace(raw)) {
	case "ag", "agy", "antigravity":
		return "antigravity"
	case "claude", "claude-code", "cc":
		return "claude-code"
	case "codex", "cx":
		return "codex"
	case "dsh", "deepseek":
		return "dsh"
	default:
		return strings.ToLower(strings.TrimSpace(raw))
	}
}

func (c *HostEntryController) saveReviewRecord(rec reviewRecord) {
	if rec.ReviewRunID == "" {
		return
	}
	c.revMu.Lock()
	if len(c.reviews) > 128 {
		for k := range c.reviews {
			delete(c.reviews, k)
			if len(c.reviews) <= 96 {
				break
			}
		}
	}
	c.reviews[rec.ReviewRunID] = rec
	c.revMu.Unlock()
}

func (c *HostEntryController) buildAutoReviewCard(chatID, activeHarness string, enabled bool, reviewerHarness string) map[string]any {
	rev := firstString(reviewerHarness, harness.DefaultReviewerFor(activeHarness))
	stateText := "OFF (仅在点击 Review 按钮或使用 `/pipeline <任务>` 时触发)"
	btnLabel := "开启默认 Auto-Review"
	btnType := "primary"
	color := "blue"
	if enabled {
		stateText = fmt.Sprintf("ON (本群每轮写入完成后自动交由 `%s` 做只读 Review)", rev)
		btnLabel = "关闭默认 Auto-Review"
		btnType = "default"
		color = "green"
	}
	body := fmt.Sprintf("**Writer**: `%s`\n**Default Reviewer**: `%s`\n**Status**: %s\n\n- 随时可用 `/pipeline <任务>` 单次启用两阶段流水线\n- 用 `自动审阅 on/off` 或 `/reins autoreview <codex|claude>` 切换设置", activeHarness, rev, stateText)
	buttons := []feishu.ChoiceButton{{
		Label: btnLabel,
		Type:  btnType,
		Value: map[string]any{
			"action":  "reins_toggle_autoreview",
			"chat_id": chatID,
		},
	}}
	return feishu.BuildActionCardV2("Cross-Harness Auto-Review Pipeline", "Stage 1 Write → Stage 2 Review", body, "OpenReins Pipeline", color, buttons)
}

func (c *HostEntryController) triggerReviewAsync(
	client *feishu.Client,
	chatID, rootID, defaultScope, livingDoc, srcHarness, srcSessionID, srcScope, reviewerHarness string,
) {
	ctx, cancel := context.WithTimeout(context.Background(), 2*time.Minute)
	defer cancel()
	prefs := c.sessions.GetPrefs(chatID)
	effRoot := firstString(rootID, prefs.RootID)
	run, err := c.harnessMgr.Handoff(ctx, harness.HandoffRequest{
		SourceHarness:   srcHarness,
		SourceSessionID: srcSessionID,
		SourceScope:     srcScope,
		TargetHarness:   reviewerHarness,
		TargetScope:     defaultScope,
		RootID:          effRoot,
		SubPath:         prefs.SubPath,
		Mode:            "review",
		OriginHarness:   srcHarness,
		OriginSessionID: srcSessionID,
		OriginScope:     srcScope,
	})
	if err != nil {
		if chatID != "" {
			_, _ = client.ReplyCard(ctx, "", chatID, feishu.BuildCardV2("Review Failed", reviewerHarness, err.Error(), "", "red", nil))
		}
		return
	}
	ack := feishu.BuildCardV2(
		"Reviewing · "+reviewerHarness,
		fmt.Sprintf("Inspecting %s #%s (Read-Only)", srcHarness, truncateID(srcSessionID)),
		"_正在进行跨 Harness 代码审阅，完成后推送报告与一键修复按钮…_",
		"OpenReins Pipeline",
		"blue",
		nil,
	)
	mid, _ := client.ReplyCard(ctx, "", chatID, ack)
	binding := feishu.SessionBinding{Harness: run.Harness, Scope: run.Scope, SessionID: run.SessionID, RootID: effRoot}
	c.sessions.Bind(binding, []string{mid}, "", "", chatID)
	go c.watchRunToFeishu(client, binding, chatID, mid, "", "", livingDoc, "Code Review", run)
}

func (c *HostEntryController) applyReviewFixAsync(
	client *feishu.Client,
	chatID, defaultScope, livingDoc string,
	rec reviewRecord,
) {
	ctx, cancel := context.WithTimeout(context.Background(), 2*time.Minute)
	defer cancel()
	prefs := c.sessions.GetPrefs(chatID)
	fixRun, err := c.harnessMgr.ApplyReviewFix(ctx, harness.ReviewFixRequest{
		ReviewRunID:     rec.ReviewRunID,
		WriterHarness:   rec.WriterHarness,
		WriterSessionID: rec.WriterSessionID,
		WriterScope:     firstString(rec.WriterScope, defaultScope),
		RootID:          firstString(rec.RootID, prefs.RootID),
		SubPath:         firstString(rec.SubPath, prefs.SubPath),
		ReviewText:      rec.ReviewText,
		Model:           prefs.Model,
		Effort:          prefs.Effort,
	})
	if err != nil {
		if chatID != "" {
			_, _ = client.ReplyCard(ctx, "", chatID, feishu.BuildCardV2("Fix Launch Failed", rec.WriterHarness, err.Error(), "", "red", nil))
		}
		return
	}
	ack := feishu.BuildCardV2(
		"Fixing Review Findings · "+fixRun.Harness,
		fmt.Sprintf("Session #%s · From %s Review", truncateID(fixRun.SessionID), rec.ReviewerHarness),
		"_原 Agent 已收到 Review 意见并开始修复与验证…_",
		"OpenReins Pipeline",
		"blue",
		nil,
	)
	mid, _ := client.ReplyCard(ctx, "", chatID, ack)
	binding := feishu.SessionBinding{Harness: fixRun.Harness, Scope: fixRun.Scope, SessionID: fixRun.SessionID, RootID: fixRun.RootID}
	c.sessions.Bind(binding, []string{mid}, "", "", chatID)
	go c.watchRunToFeishu(client, binding, chatID, mid, "", "", livingDoc, "Fix Review Findings", fixRun)
}
