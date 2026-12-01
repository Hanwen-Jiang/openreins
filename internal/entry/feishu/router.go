package feishu

import (
	"encoding/json"
	"os"
	"path/filepath"
	"regexp"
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

// ChatPrefs stores per-chat default routing overrides set via /reins use, cd, model, or mode.
type ChatPrefs struct {
	RootID         string `json:"root_id,omitempty"`
	Harness        string `json:"harness,omitempty"`
	Scope          string `json:"scope,omitempty"`
	Model          string `json:"model,omitempty"`
	Effort         string `json:"effort,omitempty"`
	PermissionMode string `json:"permission_mode,omitempty"`
}

// SessionStore persists Feishu message/thread bindings and #index session caches with 0600 permissions.
type SessionStore struct {
	mu              sync.RWMutex
	path            string
	MsgToSession    map[string]SessionBinding   `json:"msg_to_session"`
	ThreadToSession map[string]SessionBinding   `json:"thread_to_session"`
	ChatLastSession map[string]SessionBinding   `json:"chat_last_session"`
	ChatListCache   map[string][]SessionBinding `json:"chat_list_cache"`
	ChatModelCache  map[string][]string         `json:"chat_model_cache"`
	ChatPrefs       map[string]ChatPrefs        `json:"chat_prefs"`
}

func NewSessionStore(path string) *SessionStore {
	s := &SessionStore{
		path:            path,
		MsgToSession:    map[string]SessionBinding{},
		ThreadToSession: map[string]SessionBinding{},
		ChatLastSession: map[string]SessionBinding{},
		ChatListCache:   map[string][]SessionBinding{},
		ChatModelCache:  map[string][]string{},
		ChatPrefs:       map[string]ChatPrefs{},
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
			if s.ChatPrefs == nil {
				s.ChatPrefs = map[string]ChatPrefs{}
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
	s.saveLocked()
	s.mu.Unlock()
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

// DispatchPlan represents the parsed action from a Feishu message.
type DispatchPlan struct {
	Action         string // "help" | "hosts" | "roots" | "cd" | "use" | "models" | "model" | "mode" | "sessions" | "handoff" | "clear" | "run"
	Mode           string // "new" | "continue_quoted" | "continue_id" | "continue_index" | "continue_last"
	Harness        string
	TargetHarness  string
	TargetRoot     string
	TargetSession  string
	TargetIndex    int
	Model          string
	Effort         string
	PermissionMode string
	Mentions       []string
	Instruction    string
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
		case "cd":
			return &DispatchPlan{Action: "cd", TargetRoot: rest}
		case "use":
			return &DispatchPlan{Action: "use", Harness: normalizeHarnessAlias(rest)}
		case "models":
			p := &DispatchPlan{Action: "models"}
			if rest != "" {
				p.Harness = normalizeHarnessAlias(rest)
			}
			return p
		case "model":
			return parseModelPlan(rest)
		case "mode", "perm", "permissions":
			return &DispatchPlan{Action: "mode", PermissionMode: strings.ToLower(strings.TrimSpace(rest))}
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
		case "models", "/models", "模型":
			return &DispatchPlan{Action: "models"}
		case "model", "/model":
			return &DispatchPlan{Action: "models"}
		case "mode", "/mode", "permissions", "/permissions":
			return &DispatchPlan{Action: "mode"}
		case "clear", "/clear":
			return &DispatchPlan{Action: "clear"}
		}
		switch headLower {
		case "/models", "models":
			return &DispatchPlan{Action: "models", Harness: normalizeHarnessAlias(rest)}
		case "/model", "model":
			return parseModelPlan(rest)
		case "/mode", "mode", "/permissions", "permissions":
			return &DispatchPlan{Action: "mode", PermissionMode: strings.ToLower(strings.TrimSpace(rest))}
		case "/use", "use":
			return &DispatchPlan{Action: "use", Harness: normalizeHarnessAlias(rest)}
		case "/cd":
			return &DispatchPlan{Action: "cd", TargetRoot: rest}
		}
	}

	// Implicit quote-reply continuation inside a bound thread when bot is mentioned or P2P
	if quoted != nil && addressed {
		if m := forceNewRe.FindStringSubmatch(cleaned); m != nil {
			return finalizePlan(&DispatchPlan{Action: "run", Mode: "new", Harness: quoted.Harness, Instruction: strings.TrimSpace(m[1])})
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
		return &DispatchPlan{Action: "run", Mode: "new", Harness: harnessName, Instruction: strings.TrimSpace(m[1])}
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
