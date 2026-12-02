package feishu

import (
	"encoding/json"
	"fmt"
	"os"
	"path/filepath"
	"regexp"
	"sort"
	"strconv"
	"strings"
	"sync"
	"time"
)

// SessionBinding maps a Feishu message/thread/chat to a harness session.
type SessionBinding struct {
	Harness   string `json:"harness"`
	Scope     string `json:"scope"`
	SessionID string `json:"session_id"`
	RootID    string `json:"root_id,omitempty"`
	Title     string `json:"title,omitempty"`
	Model     string `json:"model,omitempty"`
	UpdatedAt int64  `json:"updated_at"`
}

// ChatPrefs stores per-chat default routing overrides set via /reins use, cd, model, mode, or project group bindings.
type ChatPrefs struct {
	RootID          string `json:"root_id,omitempty"`
	SubPath         string `json:"sub_path,omitempty"`
	ProjectName     string `json:"project_name,omitempty"`
	ProjectKey      string `json:"project_key,omitempty"`
	DedicatedGroup  bool   `json:"dedicated_group,omitempty"`
	PinnedSessionID string `json:"pinned_session_id,omitempty"`
	Harness         string `json:"harness,omitempty"`
	Scope           string `json:"scope,omitempty"`
	Model           string `json:"model,omitempty"`
	Effort          string `json:"effort,omitempty"`
	PermissionMode  string `json:"permission_mode,omitempty"`
	AutoReview      bool   `json:"auto_review,omitempty"`
	ReviewerHarness string `json:"reviewer_harness,omitempty"`
}

// CachedWSConfig persists an opt-in Feishu WS configuration locally so the daemon reconnects immediately on startup.
type CachedWSConfig struct {
	ConnectionID string `json:"connection_id"`
	Enabled      bool   `json:"enabled"`
	AppID        string `json:"app_id"`
	AppSecret    string `json:"app_secret"`
	RootID       string `json:"root_id,omitempty"`
	Scope        string `json:"scope,omitempty"`
	Harness      string `json:"harness,omitempty"`
	Model        string `json:"model,omitempty"`
	AllowedChats string `json:"allowed_chats,omitempty"`
	LivingDoc    string `json:"living_doc_token,omitempty"`
}

// SessionStore persists Feishu message/thread bindings and #index session caches with 0600 permissions.
type SessionStore struct {
	mu               sync.RWMutex
	path             string
	MsgToSession     map[string]SessionBinding   `json:"msg_to_session"`
	ThreadToSession  map[string]SessionBinding   `json:"thread_to_session"`
	ChatLastSession  map[string]SessionBinding   `json:"chat_last_session"`
	ChatListCache    map[string][]SessionBinding `json:"chat_list_cache"`
	ChatModelCache   map[string][]string         `json:"chat_model_cache"`
	ChatProjectCache map[string][]string         `json:"chat_project_cache"`
	ProjectChats     map[string]string           `json:"project_chats"`
	ChatPrefs        map[string]ChatPrefs        `json:"chat_prefs"`
	SeenMessages     map[string]int64            `json:"seen_messages,omitempty"`
	ChatWatermarks   map[string]int64            `json:"chat_watermarks,omitempty"`
	WSConfigs        map[string]CachedWSConfig   `json:"ws_configs,omitempty"`
	LastUserOpenID   string                      `json:"last_user_open_id,omitempty"`
}

func NewSessionStore(path string) *SessionStore {
	s := &SessionStore{
		path:             path,
		MsgToSession:     map[string]SessionBinding{},
		ThreadToSession:  map[string]SessionBinding{},
		ChatLastSession:  map[string]SessionBinding{},
		ChatListCache:    map[string][]SessionBinding{},
		ChatModelCache:   map[string][]string{},
		ChatProjectCache: map[string][]string{},
		ProjectChats:     map[string]string{},
		ChatPrefs:        map[string]ChatPrefs{},
		SeenMessages:     map[string]int64{},
		ChatWatermarks:   map[string]int64{},
		WSConfigs:        map[string]CachedWSConfig{},
	}
	if path != "" {
		if raw, err := os.ReadFile(path); err == nil {
			_ = json.Unmarshal(raw, s)
			if s.MsgToSession == nil {
				s.MsgToSession = map[string]SessionBinding{}
			}
			if s.ThreadToSession == nil {
				s.ThreadToSession = map[string]SessionBinding{}
			}
			if s.ChatLastSession == nil {
				s.ChatLastSession = map[string]SessionBinding{}
			}
			if s.ChatListCache == nil {
				s.ChatListCache = map[string][]SessionBinding{}
			}
			if s.ChatModelCache == nil {
				s.ChatModelCache = map[string][]string{}
			}
			if s.ChatProjectCache == nil {
				s.ChatProjectCache = map[string][]string{}
			}
			if s.ProjectChats == nil {
				s.ProjectChats = map[string]string{}
			}
			if s.ChatPrefs == nil {
				s.ChatPrefs = map[string]ChatPrefs{}
			}
			if s.SeenMessages == nil {
				s.SeenMessages = map[string]int64{}
			}
			if s.ChatWatermarks == nil {
				s.ChatWatermarks = map[string]int64{}
			}
			if s.WSConfigs == nil {
				s.WSConfigs = map[string]CachedWSConfig{}
			}
		}
	}
	return s
}

func (s *SessionStore) saveLocked() {
	if s.path == "" {
		return
	}
	_ = os.MkdirAll(filepath.Dir(s.path), 0o700)
	if raw, err := json.MarshalIndent(s, "", "  "); err == nil {
		tmp := s.path + ".tmp"
		if os.WriteFile(tmp, raw, 0o600) == nil {
			_ = os.Rename(tmp, s.path)
		}
	}
}

func (s *SessionStore) Bind(rec SessionBinding, msgIDs []string, threadID, rootID, chatID string) {
	rec.UpdatedAt = time.Now().Unix()
	s.mu.Lock()
	defer s.mu.Unlock()
	for _, mid := range append(msgIDs, rootID) {
		if m := strings.TrimSpace(mid); m != "" {
			s.MsgToSession[m] = rec
		}
	}
	if threadID != "" {
		s.ThreadToSession[threadID] = rec
	}
	if chatID != "" {
		s.ChatLastSession[chatID] = rec
	}
	s.saveLocked()
}

func (s *SessionStore) Lookup(parentID, rootID, threadID string) (SessionBinding, bool) {
	s.mu.RLock()
	defer s.mu.RUnlock()
	if parentID != "" {
		if b, ok := s.MsgToSession[parentID]; ok {
			return b, true
		}
	}
	if threadID != "" {
		if b, ok := s.ThreadToSession[threadID]; ok {
			return b, true
		}
	}
	if rootID != "" {
		if b, ok := s.MsgToSession[rootID]; ok {
			return b, true
		}
	}
	return SessionBinding{}, false
}

func (s *SessionStore) SetListCache(chatID string, items []SessionBinding) {
	if chatID == "" {
		return
	}
	s.mu.Lock()
	s.ChatListCache[chatID] = items
	s.saveLocked()
	s.mu.Unlock()
}

func (s *SessionStore) LookupIndex(chatID string, idx int) (SessionBinding, bool) {
	s.mu.RLock()
	defer s.mu.RUnlock()
	items := s.ChatListCache[chatID]
	if idx >= 1 && idx <= len(items) {
		return items[idx-1], true
	}
	return SessionBinding{}, false
}

func (s *SessionStore) SetModelCache(chatID string, modelIDs []string) {
	if chatID == "" {
		return
	}
	s.mu.Lock()
	s.ChatModelCache[chatID] = modelIDs
	s.saveLocked()
	s.mu.Unlock()
}

func (s *SessionStore) LookupModelIndex(chatID string, idx int) (string, bool) {
	s.mu.RLock()
	defer s.mu.RUnlock()
	items := s.ChatModelCache[chatID]
	if idx >= 1 && idx <= len(items) {
		return items[idx-1], true
	}
	return "", false
}

func (s *SessionStore) ClearChatLast(chatID string) {
	if chatID == "" {
		return
	}
	s.mu.Lock()
	delete(s.ChatLastSession, chatID)
	if p, ok := s.ChatPrefs[chatID]; ok && p.PinnedSessionID != "" {
		p.PinnedSessionID = ""
		s.ChatPrefs[chatID] = p
	}
	s.saveLocked()
	s.mu.Unlock()
}

func (s *SessionStore) RememberUserOpenID(openID string) {
	openID = strings.TrimSpace(openID)
	if openID == "" {
		return
	}
	s.mu.Lock()
	if s.LastUserOpenID != openID {
		s.LastUserOpenID = openID
		s.saveLocked()
	}
	s.mu.Unlock()
}

func (s *SessionStore) GetLastUserOpenID() string {
	s.mu.RLock()
	defer s.mu.RUnlock()
	return s.LastUserOpenID
}

func (s *SessionStore) BindProjectChat(projectKey, chatID string, initPrefs ChatPrefs) {
	projectKey = strings.TrimSpace(projectKey)
	chatID = strings.TrimSpace(chatID)
	if projectKey == "" || chatID == "" {
		return
	}
	s.mu.Lock()
	s.ProjectChats[projectKey] = chatID
	p := s.ChatPrefs[chatID]
	if initPrefs.RootID != "" {
		p.RootID = initPrefs.RootID
	}
	if initPrefs.SubPath != "" {
		p.SubPath = initPrefs.SubPath
	}
	if initPrefs.ProjectName != "" {
		p.ProjectName = initPrefs.ProjectName
	}
	p.ProjectKey = projectKey
	p.DedicatedGroup = true
	if p.Harness == "" && initPrefs.Harness != "" {
		p.Harness = initPrefs.Harness
	}
	if p.Model == "" && initPrefs.Model != "" {
		p.Model = initPrefs.Model
	}
	s.ChatPrefs[chatID] = p
	s.saveLocked()
	s.mu.Unlock()
}

func (s *SessionStore) LookupProjectChat(projectKey string) (string, bool) {
	s.mu.RLock()
	defer s.mu.RUnlock()
	cid, ok := s.ProjectChats[strings.TrimSpace(projectKey)]
	return cid, ok && cid != ""
}

func (s *SessionStore) UnbindProjectChat(projectKey string) {
	s.mu.Lock()
	if _, ok := s.ProjectChats[strings.TrimSpace(projectKey)]; ok {
		delete(s.ProjectChats, strings.TrimSpace(projectKey))
		s.saveLocked()
	}
	s.mu.Unlock()
}

func (s *SessionStore) IsBoundProjectChat(chatID string) bool {
	s.mu.RLock()
	defer s.mu.RUnlock()
	return s.ChatPrefs[chatID].DedicatedGroup
}

func (s *SessionStore) SetProjectCache(chatID string, keys []string) {
	if chatID == "" {
		return
	}
	s.mu.Lock()
	s.ChatProjectCache[chatID] = keys
	s.saveLocked()
	s.mu.Unlock()
}

func (s *SessionStore) LookupProjectIndex(chatID string, idx int) (string, bool) {
	s.mu.RLock()
	defer s.mu.RUnlock()
	items := s.ChatProjectCache[chatID]
	if idx >= 1 && idx <= len(items) {
		return items[idx-1], true
	}
	return "", false
}

func (s *SessionStore) LastSession(chatID string) (SessionBinding, bool) {
	s.mu.RLock()
	defer s.mu.RUnlock()
	b, ok := s.ChatLastSession[chatID]
	return b, ok
}

func (s *SessionStore) GetPrefs(chatID string) ChatPrefs {
	s.mu.RLock()
	defer s.mu.RUnlock()
	return s.ChatPrefs[chatID]
}

func (s *SessionStore) UpdatePrefs(chatID string, fn func(*ChatPrefs)) {
	s.mu.Lock()
	p := s.ChatPrefs[chatID]
	fn(&p)
	s.ChatPrefs[chatID] = p
	s.saveLocked()
	s.mu.Unlock()
}

func (s *SessionStore) MarkSeenMessage(id string, nowUnix int64) bool {
	id = strings.TrimSpace(id)
	if id == "" {
		return true
	}
	if nowUnix <= 0 {
		nowUnix = time.Now().Unix()
	}
	s.mu.Lock()
	defer s.mu.Unlock()
	if _, ok := s.MsgToSession[id]; ok {
		return false
	}
	if ts, ok := s.SeenMessages[id]; ok && nowUnix-ts < 48*3600 {
		return false
	}
	if len(s.SeenMessages) > 600 {
		cutoff := nowUnix - 48*3600
		for k, ts := range s.SeenMessages {
			if ts < cutoff {
				delete(s.SeenMessages, k)
			}
		}
		if len(s.SeenMessages) > 600 {
			type kv struct {
				k  string
				ts int64
			}
			var arr []kv
			for k, ts := range s.SeenMessages {
				arr = append(arr, kv{k: k, ts: ts})
			}
			sort.Slice(arr, func(i, j int) bool { return arr[i].ts < arr[j].ts })
			for i := 0; i < len(arr)-450; i++ {
				delete(s.SeenMessages, arr[i].k)
			}
		}
	}
	s.SeenMessages[id] = nowUnix
	s.saveLocked()
	return true
}

func (s *SessionStore) GetChatWatermark(chatID string) int64 {
	s.mu.RLock()
	defer s.mu.RUnlock()
	return s.ChatWatermarks[strings.TrimSpace(chatID)]
}

func (s *SessionStore) AdvanceChatWatermark(chatID string, ts int64) {
	chatID = strings.TrimSpace(chatID)
	if chatID == "" || ts <= 0 {
		return
	}
	s.mu.Lock()
	if ts > s.ChatWatermarks[chatID] {
		s.ChatWatermarks[chatID] = ts
		s.saveLocked()
	}
	s.mu.Unlock()
}

func (s *SessionStore) ListSyncChatIDs() []string {
	s.mu.RLock()
	defer s.mu.RUnlock()
	seen := map[string]bool{}
	var out []string
	add := func(cid string) {
		cid = strings.TrimSpace(cid)
		if cid == "" || seen[cid] {
			return
		}
		seen[cid] = true
		out = append(out, cid)
	}
	for _, cid := range s.ProjectChats {
		add(cid)
	}
	for cid := range s.ChatLastSession {
		add(cid)
	}
	for cid, p := range s.ChatPrefs {
		if p.DedicatedGroup {
			add(cid)
		}
	}
	sort.Strings(out)
	return out
}

func (s *SessionStore) UpsertWSConfig(cfg CachedWSConfig) {
	if strings.TrimSpace(cfg.ConnectionID) == "" {
		return
	}
	s.mu.Lock()
	s.WSConfigs[cfg.ConnectionID] = cfg
	s.saveLocked()
	s.mu.Unlock()
}

func (s *SessionStore) RemoveWSConfig(connID string) {
	connID = strings.TrimSpace(connID)
	if connID == "" {
		return
	}
	s.mu.Lock()
	if _, ok := s.WSConfigs[connID]; ok {
		delete(s.WSConfigs, connID)
		s.saveLocked()
	}
	s.mu.Unlock()
}

func (s *SessionStore) ListWSConfigs() []CachedWSConfig {
	s.mu.RLock()
	defer s.mu.RUnlock()
	out := make([]CachedWSConfig, 0, len(s.WSConfigs))
	for _, cfg := range s.WSConfigs {
		out = append(out, cfg)
	}
	return out
}

// IncomingResource describes an inbound Feishu image or file resource extracted from text/image/file/post messages.
type IncomingResource struct {
	Key  string
	Type string // "image" | "file"
	Name string
}

// ExtractIncomingContent parses Feishu message content across text, image, file/media, and rich-text post payloads.
func ExtractIncomingContent(messageType, rawContent string) (string, []IncomingResource, bool) {
	rawContent = strings.TrimSpace(rawContent)
	if rawContent == "" {
		return "", nil, false
	}
	mt := strings.ToLower(strings.TrimSpace(messageType))
	switch mt {
	case "", "text":
		var obj struct {
			Text string `json:"text"`
		}
		if json.Unmarshal([]byte(rawContent), &obj) == nil {
			txt := obj.Text
			return txt, nil, strings.Contains(txt, "@_user_")
		}
		return "", nil, false

	case "image":
		var obj struct {
			ImageKey string `json:"image_key"`
		}
		if json.Unmarshal([]byte(rawContent), &obj) == nil && strings.TrimSpace(obj.ImageKey) != "" {
			return "", []IncomingResource{{
				Key:  strings.TrimSpace(obj.ImageKey),
				Type: "image",
				Name: "feishu-image",
			}}, false
		}
		return "", nil, false

	case "file", "media", "audio":
		var obj struct {
			FileKey  string `json:"file_key"`
			FileName string `json:"file_name"`
			ImageKey string `json:"image_key"`
		}
		if json.Unmarshal([]byte(rawContent), &obj) == nil {
			var res []IncomingResource
			if fk := strings.TrimSpace(obj.FileKey); fk != "" {
				name := strings.TrimSpace(obj.FileName)
				if name == "" {
					name = "feishu-" + mt
				}
				res = append(res, IncomingResource{Key: fk, Type: "file", Name: name})
			} else if ik := strings.TrimSpace(obj.ImageKey); ik != "" {
				res = append(res, IncomingResource{Key: ik, Type: "image", Name: "feishu-image"})
			}
			return "", res, false
		}
		return "", nil, false

	case "post":
		type postDoc struct {
			Title   string             `json:"title"`
			Content [][]map[string]any `json:"content"`
		}
		var doc postDoc
		_ = json.Unmarshal([]byte(rawContent), &doc)
		if doc.Title == "" && len(doc.Content) == 0 {
			var localized map[string]postDoc
			if json.Unmarshal([]byte(rawContent), &localized) == nil {
				for _, k := range []string{"zh_cn", "en_us", "ja_jp"} {
					if pd, ok := localized[k]; ok && (pd.Title != "" || len(pd.Content) > 0) {
						doc = pd
						break
					}
				}
				if doc.Title == "" && len(doc.Content) == 0 {
					for _, pd := range localized {
						if pd.Title != "" || len(pd.Content) > 0 {
							doc = pd
							break
						}
					}
				}
			}
		}
		var lines []string
		if t := strings.TrimSpace(doc.Title); t != "" {
			lines = append(lines, t)
		}
		var res []IncomingResource
		seenKey := make(map[string]bool)
		mentioned := false
		for _, para := range doc.Content {
			var lb strings.Builder
			for _, node := range para {
				tag, _ := node["tag"].(string)
				switch strings.ToLower(strings.TrimSpace(tag)) {
				case "text":
					if s, _ := node["text"].(string); s != "" {
						lb.WriteString(s)
					}
				case "a":
					s, _ := node["text"].(string)
					if s == "" {
						s, _ = node["href"].(string)
					}
					lb.WriteString(s)
				case "at":
					mentioned = true
					uid, _ := node["user_id"].(string)
					uname, _ := node["user_name"].(string)
					if !strings.HasPrefix(uid, "@_user_") {
						if h := normalizeHarnessAlias(uname); h != "" && h != strings.ToLower(strings.TrimSpace(uname)) || isKnownHarnessName(uname) {
							lb.WriteString("@" + strings.TrimSpace(uname) + " ")
						}
					}
				case "code_block", "pre":
					if s, _ := node["text"].(string); strings.TrimSpace(s) != "" {
						lb.WriteString("\n```\n" + s + "\n```\n")
					}
				case "img":
					if ik, _ := node["image_key"].(string); strings.TrimSpace(ik) != "" && !seenKey[ik] {
						seenKey[ik] = true
						res = append(res, IncomingResource{
							Key:  strings.TrimSpace(ik),
							Type: "image",
							Name: fmt.Sprintf("feishu-image-%d", len(res)+1),
						})
					}
				case "media":
					if fk, _ := node["file_key"].(string); strings.TrimSpace(fk) != "" && !seenKey[fk] {
						seenKey[fk] = true
						fn, _ := node["file_name"].(string)
						if strings.TrimSpace(fn) == "" {
							fn = "feishu-media"
						}
						res = append(res, IncomingResource{
							Key:  strings.TrimSpace(fk),
							Type: "file",
							Name: strings.TrimSpace(fn),
						})
					}
				}
			}
			if line := strings.TrimSpace(lb.String()); line != "" {
				lines = append(lines, line)
			}
		}
		joined := strings.TrimSpace(strings.Join(lines, "\n"))
		if strings.Contains(joined, "@_user_") {
			mentioned = true
		}
		return joined, res, mentioned

	default:
		var obj struct {
			Text     string `json:"text"`
			ImageKey string `json:"image_key"`
			FileKey  string `json:"file_key"`
			FileName string `json:"file_name"`
		}
		if json.Unmarshal([]byte(rawContent), &obj) == nil {
			var res []IncomingResource
			if obj.ImageKey != "" {
				res = append(res, IncomingResource{Key: obj.ImageKey, Type: "image", Name: "feishu-image"})
			}
			if obj.FileKey != "" {
				res = append(res, IncomingResource{Key: obj.FileKey, Type: "file", Name: obj.FileName})
			}
			return obj.Text, res, strings.Contains(obj.Text, "@_user_")
		}
		return "", nil, false
	}
}

func isKnownHarnessName(raw string) bool {
	switch strings.ToLower(strings.TrimSpace(raw)) {
	case "ag", "agy", "antigravity", "claude", "claude-code", "cc", "codex", "cx", "dsh", "deepseek", "opencode", "oc", "codebuddy", "workbuddy", "cb", "trae", "qoder":
		return true
	default:
		return false
	}
}

// DispatchPlan represents the parsed action from a Feishu message.
type DispatchPlan struct {
	Action          string // "help" | "hosts" | "roots" | "projects" | "project_group" | "sync_projects" | "bind_project" | "cd" | "use" | "models" | "model" | "mode" | "quota" | "sync_session" | "autoreview" | "review_last" | "export_doc" | "sessions" | "handoff" | "clear" | "run"
	Mode            string // "new" | "continue_quoted" | "continue_id" | "continue_index" | "continue_last"
	ExplicitNew     bool
	Harness         string
	TargetHarness   string
	TargetRoot      string
	TargetSession   string
	TargetIndex     int
	Model           string
	Effort          string
	PermissionMode  string
	AutoReview      bool
	RefreshModels   bool
	ReviewerHarness string
	Mentions        []string
	Instruction     string
}

var (
	mentionCleanRe  = regexp.MustCompile(`@_user_\d+\s*`)
	reinsSlashRe    = regexp.MustCompile(`(?i)^/reins(?:\s+([\s\S]*))?$`)
	harnessPrefixRe = regexp.MustCompile(`(?i)^/(ag|agy|antigravity|claude-code|claude|cc|codex|cx|dsh|opencode|oc|codebuddy|cb|trae|qoder)\b(?:\s+([\s\S]*))?$`)
	harnessAtRe     = regexp.MustCompile(`(?i)^@(ag|agy|antigravity|claude-code|claude|cc|codex|cx|dsh|opencode|oc|codebuddy|cb|trae|qoder)\b(?:\s+([\s\S]*))?$`)
	forceNewRe      = regexp.MustCompile(`(?i)^(?:new|/new|新开[:：\s]+)\s*([\s\S]+)$`)
	indexRefRe      = regexp.MustCompile(`^#([1-9]\d?)(?:\s*[:：]\s*|\s+)([\s\S]+)$`)
	shortIDRefRe    = regexp.MustCompile(`(?i)^#([0-9a-z_-]{6,48})(?:\s*[:：]\s*|\s+)([\s\S]+)$`)
	continueLastRe  = regexp.MustCompile(`(?i)^(?:c|continue|继续|追问)(?:\s*[:：]\s*|\s+)([\s\S]+)$`)
	atFileMentionRe = regexp.MustCompile(`(?:^|\s)@([A-Za-z0-9_.\-]+(?:/[A-Za-z0-9_.\-/]*|\.[A-Za-z0-9]+))`)
)

// ExtractWorkspaceMentions returns deduplicated workspace @file / @dir/ references in a prompt.
func ExtractWorkspaceMentions(text string) []string {
	matches := atFileMentionRe.FindAllStringSubmatch(text, -1)
	if len(matches) == 0 {
		return nil
	}
	seen := make(map[string]bool)
	var out []string
	for _, m := range matches {
		p := strings.TrimSpace(strings.TrimRight(m[1], ".,;:!?\"')"))
		if p == "" || strings.HasPrefix(p, "_user_") || seen[p] {
			continue
		}
		seen[p] = true
		out = append(out, p)
	}
	return out
}

func finalizePlan(plan *DispatchPlan) *DispatchPlan {
	if plan != nil && (plan.Action == "run" || plan.Action == "handoff") && plan.Instruction != "" {
		plan.Mentions = ExtractWorkspaceMentions(plan.Instruction)
	}
	return plan
}

func parseProjectGroupPlan(rest string) *DispatchPlan {
	trimmed := strings.TrimSpace(rest)
	if trimmed == "" {
		return &DispatchPlan{Action: "projects"}
	}
	plan := &DispatchPlan{Action: "project_group"}
	if strings.HasPrefix(trimmed, "#") {
		if idx, err := strconv.Atoi(strings.TrimPrefix(trimmed, "#")); err == nil && idx >= 1 {
			plan.TargetIndex = idx
			return plan
		}
	} else if idx, err := strconv.Atoi(trimmed); err == nil && idx >= 1 {
		plan.TargetIndex = idx
		return plan
	}
	plan.TargetRoot = trimmed
	return plan
}

func parseModelPlan(rest string) *DispatchPlan {
	fields := strings.Fields(strings.TrimSpace(rest))
	if len(fields) == 0 {
		return &DispatchPlan{Action: "models"}
	}
	first := fields[0]
	plan := &DispatchPlan{Action: "model"}
	if strings.HasPrefix(first, "#") {
		if idx, err := strconv.Atoi(strings.TrimPrefix(first, "#")); err == nil && idx >= 1 {
			plan.TargetIndex = idx
		}
	} else if idx, err := strconv.Atoi(first); err == nil && idx >= 1 {
		plan.TargetIndex = idx
	} else {
		plan.Model = first
	}
	if len(fields) >= 2 {
		plan.Effort = strings.ToLower(strings.TrimSpace(fields[1]))
	}
	return plan
}

// ParseMessage resolves incoming Feishu text + reply context into a deterministic DispatchPlan.
func ParseMessage(rawText string, quoted *SessionBinding, defaultHarness string, addressed bool) *DispatchPlan {
	cleaned := strings.TrimSpace(mentionCleanRe.ReplaceAllString(rawText, ""))
	if cleaned == "" {
		return nil
	}
	if defaultHarness == "" {
		defaultHarness = "antigravity"
	}

	if m := reinsSlashRe.FindStringSubmatch(cleaned); m != nil {
		argStr := strings.TrimSpace(m[1])
		if argStr == "" || strings.EqualFold(argStr, "help") || strings.EqualFold(argStr, "commands") || strings.EqualFold(argStr, "actions") {
			return &DispatchPlan{Action: "help"}
		}
		fields := strings.Fields(argStr)
		sub := strings.ToLower(fields[0])
		rest := strings.TrimSpace(strings.TrimPrefix(argStr, fields[0]))
		switch sub {
		case "hosts", "status":
			return &DispatchPlan{Action: "hosts"}
		case "roots":
			return &DispatchPlan{Action: "roots"}
		case "projects", "project-list":
			return &DispatchPlan{Action: "projects"}
		case "project", "group":
			return parseProjectGroupPlan(rest)
		case "sync-projects", "sync_projects":
			return &DispatchPlan{Action: "sync_projects"}
		case "bind":
			return &DispatchPlan{Action: "bind_project", TargetRoot: rest}
		case "cd":
			return &DispatchPlan{Action: "cd", TargetRoot: rest}
		case "use":
			return &DispatchPlan{Action: "use", Harness: normalizeHarnessAlias(rest)}
		case "models":
			p := &DispatchPlan{Action: "models"}
			for _, f := range strings.Fields(rest) {
				if strings.EqualFold(f, "refresh") || f == "刷新" {
					p.RefreshModels = true
				} else if p.Harness == "" {
					p.Harness = normalizeHarnessAlias(f)
				}
			}
			return p
		case "model":
			return parseModelPlan(rest)
		case "mode", "perm", "permissions":
			return &DispatchPlan{Action: "mode", PermissionMode: strings.ToLower(strings.TrimSpace(rest))}
		case "quota", "usage", "额度", "剩余额度", "用量":
			p := &DispatchPlan{Action: "quota"}
			for _, f := range strings.Fields(rest) {
				if strings.EqualFold(f, "refresh") || f == "刷新" {
					p.RefreshModels = true
				} else if p.Harness == "" {
					p.Harness = normalizeHarnessAlias(f)
				}
			}
			return p
		case "sync", "同步":
			return &DispatchPlan{Action: "sync_session", Instruction: strings.TrimSpace(rest)}
		case "autoreview", "auto-review":
			return &DispatchPlan{Action: "autoreview", TargetHarness: strings.TrimSpace(rest)}
		case "review", "review-last":
			return &DispatchPlan{Action: "review_last", TargetHarness: normalizeHarnessAlias(rest)}
		case "doc", "docx", "export-doc":
			return &DispatchPlan{Action: "export_doc", Instruction: strings.TrimSpace(rest)}
		case "pipeline", "pipe":
			if strings.TrimSpace(rest) == "" {
				return &DispatchPlan{Action: "autoreview"}
			}
			p := finalizePlan(resolveBody(defaultHarness, rest, quoted))
			if p != nil {
				p.AutoReview = true
			}
			return p
		case "clear", "reset":
			return &DispatchPlan{Action: "clear"}
		case "list", "ls", "sessions":
			return &DispatchPlan{Action: "sessions"}
		case "handoff":
			if len(fields) >= 2 {
				target := normalizeHarnessAlias(fields[1])
				inst := strings.TrimSpace(strings.TrimPrefix(rest, fields[1]))
				return finalizePlan(&DispatchPlan{Action: "handoff", TargetHarness: target, Instruction: inst})
			}
			return &DispatchPlan{Action: "help"}
		default:
			return finalizePlan(&DispatchPlan{Action: "run", Mode: "new", Harness: defaultHarness, Instruction: argStr})
		}
	}

	if m := harnessPrefixRe.FindStringSubmatch(cleaned); m != nil {
		h := normalizeHarnessAlias(m[1])
		body := strings.TrimSpace(m[2])
		if body == "" {
			return &DispatchPlan{Action: "help"}
		}
		if strings.EqualFold(body, "list") || strings.EqualFold(body, "sessions") {
			return &DispatchPlan{Action: "sessions", Harness: h}
		}
		if strings.EqualFold(body, "models") {
			return &DispatchPlan{Action: "models", Harness: h}
		}
		return finalizePlan(resolveBody(h, body, quoted))
	}

	if m := harnessAtRe.FindStringSubmatch(cleaned); m != nil {
		h := normalizeHarnessAlias(m[1])
		body := strings.TrimSpace(m[2])
		if body == "" {
			return &DispatchPlan{Action: "use", Harness: h}
		}
		if strings.EqualFold(body, "list") || strings.EqualFold(body, "sessions") {
			return &DispatchPlan{Action: "sessions", Harness: h}
		}
		if strings.EqualFold(body, "models") {
			return &DispatchPlan{Action: "models", Harness: h}
		}
		return finalizePlan(resolveBody(h, body, quoted))
	}

	// Direct control keywords work in P2P/@mention even when quoting a card
	if addressed {
		lower := strings.ToLower(cleaned)
		fields := strings.Fields(cleaned)
		headLower := ""
		rest := ""
		if len(fields) > 0 {
			headLower = strings.ToLower(fields[0])
			rest = strings.TrimSpace(strings.TrimPrefix(cleaned, fields[0]))
		}
		switch lower {
		case "help", "/help", "?", "？", "帮助", "commands", "/commands", "actions", "/actions":
			return &DispatchPlan{Action: "help"}
		case "sessions", "/sessions", "list", "/list", "ls", "/ls":
			return &DispatchPlan{Action: "sessions"}
		case "hosts", "/hosts", "status", "/status":
			return &DispatchPlan{Action: "hosts"}
		case "roots", "/roots":
			return &DispatchPlan{Action: "roots"}
		case "projects", "/projects", "项目", "项目列表":
			return &DispatchPlan{Action: "projects"}
		case "sync-projects", "/sync-projects", "一键建群":
			return &DispatchPlan{Action: "sync_projects"}
		case "models", "/models", "模型":
			return &DispatchPlan{Action: "models"}
		case "刷新模型", "models-refresh", "/models-refresh":
			return &DispatchPlan{Action: "models", RefreshModels: true}
		case "model", "/model":
			return &DispatchPlan{Action: "models"}
		case "mode", "/mode", "permissions", "/permissions":
			return &DispatchPlan{Action: "mode"}
		case "quota", "/quota", "usage", "/usage", "额度", "剩余额度", "用量":
			return &DispatchPlan{Action: "quota"}
		case "刷新额度", "quota-refresh", "/quota-refresh":
			return &DispatchPlan{Action: "quota", RefreshModels: true}
		case "sync", "/sync", "同步", "同步结果":
			return &DispatchPlan{Action: "sync_session"}
		case "autoreview", "/autoreview", "auto-review", "自动审阅":
			return &DispatchPlan{Action: "autoreview"}
		case "review-last", "/review-last", "审阅":
			return &DispatchPlan{Action: "review_last"}
		case "转飞书文档", "发飞书文档", "生成飞书文档", "生成飞书云文档", "导出飞书文档", "/doc", "/docx", "doc":
			return &DispatchPlan{Action: "export_doc"}
		case "clear", "/clear":
			return &DispatchPlan{Action: "clear"}
		}
		switch headLower {
		case "/models", "models":
			p := &DispatchPlan{Action: "models"}
			for _, f := range strings.Fields(rest) {
				if strings.EqualFold(f, "refresh") || f == "刷新" {
					p.RefreshModels = true
				} else if p.Harness == "" {
					p.Harness = normalizeHarnessAlias(f)
				}
			}
			return p
		case "/model", "model":
			return parseModelPlan(rest)
		case "/mode", "mode", "/permissions", "permissions":
			return &DispatchPlan{Action: "mode", PermissionMode: strings.ToLower(strings.TrimSpace(rest))}
		case "/quota", "quota", "额度", "剩余额度":
			p := &DispatchPlan{Action: "quota"}
			for _, f := range strings.Fields(rest) {
				if strings.EqualFold(f, "refresh") || f == "刷新" {
					p.RefreshModels = true
				} else if p.Harness == "" {
					p.Harness = normalizeHarnessAlias(f)
				}
			}
			return p
		case "/sync", "sync", "同步":
			return &DispatchPlan{Action: "sync_session", Instruction: rest}
		case "/autoreview", "autoreview", "/auto-review":
			return &DispatchPlan{Action: "autoreview", TargetHarness: strings.TrimSpace(rest)}
		case "/review-last", "review-last", "审阅":
			return &DispatchPlan{Action: "review_last", TargetHarness: normalizeHarnessAlias(rest)}
		case "转飞书文档", "发飞书文档", "生成飞书文档", "生成飞书云文档", "导出飞书文档", "/doc", "/docx":
			return &DispatchPlan{Action: "export_doc", Instruction: rest}
		case "/pipeline", "/pipe":
			if strings.TrimSpace(rest) == "" {
				return &DispatchPlan{Action: "autoreview"}
			}
			p := finalizePlan(resolveBody(defaultHarness, rest, quoted))
			if p != nil {
				p.AutoReview = true
			}
			return p
		case "/use", "use":
			return &DispatchPlan{Action: "use", Harness: normalizeHarnessAlias(rest)}
		case "/cd":
			return &DispatchPlan{Action: "cd", TargetRoot: rest}
		case "/project", "project", "建群":
			return parseProjectGroupPlan(rest)
		case "/bind":
			return &DispatchPlan{Action: "bind_project", TargetRoot: rest}
		}
	}

	// Implicit quote-reply continuation inside a bound thread when bot is mentioned or P2P
	if quoted != nil && addressed {
		if m := forceNewRe.FindStringSubmatch(cleaned); m != nil {
			return finalizePlan(&DispatchPlan{Action: "run", Mode: "new", ExplicitNew: true, Harness: quoted.Harness, Instruction: strings.TrimSpace(m[1])})
		}
		return finalizePlan(&DispatchPlan{
			Action:        "run",
			Mode:          "continue_quoted",
			Harness:       quoted.Harness,
			TargetSession: quoted.SessionID,
			Instruction:   cleaned,
		})
	}

	// Direct P2P or @mention with #1 / #id / CLI /slash commands or plain instruction
	if addressed {
		return finalizePlan(resolveBody(defaultHarness, cleaned, quoted))
	}

	return nil
}

func resolveBody(harnessName, body string, quoted *SessionBinding) *DispatchPlan {
	if m := forceNewRe.FindStringSubmatch(body); m != nil {
		return &DispatchPlan{Action: "run", Mode: "new", ExplicitNew: true, Harness: harnessName, Instruction: strings.TrimSpace(m[1])}
	}
	if m := indexRefRe.FindStringSubmatch(body); m != nil {
		idx, _ := strconv.Atoi(m[1])
		return &DispatchPlan{Action: "run", Mode: "continue_index", Harness: harnessName, TargetIndex: idx, Instruction: strings.TrimSpace(m[2])}
	}
	if m := shortIDRefRe.FindStringSubmatch(body); m != nil {
		return &DispatchPlan{Action: "run", Mode: "continue_id", Harness: harnessName, TargetSession: m[1], Instruction: strings.TrimSpace(m[2])}
	}
	if m := continueLastRe.FindStringSubmatch(body); m != nil {
		return &DispatchPlan{Action: "run", Mode: "continue_last", Harness: harnessName, Instruction: strings.TrimSpace(m[1])}
	}
	if quoted != nil && quoted.SessionID != "" && quoted.Harness == harnessName {
		return &DispatchPlan{Action: "run", Mode: "continue_quoted", Harness: harnessName, TargetSession: quoted.SessionID, Instruction: body}
	}
	return &DispatchPlan{Action: "run", Mode: "new", Harness: harnessName, Instruction: body}
}

func normalizeHarnessAlias(raw string) string {
	switch strings.ToLower(strings.TrimSpace(raw)) {
	case "ag", "agy", "antigravity":
		return "antigravity"
	case "claude", "claude-code", "cc":
		return "claude-code"
	case "codex", "cx":
		return "codex"
	case "dsh", "deepseek":
		return "dsh"
	case "opencode", "oc":
		return "opencode"
	case "codebuddy", "workbuddy", "cb":
		return "codebuddy"
	case "trae":
		return "trae"
	case "qoder":
		return "qoder"
	default:
		return strings.ToLower(strings.TrimSpace(raw))
	}
}
