package harness

import (
	"bufio"
	"bytes"
	"context"
	"encoding/json"
	"io"
	"net/http"
	"os"
	"os/exec"
	"path/filepath"
	"regexp"
	"sort"
	"strings"
	"sync"
	"time"

	"github.com/Hanwen-Jiang/openreins/internal/scope"
	"github.com/klauspost/compress/zstd"
)

const (
	catalogCacheTTL   = 3 * time.Minute
	modelsDevCacheTTL = 10 * time.Minute
	modelsDevAPIURL   = "https://models.dev/api.json"
)

var (
	catalogCacheMu   sync.RWMutex
	catalogCacheAt   time.Time
	catalogCacheKey  string
	catalogCacheList []HarnessCatalog

	modelsDevMu    sync.RWMutex
	modelsDevAt    time.Time
	modelsDevCache modelsDevRegistry
)

type modelsDevEntry struct {
	ID          string
	Name        string
	Description string
	Family      string
	Status      string
	ToolCall    bool
	Reasoning   bool
	ReleaseDate string
	CostInput   float64
	OutputMods  []string
	Efforts     []string
}

type modelsDevRegistry map[string]map[string]modelsDevEntry

// BuildCatalogsCached returns cached per-harness catalogs or probes fresh live sources when forceRefresh is true.
func BuildCatalogsCached(scopes *scope.Manager, forceRefresh bool) []HarnessCatalog {
	key := scopeCacheKey(scopes)
	if !forceRefresh {
		catalogCacheMu.RLock()
		if len(catalogCacheList) > 0 && catalogCacheKey == key && time.Since(catalogCacheAt) < catalogCacheTTL {
			out := cloneCatalogs(catalogCacheList)
			catalogCacheMu.RUnlock()
			return out
		}
		catalogCacheMu.RUnlock()
	} else {
		agModelsCacheMu.Lock()
		agModelsCacheAt = time.Time{}
		agModelsCacheMu.Unlock()
	}

	built := buildAllCatalogsLive(scopes, forceRefresh)
	catalogCacheMu.Lock()
	catalogCacheList = cloneCatalogs(built)
	catalogCacheKey = key
	catalogCacheAt = time.Now()
	catalogCacheMu.Unlock()
	return built
}

func scopeCacheKey(scopes *scope.Manager) string {
	if scopes == nil {
		return "nil"
	}
	return scopes.HostOS + "|" + scopes.WSLHome + "|" + scopes.WinUserWSLPath + "|" + scopes.WinUserProfile
}

func cloneCatalogs(in []HarnessCatalog) []HarnessCatalog {
	out := make([]HarnessCatalog, len(in))
	for i, c := range in {
		cp := c
		cp.Models = append([]ModelOption(nil), c.Models...)
		cp.Permissions = append([]PermissionOption(nil), c.Permissions...)
		cp.Actions = append([]SlashAction(nil), c.Actions...)
		out[i] = cp
	}
	return out
}

func buildAllCatalogsLive(scopes *scope.Manager, forceRefresh bool) []HarnessCatalog {
	ctx, cancel := context.WithTimeout(context.Background(), 6*time.Second)
	defer cancel()

	reg := loadModelsDevRegistry(ctx, scopes, forceRefresh)
	agModels, agDefModel, agDefEffort := buildAntigravityModelCatalog(probeAntigravityAvailableModels(scopes))

	codexModels, defaultCodex, defaultCodexEffort := discoverCodexCatalog(ctx, scopes, reg)
	claudeModels, defaultClaude, defaultClaudeEffort := discoverClaudeCatalog(ctx, scopes, reg)
	dshModels, defaultDSH, defaultDSHEffort := discoverDSHCatalog(scopes, reg)
	opencodeModels, defaultOpenCode := discoverOpenCodeCatalog(ctx, scopes, reg)
	codebuddyModels, defaultCodeBuddy := discoverCodeBuddyCatalog(scopes, reg)

	dshLockedScope := ""
	if scopes != nil && scopes.HasScope("windows") {
		dshLockedScope = "windows"
	}

	return []HarnessCatalog{
		{
			Harness:       "antigravity",
			Models:        agModels,
			DefaultModel:  agDefModel,
			DefaultEffort: agDefEffort,
			Permissions: []PermissionOption{
				{ID: "request_review", Label: "Request Review", Description: "Every command requires approval.", Icon: "eye"},
				{ID: "default", Label: "Default", Description: "Ask before sensitive operations.", Icon: "lock"},
				{ID: "auto", Label: "Auto", Description: "Automatically decide if commands run.", Icon: "shield"},
				{ID: "turbo", Label: "Turbo", Description: "Run all commands without restrictions.", Badge: "Default", Icon: "shield-alert"},
			},
			DefaultPermission: "turbo",
			Actions: []SlashAction{
				{Command: "/plan", Label: "Plan First", Description: "Draft an implementation plan before editing"},
				{Command: "/pipeline", Label: "Write → Review", Description: "Implement changes, then auto-handoff for cross-harness review"},
				{Command: "/boost", Label: "Deep Boost", Description: "Deep analysis and rigorous verification"},
				{Command: "/goal", Label: "Goal Loop", Description: "Keep iterating until the objective is verified"},
				{Command: "/grill-me", Label: "Grill Me", Description: "Clarify ambiguous design decisions interactively"},
				{Command: "/teamwork", Label: "Teamwork", Description: "Coordinate subagents for multi-part work"},
				{Command: "/compact", Label: "Compact Context", Description: "Summarize prior context cleanly"},
				{Command: "/browser", Label: "Browser Check", Description: "Verify UI behavior in live browser"},
			},
		},
		{
			Harness:       "codex",
			Models:        codexModels,
			DefaultModel:  defaultCodex,
			DefaultEffort: defaultCodexEffort,
			Permissions: []PermissionOption{
				{ID: "plan", Label: "Read-Only Plan", Description: "Inspect and plan without modifying workspace files.", Icon: "eye"},
				{ID: "hitl", Label: "On-Request Approval", Description: "Edit workspace; ask before running untrusted commands.", Badge: "Default", Icon: "lock"},
				{ID: "workspace-write", Label: "Full Auto (Sandbox)", Description: "Edit files and run sandboxed commands automatically.", Icon: "shield"},
				{ID: "auto", Label: "Full Access (Bypass)", Description: "Run all commands without sandbox or approval prompts.", Icon: "shield-alert"},
			},
			DefaultPermission: "hitl",
			Actions: []SlashAction{
				{Command: "/review", Label: "Code Review", Description: "Review uncommitted changes or current branch"},
				{Command: "/pipeline", Label: "Write → Review", Description: "Implement changes, then auto-handoff for cross-harness review"},
				{Command: "/grill-me", Label: "Grill Me", Description: "Clarify design decisions step-by-step"},
				{Command: "/diff", Label: "Inspect Diff", Description: "Summarize git diff and changed files"},
				{Command: "/compact", Label: "Compact Thread", Description: "Condense conversation context"},
				{Command: "/init", Label: "Generate AGENTS.md", Description: "Bootstrap repo coding instructions"},
			},
		},
		{
			Harness:       "claude-code",
			Models:        claudeModels,
			DefaultModel:  defaultClaude,
			DefaultEffort: defaultClaudeEffort,
			Permissions: []PermissionOption{
				{ID: "plan", Label: "Plan Mode", Description: "Read-only exploration and planning (--permission-mode plan).", Icon: "eye"},
				{ID: "hitl", Label: "Default (Ask)", Description: "Ask via remote OpenReins HITL before running tools.", Badge: "Default", Icon: "lock"},
				{ID: "acceptEdits", Label: "Accept Edits", Description: "Auto-accept file edits; ask before bash commands.", Icon: "shield"},
				{ID: "auto", Label: "Bypass Permissions", Description: "Run all tools without prompts (--dangerously-skip-permissions).", Icon: "shield-alert"},
			},
			DefaultPermission: "hitl",
			Actions: []SlashAction{
				{Command: "/compact", Label: "Compact", Description: "Summarize conversation history to save context"},
				{Command: "/pipeline", Label: "Write → Review", Description: "Implement changes, then auto-handoff for cross-harness review"},
				{Command: "/grill-me", Label: "Grill Me", Description: "Clarify design decisions interactively"},
				{Command: "/review", Label: "Review", Description: "Audit changes for bugs and edge cases"},
				{Command: "/init", Label: "Init CLAUDE.md", Description: "Create project memory guide"},
				{Command: "/doctor", Label: "Doctor", Description: "Check workspace & toolchain diagnostics"},
			},
		},
		{
			Harness:       "dsh",
			Models:        dshModels,
			DefaultModel:  defaultDSH,
			DefaultEffort: defaultDSHEffort,
			Permissions: []PermissionOption{
				{ID: "plan", Label: "Read-Only Inspect", Description: "Inspect and analyze without modifying files.", Icon: "eye"},
				{ID: "hitl", Label: "Standard", Description: "Default workspace execution policy.", Icon: "lock"},
				{ID: "auto", Label: "Turbo Auto", Description: "Execute Windows runtime commands automatically.", Badge: "Default", Icon: "shield-alert"},
			},
			DefaultPermission: "auto",
			LockedScope:       dshLockedScope,
			Actions: []SlashAction{
				{Command: "/plan", Label: "Plan", Description: "Outline steps before changing files"},
				{Command: "/review", Label: "Review", Description: "Review recent changes in workspace"},
			},
		},
		{
			Harness:      "opencode",
			Models:       opencodeModels,
			DefaultModel: defaultOpenCode,
			Permissions: []PermissionOption{
				{ID: "plan", Label: "Read-Only", Description: "Analyze workspace without modifying files.", Icon: "eye"},
				{ID: "hitl", Label: "Standard", Description: "Run within authorized root scope.", Badge: "Default", Icon: "lock"},
				{ID: "auto", Label: "Auto", Description: "Run tools without interactive pauses.", Icon: "shield-alert"},
			},
			DefaultPermission: "hitl",
			Actions: []SlashAction{
				{Command: "/review", Label: "Review", Description: "Review current workspace changes"},
			},
		},
		{
			Harness:      "codebuddy",
			Models:       codebuddyModels,
			DefaultModel: defaultCodeBuddy,
			Permissions: []PermissionOption{
				{ID: "plan", Label: "Plan Mode", Description: "Read-only exploration (--permission-mode plan).", Icon: "eye"},
				{ID: "hitl", Label: "Standard", Description: "Interactive confirmation on sensitive tools.", Badge: "Default", Icon: "lock"},
				{ID: "auto", Label: "Auto (-y)", Description: "Auto-approve execution in workspace.", Icon: "shield-alert"},
			},
			DefaultPermission: "hitl",
			Actions: []SlashAction{
				{Command: "/review", Label: "Review", Description: "Inspect repository state"},
			},
		},
		{
			Harness: "trae",
			Models:  []ModelOption{{ID: "", Label: "Trae Default"}},
			Permissions: []PermissionOption{
				{ID: "hitl", Label: "Standard", Description: "Workspace-scoped execution.", Badge: "Default", Icon: "lock"},
			},
			DefaultPermission: "hitl",
			LockedScope:       dshLockedScope,
			Actions:           []SlashAction{},
		},
		{
			Harness: "qoder",
			Models:  []ModelOption{{ID: "", Label: "Qoder Default"}},
			Permissions: []PermissionOption{
				{ID: "hitl", Label: "Standard", Description: "Workspace-scoped execution.", Badge: "Default", Icon: "lock"},
			},
			DefaultPermission: "hitl",
			Actions:           []SlashAction{},
		},
	}
}

func hostProfileHomes(scopes *scope.Manager) []string {
	var candidates []string
	if scopes != nil {
		if scopes.HostOS == "windows" && scopes.WinUserProfile != "" {
			candidates = append(candidates, scopes.WinUserProfile)
		}
		if scopes.WinUserWSLPath != "" {
			candidates = append(candidates, scopes.WinUserWSLPath)
		}
		if scopes.WSLHome != "" {
			candidates = append(candidates, scopes.WSLHome)
		}
		if scopes.HostOS != "windows" && scopes.WinUserProfile != "" {
			candidates = append(candidates, scopes.WinUserProfile)
		}
	}
	if home, err := os.UserHomeDir(); err == nil && home != "" {
		candidates = append(candidates, home)
	}
	seen := make(map[string]bool, len(candidates))
	var out []string
	for _, c := range candidates {
		c = filepath.Clean(strings.TrimSpace(c))
		if c != "" && c != "." && !seen[c] {
			seen[c] = true
			out = append(out, c)
		}
	}
	return out
}

func loadModelsDevRegistry(ctx context.Context, scopes *scope.Manager, forceRefresh bool) modelsDevRegistry {
	if !forceRefresh {
		modelsDevMu.RLock()
		if len(modelsDevCache) > 0 && time.Since(modelsDevAt) < modelsDevCacheTTL {
			cp := modelsDevCache
			modelsDevMu.RUnlock()
			return cp
		}
		modelsDevMu.RUnlock()
	}

	var parsed modelsDevRegistry
	// 1. Check fresh local OpenCode models.json caches first (unless forceRefresh or stale > 2h)
	type fileCand struct {
		path string
		mod  time.Time
	}
	var locals []fileCand
	for _, h := range hostProfileHomes(scopes) {
		p := filepath.Join(h, ".cache", "opencode", "models.json")
		if st, err := os.Stat(p); err == nil && st.Size() > 1024 {
			locals = append(locals, fileCand{path: p, mod: st.ModTime()})
		}
	}
	sort.Slice(locals, func(i, j int) bool { return locals[i].mod.After(locals[j].mod) })

	if !forceRefresh && len(locals) > 0 && time.Since(locals[0].mod) < 6*time.Hour {
		if raw, err := os.ReadFile(locals[0].path); err == nil {
			if reg := parseModelsDevJSON(raw); len(reg) > 0 {
				parsed = reg
			}
		}
	}

	// 2. Fetch live https://models.dev/api.json when refreshing or no fresh local cache
	if len(parsed) == 0 {
		reqCtx, cancel := context.WithTimeout(ctx, 4*time.Second)
		req, err := http.NewRequestWithContext(reqCtx, http.MethodGet, modelsDevAPIURL, nil)
		if err == nil {
			req.Header.Set("User-Agent", "OpenReins/1.0")
			resp, derr := (&http.Client{Timeout: 4 * time.Second}).Do(req)
			if derr == nil {
				raw, rerr := io.ReadAll(io.LimitReader(resp.Body, 12<<20))
				resp.Body.Close()
				if rerr == nil && resp.StatusCode == http.StatusOK {
					if reg := parseModelsDevJSON(raw); len(reg) > 0 {
						parsed = reg
					}
				}
			}
		}
		cancel()
	}

	// 3. Fallback to any local cache file even if older than 6h
	if len(parsed) == 0 {
		for _, fc := range locals {
			if raw, err := os.ReadFile(fc.path); err == nil {
				if reg := parseModelsDevJSON(raw); len(reg) > 0 {
					parsed = reg
					break
				}
			}
		}
	}

	if len(parsed) > 0 {
		modelsDevMu.Lock()
		modelsDevCache = parsed
		modelsDevAt = time.Now()
		modelsDevMu.Unlock()
	}
	return parsed
}

func parseModelsDevJSON(raw []byte) modelsDevRegistry {
	type rawModality struct {
		Output []string `json:"output"`
	}
	type rawReasoningOpt struct {
		Type   string   `json:"type"`
		Values []string `json:"values"`
	}
	type rawCost struct {
		Input float64 `json:"input"`
	}
	type rawModel struct {
		ID               string            `json:"id"`
		Name             string            `json:"name"`
		Description      string            `json:"description"`
		Family           string            `json:"family"`
		Status           string            `json:"status"`
		ToolCall         bool              `json:"tool_call"`
		Reasoning        bool              `json:"reasoning"`
		ReleaseDate      string            `json:"release_date"`
		Modalities       rawModality       `json:"modalities"`
		Cost             rawCost           `json:"cost"`
		ReasoningOptions []rawReasoningOpt `json:"reasoning_options"`
	}
	type rawProvider struct {
		Models map[string]rawModel `json:"models"`
	}

	var doc map[string]rawProvider
	if json.Unmarshal(raw, &doc) != nil {
		return nil
	}
	keepProviders := []string{"openai", "anthropic", "deepseek", "opencode", "opencode-go", "google"}
	reg := make(modelsDevRegistry, len(keepProviders))
	for _, prov := range keepProviders {
		pDoc, ok := doc[prov]
		if !ok || len(pDoc.Models) == 0 {
			continue
		}
		pm := make(map[string]modelsDevEntry, len(pDoc.Models))
		for key, rm := range pDoc.Models {
			id := firstNonEmpty(rm.ID, key)
			if id == "" || isNonCodingOrHiddenModel(id, rm.Status, rm.Modalities.Output) {
				continue
			}
			var efforts []string
			for _, ro := range rm.ReasoningOptions {
				if ro.Type == "effort" && len(ro.Values) > 0 {
					for _, v := range ro.Values {
						v = strings.ToLower(strings.TrimSpace(v))
						if v != "" && !containsString(efforts, v) {
							efforts = append(efforts, v)
						}
					}
				}
			}
			pm[id] = modelsDevEntry{
				ID:          id,
				Name:        firstNonEmpty(rm.Name, id),
				Description: strings.TrimSpace(rm.Description),
				Family:      strings.TrimSpace(rm.Family),
				Status:      strings.TrimSpace(rm.Status),
				ToolCall:    rm.ToolCall,
				Reasoning:   rm.Reasoning,
				ReleaseDate: strings.TrimSpace(rm.ReleaseDate),
				CostInput:   rm.Cost.Input,
				OutputMods:  rm.Modalities.Output,
				Efforts:     efforts,
			}
		}
		if len(pm) > 0 {
			reg[prov] = pm
		}
	}
	return reg
}

func isNonCodingOrHiddenModel(id, status string, outputMods []string) bool {
	if strings.EqualFold(strings.TrimSpace(status), "deprecated") {
		return true
	}
	if len(outputMods) > 0 {
		hasText := false
		for _, m := range outputMods {
			if strings.EqualFold(m, "text") {
				hasText = true
				break
			}
		}
		if !hasText {
			return true
		}
	}
	low := strings.ToLower(strings.TrimSpace(id))
	for _, skip := range []string{
		"embedding", "tts", "whisper", "gpt-image", "dall-e",
		"moderation", "realtime", "-audio", "audio-", "-healthcare",
		"daybreak", "lyria", "imagen", "veo", "gpt-reserve", "codex-auto-review",
	} {
		if strings.Contains(low, skip) {
			return true
		}
	}
	return false
}

func containsString(list []string, target string) bool {
	for _, s := range list {
		if s == target {
			return true
		}
	}
	return false
}

func cleanModelLabel(id, name string) string {
	n := strings.TrimSpace(name)
	if n != "" {
		return n
	}
	return id
}

func rateCodexModelOption(id string) (desc string, speed, quality, cost int) {
	s := strings.ToLower(id)
	switch {
	case strings.Contains(s, "astra") || strings.Contains(s, "pro"):
		return "Frontier flagship coding & architecture", 3, 5, 5
	case strings.Contains(s, "sol") || strings.Contains(s, "terra"):
		return "Balanced workhorse model for coding & agentic tasks", 4, 5, 3
	case strings.Contains(s, "luna") || strings.Contains(s, "mini"):
		return "Fast iterations & lightweight coding tasks", 5, 4, 2
	case strings.HasPrefix(s, "o3") || strings.HasPrefix(s, "o4"):
		return "OpenAI analytical reasoning model", 3, 5, 4
	default:
		return "OpenAI Codex reasoning model", 4, 4, 3
	}
}

type codexLocalConfig struct {
	DefaultModel           string
	DefaultReasoningEffort string
	EnabledEfforts         []string
	ProviderBaseURLs       map[string]string
}

var (
	tomlModelRe         = regexp.MustCompile(`(?m)^\s*model\s*=\s*["']([^"']+)["']`)
	tomlEffortRe        = regexp.MustCompile(`(?m)^\s*model_reasoning_effort\s*=\s*["']([^"']+)["']`)
	tomlEnabledEffortRe = regexp.MustCompile(`(?m)^\s*enabled-reasoning-efforts\s*=\s*\[([^\]]+)\]`)
	tomlBaseURLRe       = regexp.MustCompile(`(?m)^\s*base_url\s*=\s*["']([^"']+)["']`)
)

func parseCodexConfigTomls(scopes *scope.Manager) codexLocalConfig {
	cfg := codexLocalConfig{ProviderBaseURLs: map[string]string{}}
	for _, h := range hostProfileHomes(scopes) {
		raw, err := os.ReadFile(filepath.Join(h, ".codex", "config.toml"))
		if err != nil {
			continue
		}
		txt := string(raw)
		if strings.Contains(txt, ".example") {
			continue
		}
		if cfg.DefaultModel == "" {
			if m := tomlModelRe.FindStringSubmatch(txt); len(m) == 2 {
				cfg.DefaultModel = strings.TrimSpace(m[1])
			}
		}
		if cfg.DefaultReasoningEffort == "" {
			if m := tomlEffortRe.FindStringSubmatch(txt); len(m) == 2 {
				cfg.DefaultReasoningEffort = strings.ToLower(strings.TrimSpace(m[1]))
			}
		}
		if len(cfg.EnabledEfforts) == 0 {
			if m := tomlEnabledEffortRe.FindStringSubmatch(txt); len(m) == 2 {
				for _, part := range strings.Split(m[1], ",") {
					eff := strings.ToLower(strings.TrimSpace(strings.Trim(part, `"' `)))
					if eff != "" && eff != "persistent" && !containsString(cfg.EnabledEfforts, eff) {
						cfg.EnabledEfforts = append(cfg.EnabledEfforts, eff)
					}
				}
			}
		}
		for _, m := range tomlBaseURLRe.FindAllStringSubmatch(txt, -1) {
			if len(m) == 2 {
				u := strings.TrimSpace(m[1])
				if u != "" && !strings.Contains(u, ".example") {
					cfg.ProviderBaseURLs[u] = h
				}
			}
		}
	}
	return cfg
}

func discoverCodexCatalog(ctx context.Context, scopes *scope.Manager, reg modelsDevRegistry) ([]ModelOption, string, string) {
	cfg := parseCodexConfigTomls(scopes)
	supportsUltra := containsString(cfg.EnabledEfforts, "ultra")

	type codexRaw struct {
		id          string
		label       string
		desc        string
		releaseDate string
		defEffort   string
		efforts     []string
		fromCache   bool
	}
	merged := map[string]*codexRaw{}
	upsert := func(item codexRaw) {
		if item.id == "" || isNonCodingOrHiddenModel(item.id, "", nil) {
			return
		}
		cur, ok := merged[item.id]
		if !ok {
			cp := item
			merged[item.id] = &cp
			return
		}
		if cur.label == "" || cur.label == cur.id {
			cur.label = item.label
		}
		if cur.desc == "" && item.desc != "" {
			cur.desc = item.desc
		}
		if cur.releaseDate == "" && item.releaseDate != "" {
			cur.releaseDate = item.releaseDate
		}
		if cur.defEffort == "" && item.defEffort != "" {
			cur.defEffort = item.defEffort
		}
		if len(cur.efforts) == 0 && len(item.efforts) > 0 {
			cur.efforts = append([]string(nil), item.efforts...)
		} else {
			for _, e := range item.efforts {
				if !containsString(cur.efforts, e) {
					cur.efforts = append(cur.efforts, e)
				}
			}
		}
		if item.fromCache {
			cur.fromCache = true
		}
	}

	// 1. Live `codex app-server` model/list (best-effort fast probe on Linux or Windows codex.exe)
	for _, item := range probeCodexAppServerModels(ctx, scopes) {
		upsert(codexRaw{
			id:        item.ID,
			label:     item.Label,
			desc:      item.Description,
			defEffort: item.DefaultEffort,
			efforts:   item.Efforts,
			fromCache: true,
		})
	}

	// 2. Local `.codex/models_cache.json` files sorted newest fetched_at first, filtering visibility=="hide" & removed arbitrary 10-cap
	type cacheFile struct {
		FetchedAt string `json:"fetched_at"`
		Models    []struct {
			Slug                    string `json:"slug"`
			ID                      string `json:"id"`
			DisplayName             string `json:"display_name"`
			Description             string `json:"description"`
			Visibility              string `json:"visibility"`
			Hidden                  bool   `json:"hidden"`
			DefaultReasoningLevel   string `json:"default_reasoning_level"`
			SupportedReasoningLevel []struct {
				Effort string `json:"effort"`
			} `json:"supported_reasoning_levels"`
		} `json:"models"`
	}
	var caches []cacheFile
	for _, h := range hostProfileHomes(scopes) {
		raw, err := os.ReadFile(filepath.Join(h, ".codex", "models_cache.json"))
		if err != nil {
			continue
		}
		var doc cacheFile
		if json.Unmarshal(raw, &doc) == nil && len(doc.Models) > 0 {
			caches = append(caches, doc)
		}
	}
	sort.Slice(caches, func(i, j int) bool { return caches[i].FetchedAt > caches[j].FetchedAt })
	for _, doc := range caches {
		for _, m := range doc.Models {
			id := firstNonEmpty(m.Slug, m.ID)
			if id == "" || m.Hidden || strings.EqualFold(m.Visibility, "hide") {
				continue
			}
			var effs []string
			for _, lv := range m.SupportedReasoningLevel {
				e := strings.ToLower(strings.TrimSpace(lv.Effort))
				if e != "" && !containsString(effs, e) {
					effs = append(effs, e)
				}
				if e == "ultra" {
					supportsUltra = true
				}
			}
			upsert(codexRaw{
				id:        id,
				label:     firstNonEmpty(m.DisplayName, id),
				desc:      strings.TrimSpace(m.Description),
				defEffort: strings.ToLower(strings.TrimSpace(m.DefaultReasoningLevel)),
				efforts:   effs,
				fromCache: true,
			})
		}
	}

	// 3. Configured default model from config.toml if not already listed
	if cfg.DefaultModel != "" {
		upsert(codexRaw{
			id:      cfg.DefaultModel,
			label:   cfg.DefaultModel,
			efforts: []string{"low", "medium", "high", "xhigh", "max"},
		})
	}

	// 4. Only consult models.dev when neither local app-server nor models_cache.json nor config.toml had models
	if len(merged) == 0 {
		if oai := reg["openai"]; len(oai) > 0 {
			for id, entry := range oai {
				low := strings.ToLower(id)
				if !entry.Reasoning && !strings.HasPrefix(low, "gpt-6") && !strings.HasPrefix(low, "gpt-5.6") && !strings.HasPrefix(low, "codex") {
					continue
				}
				if !strings.HasPrefix(low, "gpt-6") && !strings.HasPrefix(low, "gpt-5.6") && !strings.HasPrefix(low, "o3") && !strings.HasPrefix(low, "o4") && !strings.Contains(low, "codex") {
					continue
				}
				effs := append([]string(nil), entry.Efforts...)
				if len(effs) == 0 && entry.Reasoning {
					effs = []string{"low", "medium", "high", "xhigh", "max"}
				}
				upsert(codexRaw{
					id:          id,
					label:       cleanModelLabel(id, entry.Name),
					desc:        entry.Description,
					releaseDate: entry.ReleaseDate,
					efforts:     effs,
				})
			}
		}
	}

	// Fallback if machine has no cache, no CLI, and no network
	if len(merged) == 0 {
		return []ModelOption{{
			ID:            "",
			Label:         "Codex Default",
			Category:      "OpenAI Codex Models",
			Description:   "Uses local Codex CLI profile default",
			Speed:         4,
			Quality:       5,
			Cost:          3,
			DefaultEffort: firstNonEmpty(cfg.DefaultReasoningEffort, "high"),
			Efforts:       []string{"low", "medium", "high", "xhigh"},
		}}, "", firstNonEmpty(cfg.DefaultReasoningEffort, "high")
	}

	items := make([]*codexRaw, 0, len(merged))
	for _, v := range merged {
		if supportsUltra && len(v.efforts) > 0 && containsString(v.efforts, "max") && !containsString(v.efforts, "ultra") {
			v.efforts = append(v.efforts, "ultra")
		}
		v.efforts = sortEffortsCanonical(v.efforts)
		if v.defEffort == "" && len(v.efforts) > 0 {
			if containsString(v.efforts, "high") {
				v.defEffort = "high"
			} else {
				v.defEffort = v.efforts[len(v.efforts)-1]
			}
		}
		items = append(items, v)
	}
	sort.Slice(items, func(i, j int) bool {
		ri, rj := codexModelRank(items[i].id, items[i].releaseDate), codexModelRank(items[j].id, items[j].releaseDate)
		if ri != rj {
			return ri > rj
		}
		return items[i].id < items[j].id
	})

	out := make([]ModelOption, 0, len(items))
	for _, it := range items {
		desc, spd, qual, cost := rateCodexModelOption(it.id)
		if it.desc != "" {
			desc = it.desc
		}
		badge := ""
		low := strings.ToLower(it.id)
		if strings.HasPrefix(low, "gpt-6.2") {
			badge = "New"
		} else if it.id == cfg.DefaultModel {
			badge = "Configured"
		}
		out = append(out, ModelOption{
			ID:            it.id,
			Label:         cleanModelLabel(it.id, it.label),
			Description:   desc,
			Category:      "OpenAI Codex Models",
			Badge:         badge,
			Speed:         spd,
			Quality:       qual,
			Cost:          cost,
			DefaultEffort: it.defEffort,
			Efforts:       it.efforts,
		})
	}

	defModel := out[0].ID
	if cfg.DefaultModel != "" {
		defModel = cfg.DefaultModel
	}
	defEffort := firstNonEmpty(cfg.DefaultReasoningEffort, out[0].DefaultEffort, "high")
	return out, defModel, defEffort
}

func codexModelRank(id, releaseDate string) int {
	low := strings.ToLower(id)
	score := 0
	switch {
	case strings.HasPrefix(low, "gpt-6.2"):
		score += 6200
	case strings.HasPrefix(low, "gpt-6.1"):
		score += 6100
	case strings.HasPrefix(low, "gpt-6"):
		score += 6000
	case strings.HasPrefix(low, "gpt-5.6"):
		score += 5600
	case strings.HasPrefix(low, "o4"):
		score += 4400
	case strings.HasPrefix(low, "o3"):
		score += 4300
	default:
		score += 3000
	}
	switch {
	case strings.Contains(low, "astra"):
		score += 90
	case strings.Contains(low, "pro"):
		score += 80
	case strings.Contains(low, "sol"):
		score += 70
	case strings.Contains(low, "terra"):
		score += 60
	case strings.Contains(low, "luna") || strings.Contains(low, "mini"):
		score += 40
	}
	if releaseDate >= "2026-11" {
		score += 500
	}
	return score
}

func probeCodexAppServerModels(ctx context.Context, scopes *scope.Manager) []ModelOption {
	var bin string
	if scopes != nil {
		if b := findExec(scopes.WSLHome, "codex"); b != "" {
			bin = b
		}
		if bin == "" && scopes.WinUserWSLPath != "" {
			matches, _ := filepath.Glob(filepath.Join(scopes.WinUserWSLPath, "AppData", "Local", "OpenAI", "Codex", "bin", "*", "codex.exe"))
			if len(matches) > 0 {
				bin = matches[len(matches)-1]
			}
		}
	}
	if bin == "" {
		return nil
	}
	pctx, cancel := context.WithTimeout(ctx, 2500*time.Millisecond)
	defer cancel()

	req := `{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"clientInfo":{"name":"openreins","version":"1.0"}}}` + "\n" +
		`{"jsonrpc":"2.0","method":"initialized","params":{}}` + "\n" +
		`{"jsonrpc":"2.0","id":2,"method":"model/list","params":{"limit":100}}` + "\n"
	cmd := exec.CommandContext(pctx, bin, "app-server")
	cmd.Stdin = strings.NewReader(req)
	out, err := cmd.Output()
	if err != nil && len(out) == 0 {
		return nil
	}
	var models []ModelOption
	for _, ln := range bytes.Split(out, []byte("\n")) {
		ln = bytes.TrimSpace(ln)
		if len(ln) == 0 {
			continue
		}
		var msg struct {
			ID     any `json:"id"`
			Result struct {
				Data []struct {
					ID                        string `json:"id"`
					Slug                      string `json:"slug"`
					DisplayName               string `json:"displayName"`
					Description               string `json:"description"`
					Hidden                    bool   `json:"hidden"`
					DefaultReasoningEffort    string `json:"defaultReasoningEffort"`
					SupportedReasoningEfforts []struct {
						ReasoningEffort string `json:"reasoningEffort"`
					} `json:"supportedReasoningEfforts"`
				} `json:"data"`
			} `json:"result"`
		}
		if json.Unmarshal(ln, &msg) == nil && len(msg.Result.Data) > 0 {
			for _, m := range msg.Result.Data {
				id := firstNonEmpty(m.Slug, m.ID)
				if id == "" || m.Hidden {
					continue
				}
				var effs []string
				for _, e := range m.SupportedReasoningEfforts {
					v := strings.ToLower(strings.TrimSpace(e.ReasoningEffort))
					if v != "" && !containsString(effs, v) {
						effs = append(effs, v)
					}
				}
				models = append(models, ModelOption{
					ID:            id,
					Label:         firstNonEmpty(m.DisplayName, id),
					Description:   strings.TrimSpace(m.Description),
					DefaultEffort: strings.ToLower(strings.TrimSpace(m.DefaultReasoningEffort)),
					Efforts:       effs,
				})
			}
		}
	}
	return models
}

func discoverClaudeCatalog(ctx context.Context, scopes *scope.Manager, reg modelsDevRegistry) ([]ModelOption, string, string) {
	defaultEffort := "high"
	type claudeAlias struct {
		id    string
		label string
	}
	var configuredAliases []claudeAlias
	seen := map[string]bool{}
	var options []ModelOption

	addOpt := func(opt ModelOption) {
		if opt.ID == "" {
			if !seen[""] {
				seen[""] = true
				options = append(options, opt)
			}
			return
		}
		if seen[opt.ID] || isNonCodingOrHiddenModel(opt.ID, "", nil) {
			return
		}
		seen[opt.ID] = true
		if len(opt.Efforts) == 0 {
			opt.Efforts = []string{"low", "medium", "high", "max"}
		} else {
			opt.Efforts = sortEffortsCanonical(opt.Efforts)
		}
		if opt.DefaultEffort == "" {
			opt.DefaultEffort = "high"
		}
		options = append(options, opt)
	}

	// 1. Read ~/.claude/settings.json & Windows .claude/settings.json (never log tokens)
	type gwProbe struct {
		baseURL string
		token   string
	}
	var gateways []gwProbe
	for _, h := range hostProfileHomes(scopes) {
		raw, err := os.ReadFile(filepath.Join(h, ".claude", "settings.json"))
		if err != nil {
			continue
		}
		var doc struct {
			Model string            `json:"model"`
			Env   map[string]string `json:"env"`
		}
		if json.Unmarshal(raw, &doc) != nil {
			continue
		}
		base := strings.TrimRight(strings.TrimSpace(doc.Env["ANTHROPIC_BASE_URL"]), "/")
		if strings.Contains(base, ".example") {
			continue
		}
		if m := strings.TrimSpace(doc.Model); m != "" {
			configuredAliases = append(configuredAliases, claudeAlias{id: m, label: m})
		}
		if m := strings.TrimSpace(doc.Env["ANTHROPIC_MODEL"]); m != "" {
			configuredAliases = append(configuredAliases, claudeAlias{id: m, label: m})
		}
		for _, pair := range [][2]string{
			{"ANTHROPIC_DEFAULT_FABLE_MODEL", "ANTHROPIC_DEFAULT_FABLE_MODEL_NAME"},
			{"ANTHROPIC_DEFAULT_OPUS_MODEL", "ANTHROPIC_DEFAULT_OPUS_MODEL_NAME"},
			{"ANTHROPIC_DEFAULT_SONNET_MODEL", "ANTHROPIC_DEFAULT_SONNET_MODEL_NAME"},
			{"ANTHROPIC_DEFAULT_HAIKU_MODEL", "ANTHROPIC_DEFAULT_HAIKU_MODEL_NAME"},
		} {
			if v := strings.TrimSpace(doc.Env[pair[0]]); v != "" {
				lbl := strings.TrimSpace(doc.Env[pair[1]])
				configuredAliases = append(configuredAliases, claudeAlias{id: v, label: firstNonEmpty(lbl, v)})
			}
		}
		if eff := strings.ToLower(strings.TrimSpace(doc.Env["CLAUDE_CODE_EFFORT_LEVEL"])); eff != "" {
			defaultEffort = eff
		}
		tok := strings.TrimSpace(doc.Env["ANTHROPIC_AUTH_TOKEN"])
		if base != "" {
			gateways = append(gateways, gwProbe{baseURL: base, token: tok})
		}
	}

	addOpt(ModelOption{
		ID:            "",
		Label:         "Default (Profile)",
		Category:      "Claude Code Models",
		Description:   "Uses your host Claude Code settings default",
		Speed:         4,
		Quality:       5,
		Cost:          3,
		DefaultEffort: defaultEffort,
		Efforts:       []string{"low", "medium", "high", "max"},
	})

	for _, ca := range configuredAliases {
		badge := "Profile"
		low := strings.ToLower(ca.id)
		if strings.Contains(low, "fable") {
			badge = "New"
		}
		addOpt(ModelOption{
			ID:            ca.id,
			Label:         ca.label,
			Category:      "Configured Profile Models",
			Description:   "Configured in host .claude/settings.json",
			Badge:         badge,
			Speed:         3,
			Quality:       5,
			Cost:          4,
			DefaultEffort: defaultEffort,
			Efforts:       []string{"low", "medium", "high", "max"},
		})
	}

	// 2. Real models recently observed in local .claude/projects sessions
	for _, sm := range discoverClaudeSessionModels(scopes) {
		addOpt(ModelOption{
			ID:            sm,
			Label:         sm,
			Category:      "Recent Session Models",
			Description:   "Recently used in local Claude Code session",
			Badge:         "Session",
			Speed:         4,
			Quality:       5,
			Cost:          3,
			DefaultEffort: defaultEffort,
			Efforts:       []string{"low", "medium", "high", "max"},
		})
	}

	// 3. Best-effort in-memory probe of configured gateway /v1/models (tokens never logged)
	for _, gw := range gateways {
		for _, path := range []string{"/v1/models", "/models"} {
			rctx, cancel := context.WithTimeout(ctx, 2*time.Second)
			req, err := http.NewRequestWithContext(rctx, http.MethodGet, gw.baseURL+path, nil)
			if err != nil {
				cancel()
				continue
			}
			req.Header.Set("User-Agent", "OpenReins/1.0")
			if gw.token != "" {
				req.Header.Set("Authorization", "Bearer "+gw.token)
				req.Header.Set("x-api-key", gw.token)
			}
			resp, derr := (&http.Client{Timeout: 2 * time.Second}).Do(req)
			cancel()
			if derr != nil {
				continue
			}
			body, _ := io.ReadAll(io.LimitReader(resp.Body, 2<<20))
			resp.Body.Close()
			if resp.StatusCode != http.StatusOK {
				continue
			}
			var res struct {
				Data []struct {
					ID          string `json:"id"`
					DisplayName string `json:"display_name"`
				} `json:"data"`
			}
			if json.Unmarshal(body, &res) == nil && len(res.Data) > 0 {
				for _, m := range res.Data {
					if m.ID != "" {
						addOpt(ModelOption{
							ID:          m.ID,
							Label:       firstNonEmpty(m.DisplayName, m.ID),
							Category:    "Gateway Live Models",
							Description: "Discovered live from configured Anthropic endpoint",
							Badge:       "Live",
							Speed:       4,
							Quality:     5,
							Cost:        3,
							Efforts:     []string{"low", "medium", "high", "max"},
						})
					}
				}
				break
			}
		}
	}

	// 4. Only fall back to models.dev Anthropic registry when no host config/gateway/session models exist
	if len(options) <= 1 {
		if anth := reg["anthropic"]; len(anth) > 0 {
			list := make([]modelsDevEntry, 0, len(anth))
			for _, e := range anth {
				list = append(list, e)
			}
			sort.Slice(list, func(i, j int) bool {
				if list[i].ReleaseDate != list[j].ReleaseDate {
					return list[i].ReleaseDate > list[j].ReleaseDate
				}
				return list[i].ID < list[j].ID
			})
			for _, e := range list {
				addOpt(ModelOption{
					ID:            e.ID,
					Label:         cleanModelLabel(e.ID, e.Name),
					Category:      "Anthropic Models",
					Description:   firstNonEmpty(e.Description, "Anthropic Claude model"),
					DefaultEffort: defaultEffort,
					Efforts:       e.Efforts,
				})
			}
		}
	}

	return options, "", defaultEffort
}

func discoverClaudeSessionModels(scopes *scope.Manager) []string {
	if scopes == nil {
		return nil
	}
	type cand struct {
		path  string
		mtime int64
	}
	var cands []cand
	for _, root := range claudeProjectDirs(scopes) {
		_ = filepath.WalkDir(root.dir, func(p string, d os.DirEntry, err error) error {
			if err != nil || d.IsDir() || !strings.HasSuffix(d.Name(), ".jsonl") || strings.Contains(filepath.ToSlash(p), "/subagents/") {
				return nil
			}
			if info, ierr := d.Info(); ierr == nil {
				cands = append(cands, cand{path: p, mtime: info.ModTime().Unix()})
			}
			return nil
		})
	}
	sort.Slice(cands, func(i, j int) bool { return cands[i].mtime > cands[j].mtime })
	seen := map[string]bool{}
	var out []string
	limit := minInt(10, len(cands))
	for i := 0; i < limit; i++ {
		f, err := os.Open(cands[i].path)
		if err != nil {
			continue
		}
		sc := bufio.NewScanner(f)
		sc.Buffer(make([]byte, 32*1024), 4*1024*1024)
		for sc.Scan() {
			raw := sc.Bytes()
			if !bytes.Contains(raw, []byte(`"model"`)) {
				continue
			}
			var obj struct {
				Message struct {
					Model string `json:"model"`
				} `json:"message"`
			}
			if json.Unmarshal(raw, &obj) == nil {
				m := strings.TrimSpace(obj.Message.Model)
				if m != "" && !seen[m] {
					seen[m] = true
					out = append(out, m)
				}
			}
		}
		f.Close()
	}
	return out
}

func discoverOpenCodeCatalog(ctx context.Context, scopes *scope.Manager, reg modelsDevRegistry) ([]ModelOption, string) {
	options := []ModelOption{{
		ID:          "",
		Label:       "Configured Provider",
		Category:    "OpenCode Providers",
		Description: "Uses OpenCode local default provider & model",
		Speed:       4,
		Quality:     4,
		Cost:        3,
	}}
	seen := map[string]bool{"": true}

	addFullID := func(fullID, badgeOverride string) {
		fullID = strings.TrimSpace(fullID)
		if fullID == "" || seen[fullID] {
			return
		}
		prov, modID, hasSlash := strings.Cut(fullID, "/")
		if !hasSlash {
			prov = "opencode"
			modID = fullID
		}
		if isNonCodingOrHiddenModel(modID, "", nil) {
			return
		}
		seen[fullID] = true

		label := fullID
		desc := "Available via " + prov
		var efforts []string
		if pm := reg[prov]; pm != nil {
			if e, ok := pm[modID]; ok {
				label = cleanModelLabel(fullID, e.Name)
				if e.Description != "" {
					desc = e.Description
				}
				efforts = sortEffortsCanonical(e.Efforts)
			}
		}
		cat := "OpenCode · " + prov
		badge := badgeOverride
		switch prov {
		case "opencode-go":
			cat = "OpenCode Go"
			if badge == "" && (strings.Contains(modID, "qwen4") || strings.Contains(modID, "v4-pro") || strings.Contains(modID, "5.3") || strings.Contains(modID, "k3")) {
				badge = "Flagship"
			}
		case "opencode":
			cat = "OpenCode Free & Zen"
		}
		spd, qual, cost := 4, 4, 2
		if strings.HasSuffix(modID, "-free") {
			cost = 1
		} else if strings.Contains(modID, "pro") || strings.Contains(modID, "max") || strings.Contains(modID, "astra") || strings.Contains(modID, "opus") {
			qual, spd, cost = 5, 3, 4
		}
		defEff := ""
		if len(efforts) > 0 {
			defEff = efforts[minInt(len(efforts)-1, 1)]
			if containsString(efforts, "high") {
				defEff = "high"
			}
		}
		options = append(options, ModelOption{
			ID:            fullID,
			Label:         label,
			Category:      cat,
			Description:   desc,
			Badge:         badge,
			Speed:         spd,
			Quality:       qual,
			Cost:          cost,
			DefaultEffort: defEff,
			Efforts:       efforts,
		})
	}

	// 1. Live `opencode models` execution
	bin := ""
	useWin := false
	if scopes != nil {
		bin = findExec(scopes.WSLHome, "opencode")
		if bin == "" && scopes.HasScope("windows") {
			if wb := whereWindows(ctx, "opencode.cmd"); wb != "" {
				bin = wb
				useWin = true
			}
		}
	}
	if bin != "" {
		pctx, cancel := context.WithTimeout(ctx, 3500*time.Millisecond)
		var cmd *exec.Cmd
		if useWin && scopes != nil {
			cmd = scopes.ExecInScope(pctx, "windows", "", bin, "models")
		} else {
			cmd = exec.CommandContext(pctx, bin, "models")
		}
		cmd.Stdin = strings.NewReader("")
		if out, err := cmd.Output(); err == nil {
			for _, ln := range strings.Split(string(out), "\n") {
				ln = strings.TrimSpace(ln)
				if ln != "" && !strings.HasPrefix(ln, "[") && !strings.HasPrefix(ln, "Usage") {
					addFullID(ln, "Live")
				}
			}
		}
		cancel()
	}

	// 2. Enrich with opencode-go flagships from models.dev when opencode-go auth is configured
	hasOpenCodeGo := false
	for _, h := range hostProfileHomes(scopes) {
		raw, err := os.ReadFile(filepath.Join(h, ".local", "share", "opencode", "auth.json"))
		if err != nil {
			continue
		}
		var doc map[string]any
		if json.Unmarshal(raw, &doc) == nil {
			if _, ok := doc["opencode-go"]; ok {
				hasOpenCodeGo = true
				break
			}
		}
	}
	if hasOpenCodeGo || len(options) <= 1 {
		if og := reg["opencode-go"]; len(og) > 0 {
			var keys []string
			for k := range og {
				keys = append(keys, k)
			}
			sort.Slice(keys, func(i, j int) bool {
				di, dj := og[keys[i]].ReleaseDate, og[keys[j]].ReleaseDate
				if di != dj {
					return di > dj
				}
				return keys[i] < keys[j]
			})
			for _, k := range keys {
				addFullID("opencode-go/"+k, "")
			}
		}
	}

	return options, ""
}

var (
	dshYamlModelRe  = regexp.MustCompile(`(?m)^\s*model\s*:\s*["']?([A-Za-z0-9._-]+)["']?`)
	dshYamlEffortRe = regexp.MustCompile(`(?m)^\s*reasoningEffort\s*:\s*["']?([A-Za-z0-9._-]+)["']?`)
)

func discoverDSHSessionModels(scopes *scope.Manager) []string {
	if scopes == nil {
		return nil
	}
	root := dshSessionsRoot(scopes)
	if root == "" {
		return nil
	}
	type cand struct {
		path  string
		mtime int64
	}
	var cands []cand
	_ = filepath.WalkDir(root, func(p string, d os.DirEntry, err error) error {
		if err != nil || d.IsDir() || d.Name() != "session.v4.jsonl.zstd" {
			return nil
		}
		if info, ierr := d.Info(); ierr == nil {
			cands = append(cands, cand{path: p, mtime: info.ModTime().Unix()})
		}
		return nil
	})
	sort.Slice(cands, func(i, j int) bool { return cands[i].mtime > cands[j].mtime })
	seen := map[string]bool{}
	var out []string
	limit := minInt(10, len(cands))
	for i := 0; i < limit; i++ {
		f, err := os.Open(cands[i].path)
		if err != nil {
			continue
		}
		zr, zerr := zstd.NewReader(f)
		if zerr != nil {
			f.Close()
			continue
		}
		sc := bufio.NewScanner(zr)
		sc.Buffer(make([]byte, 32*1024), 4*1024*1024)
		for sc.Scan() {
			raw := sc.Bytes()
			if !bytes.Contains(raw, []byte(`"model"`)) {
				continue
			}
			var obj struct {
				Data struct {
					Model   string `json:"model"`
					Message struct {
						Model string `json:"model"`
					} `json:"message"`
				} `json:"data"`
			}
			if json.Unmarshal(raw, &obj) == nil {
				m := firstNonEmpty(obj.Data.Model, obj.Data.Message.Model)
				if m != "" && !seen[m] {
					seen[m] = true
					out = append(out, m)
				}
			}
		}
		zr.Close()
		f.Close()
	}
	return out
}

func discoverDSHCatalog(scopes *scope.Manager, reg modelsDevRegistry) ([]ModelOption, string, string) {
	cfgModel := ""
	cfgEffort := ""
	for _, h := range hostProfileHomes(scopes) {
		for _, prof := range []string{"desktop", "web"} {
			raw, err := os.ReadFile(filepath.Join(h, ".dsh", "profiles", prof, "cordis.patch.yml"))
			if err != nil {
				continue
			}
			txt := string(raw)
			if cfgModel == "" {
				if m := dshYamlModelRe.FindStringSubmatch(txt); len(m) == 2 {
					cfgModel = strings.TrimSpace(m[1])
				}
			}
			if cfgEffort == "" {
				if m := dshYamlEffortRe.FindStringSubmatch(txt); len(m) == 2 {
					cfgEffort = strings.ToLower(strings.TrimSpace(m[1]))
				}
			}
		}
	}

	efforts := []string{"low", "medium", "high", "max"}
	defE := firstNonEmpty(cfgEffort, "high")
	defDesc := "Uses configured host DeepSeek Harness profile"
	if cfgModel != "" {
		defDesc = "Configured host default (" + cfgModel + ")"
	}
	options := []ModelOption{{
		ID:            "",
		Label:         "DeepSeek Default",
		Category:      "DeepSeek Harness Models",
		Description:   defDesc,
		Speed:         4,
		Quality:       5,
		Cost:          2,
		DefaultEffort: defE,
		Efforts:       efforts,
	}}
	seen := map[string]bool{"": true}
	addDSH := func(id, desc, badge string) {
		if id == "" || seen[id] {
			return
		}
		seen[id] = true
		options = append(options, ModelOption{
			ID:            id,
			Label:         id,
			Category:      "DeepSeek Harness Models",
			Description:   desc,
			Badge:         badge,
			Speed:         4,
			Quality:       5,
			Cost:          2,
			DefaultEffort: defE,
			Efforts:       efforts,
		})
	}
	if cfgModel != "" {
		addDSH(cfgModel, "Configured in host .dsh profile", "Configured")
	}
	for _, sm := range discoverDSHSessionModels(scopes) {
		addDSH(sm, "Discovered in local DSH session", "Session")
	}
	_ = reg
	return options, "", cfgEffort
}

func discoverCodeBuddyCatalog(scopes *scope.Manager, reg modelsDevRegistry) ([]ModelOption, string) {
	cfgModel := ""
	for _, h := range hostProfileHomes(scopes) {
		raw, err := os.ReadFile(filepath.Join(h, ".codebuddy", "settings.json"))
		if err != nil {
			continue
		}
		var doc struct {
			Model string `json:"model"`
		}
		if json.Unmarshal(raw, &doc) == nil && strings.TrimSpace(doc.Model) != "" {
			cfgModel = strings.TrimSpace(doc.Model)
			break
		}
	}
	defLabel := "WorkBuddy Default"
	defDesc := "Uses host WorkBuddy settings.json model"
	if cfgModel != "" {
		defLabel = "WorkBuddy Default (" + cfgModel + ")"
		defDesc = "Configured in .codebuddy/settings.json"
	}
	options := []ModelOption{{
		ID:          "",
		Label:       defLabel,
		Category:    "WorkBuddy Models",
		Description: defDesc,
		Speed:       4,
		Quality:     4,
		Cost:        2,
	}}
	seen := map[string]bool{"": true}
	addCB := func(opt ModelOption) {
		if opt.ID == "" || seen[opt.ID] {
			return
		}
		seen[opt.ID] = true
		options = append(options, opt)
	}
	if cfgModel != "" {
		addCB(ModelOption{
			ID:          cfgModel,
			Label:       cfgModel,
			Category:    "Configured Profile Models",
			Description: "Configured in host .codebuddy/settings.json",
			Badge:       "Configured",
			Speed:       4,
			Quality:     4,
			Cost:        2,
		})
	}

	// Parse official @tencent-ai/codebuddy-code product.json if installed on host
	var productCandidates []string
	if scopes != nil {
		if b := findExec(scopes.WSLHome, "codebuddy"); b != "" {
			productCandidates = append(productCandidates,
				filepath.Join(filepath.Dir(filepath.Dir(b)), "lib", "node_modules", "@tencent-ai", "codebuddy-code", "product.json"),
				filepath.Join(filepath.Dir(b), "node_modules", "@tencent-ai", "codebuddy-code", "product.json"),
			)
		}
		if scopes.HasScope("windows") {
			if wb := whereWindows(context.Background(), "codebuddy.cmd"); wb != "" {
				hostDir := filepath.Dir(scopes.WinPathToHostFS(wb))
				productCandidates = append(productCandidates, filepath.Join(hostDir, "node_modules", "@tencent-ai", "codebuddy-code", "product.json"))
			}
			productCandidates = append(productCandidates, scopes.WinPathToHostFS(`D:\cli\npm-global\node_modules\@tencent-ai\codebuddy-code\product.json`))
		}
	}
	for _, h := range hostProfileHomes(scopes) {
		productCandidates = append(productCandidates,
			filepath.Join(h, "AppData", "Roaming", "npm", "node_modules", "@tencent-ai", "codebuddy-code", "product.json"),
			filepath.Join(h, ".npm-global", "lib", "node_modules", "@tencent-ai", "codebuddy-code", "product.json"),
		)
	}
	for _, p := range productCandidates {
		if p == "" {
			continue
		}
		raw, err := os.ReadFile(p)
		if err != nil {
			continue
		}
		var prod struct {
			Models []struct {
				ID                string `json:"id"`
				Name              string `json:"name"`
				DescriptionEn     string `json:"descriptionEn"`
				DescriptionZh     string `json:"descriptionZh"`
				SupportsReasoning bool   `json:"supportsReasoning"`
				SupportsToolCall  bool   `json:"supportsToolCall"`
				Reasoning         *struct {
					Effort string `json:"effort"`
				} `json:"reasoning"`
			} `json:"models"`
		}
		if json.Unmarshal(raw, &prod) != nil || len(prod.Models) == 0 {
			continue
		}
		for _, m := range prod.Models {
			id := strings.TrimSpace(m.ID)
			low := strings.ToLower(id)
			if id == "" || strings.Contains(low, "image") || strings.Contains(low, "video") {
				continue
			}
			var effs []string
			defEff := ""
			if m.Reasoning != nil || m.SupportsReasoning {
				effs = []string{"low", "medium", "high"}
				if m.Reasoning != nil && m.Reasoning.Effort != "" {
					defEff = strings.ToLower(strings.TrimSpace(m.Reasoning.Effort))
				}
				if defEff == "" {
					defEff = "high"
				}
			}
			badge := ""
			if id == cfgModel {
				badge = "Configured"
			}
			addCB(ModelOption{
				ID:            id,
				Label:         firstNonEmpty(m.Name, id),
				Category:      "WorkBuddy Installed Models",
				Description:   firstNonEmpty(m.DescriptionZh, m.DescriptionEn, "WorkBuddy product model"),
				Badge:         badge,
				Speed:         4,
				Quality:       4,
				Cost:          2,
				DefaultEffort: defEff,
				Efforts:       effs,
			})
		}
		break
	}
	_ = reg
	return options, ""
}

func sortEffortsCanonical(efforts []string) []string {
	if len(efforts) == 0 {
		return nil
	}
	order := map[string]int{
		"minimal": 1,
		"low":     2,
		"medium":  3,
		"high":    4,
		"xhigh":   5,
		"max":     6,
		"ultra":   7,
	}
	seen := make(map[string]bool, len(efforts))
	out := make([]string, 0, len(efforts))
	for _, e := range efforts {
		e = strings.ToLower(strings.TrimSpace(e))
		if e != "" && !seen[e] {
			seen[e] = true
			out = append(out, e)
		}
	}
	sort.Slice(out, func(i, j int) bool {
		oi, oki := order[out[i]]
		oj, okj := order[out[j]]
		if oki && okj && oi != oj {
			return oi < oj
		}
		if oki != okj {
			return oki
		}
		return out[i] < out[j]
	})
	return out
}
