package harness

import (
	"context"
	"encoding/json"
	"os"
	"path/filepath"
	"strings"
	"sync"
	"time"

	"github.com/Hanwen-Jiang/openreins/internal/scope"
)

// ModelOption describes one model (and optional submodels / reasoning efforts) in a harness composer.
type ModelOption struct {
	ID            string        `json:"id"`
	Label         string        `json:"label"`
	Badge         string        `json:"badge,omitempty"`
	DefaultEffort string        `json:"default_effort,omitempty"`
	Efforts       []string      `json:"efforts,omitempty"`
	Submodels     []ModelOption `json:"submodels,omitempty"`
}

// PermissionOption describes a harness-native permission/autonomy mode.
type PermissionOption struct {
	ID          string `json:"id"`
	Label       string `json:"label"`
	Description string `json:"description"`
	Badge       string `json:"badge,omitempty"`
	Icon        string `json:"icon"` // "eye" | "lock" | "shield" | "shield-alert"
}

// SlashAction describes a harness-native slash command exposed in the "+ Actions" menu.
type SlashAction struct {
	Command     string `json:"command"`
	Label       string `json:"label"`
	Description string `json:"description"`
}

// HarnessCatalog describes per-agent composer capabilities discovered from the host.
type HarnessCatalog struct {
	Harness           string             `json:"harness"`
	Models            []ModelOption      `json:"models"`
	DefaultModel      string             `json:"default_model"`
	DefaultEffort     string             `json:"default_effort,omitempty"`
	Permissions       []PermissionOption `json:"permissions"`
	DefaultPermission string             `json:"default_permission"`
	Actions           []SlashAction      `json:"actions"`
	LockedScope       string             `json:"locked_scope,omitempty"`
}

var (
	agModelsCacheMu   sync.RWMutex
	agModelsCacheAt   time.Time
	agModelsCacheList []string
)

var defaultAntigravityAvailable = []string{
	"gemini-4-hydrogen-low",
	"gemini-4-hydrogen-medium",
	"gemini-4-hydrogen-high",
	"gemini-4-hydrogen-xhigh",
	"gemini-4-hydrogen-tiered-high",
	"gemini-4-hydrogen-tiered-xhigh",
	"claude-opus-5-5-low",
	"claude-opus-5-5-medium",
	"claude-opus-5-5-high",
	"claude-sonnet-5-5-low",
	"claude-sonnet-5-5-medium",
	"claude-sonnet-5-5-high",
	"gemini-3.8-flash-tiered",
	"gemini-3.5-flash-lite",
}

func probeAntigravityAvailableModels(scopes *scope.Manager) []string {
	agModelsCacheMu.RLock()
	if len(agModelsCacheList) > 0 && time.Since(agModelsCacheAt) < 2*time.Minute {
		out := make([]string, len(agModelsCacheList))
		copy(out, agModelsCacheList)
		agModelsCacheMu.RUnlock()
		return out
	}
	agModelsCacheMu.RUnlock()

	home := ""
	if scopes != nil {
		home = scopes.WSLHome
	}
	if home == "" {
		home, _ = os.UserHomeDir()
	}
	dm, err := discoverAGDaemon(home)
	if err != nil {
		return defaultAntigravityAvailable
	}

	ctx, cancel := context.WithTimeout(context.Background(), 2*time.Second)
	defer cancel()
	callErr := dm.call(ctx, "CreateConversation", map[string]any{"title": "model_probe", "model": "__probe__"}, nil)
	if callErr == nil {
		return defaultAntigravityAvailable
	}
	parsed := parseAvailableModelsFromErr(callErr.Error())
	if len(parsed) == 0 {
		return defaultAntigravityAvailable
	}

	agModelsCacheMu.Lock()
	agModelsCacheList = parsed
	agModelsCacheAt = time.Now()
	agModelsCacheMu.Unlock()
	return parsed
}

func parseAvailableModelsFromErr(msg string) []string {
	const marker = "available models:"
	idx := strings.Index(strings.ToLower(msg), marker)
	if idx < 0 {
		return nil
	}
	rest := msg[idx+len(marker):]
	for _, stop := range []string{"(error ID:", `")`, `"}`, "\n"} {
		if j := strings.Index(rest, stop); j >= 0 {
			rest = rest[:j]
		}
	}
	var out []string
	seen := map[string]bool{}
	for _, part := range strings.Split(rest, ",") {
		id := strings.TrimSpace(strings.Trim(part, `"' `))
		if id != "" && !seen[id] {
			seen[id] = true
			out = append(out, id)
		}
	}
	return out
}

func buildAntigravityModelCatalog(avail []string) ([]ModelOption, string, string) {
	if len(avail) == 0 {
		avail = defaultAntigravityAvailable
	}
	availSet := make(map[string]bool, len(avail))
	for _, id := range avail {
		availSet[id] = true
	}

	// Group available exact IDs into clean base families + effort levels
	type familyMeta struct {
		base    string
		label   string
		badge   string
		efforts []string
		defEff  string
	}
	order := []string{
		"gemini-4-hydrogen",
		"gemini-4-hydrogen-tiered",
		"claude-opus-5-5",
		"claude-sonnet-5-5",
		"gemini-3.8-flash-tiered",
		"gemini-3.5-flash-lite",
	}
	prettyNames := map[string]string{
		"gemini-4-hydrogen":        "Gemini 4 Hydrogen",
		"gemini-4-hydrogen-tiered": "Gemini 4 Hydrogen Tiered",
		"gemini-4-neon":            "Gemini 4 Neon",
		"gemini-4-carbon":          "Gemini 4 Carbon",
		"claude-opus-5-5":          "Claude Opus 5.5",
		"claude-sonnet-5-5":        "Claude Sonnet 5.5",
		"gemini-3.8-flash-tiered":  "Gemini 3.8 Flash Tiered",
		"gemini-3.5-flash-lite":    "Gemini 3.5 Flash Lite",
	}

	families := map[string]*familyMeta{}
	var dynamicKeys []string
	for _, exact := range avail {
		base := exact
		eff := ""
		for _, candEff := range []string{"-xhigh", "-high", "-medium", "-low"} {
			if strings.HasSuffix(exact, candEff) {
				base = strings.TrimSuffix(exact, candEff)
				eff = strings.TrimPrefix(candEff, "-")
				break
			}
		}
		fm, ok := families[base]
		if !ok {
			lbl := prettyNames[base]
			if lbl == "" {
				lbl = base
			}
			badge := ""
			if strings.HasPrefix(base, "gemini-4-") || strings.Contains(base, "-5-5") {
				badge = "New"
			}
			fm = &familyMeta{base: base, label: lbl, badge: badge}
			families[base] = fm
			dynamicKeys = append(dynamicKeys, base)
		}
		if eff != "" {
			fm.efforts = append(fm.efforts, eff)
		}
	}

	effortOrder := map[string]int{"low": 1, "medium": 2, "high": 3, "xhigh": 4}
	var models []ModelOption
	used := map[string]bool{}
	appendFamily := func(base string) {
		fm, ok := families[base]
		if !ok || used[base] {
			return
		}
		used[base] = true
		// Sort efforts low -> medium -> high -> xhigh
		sortedEff := make([]string, len(fm.efforts))
		copy(sortedEff, fm.efforts)
		for i := 0; i < len(sortedEff); i++ {
			for j := i + 1; j < len(sortedEff); j++ {
				if effortOrder[sortedEff[j]] < effortOrder[sortedEff[i]] {
					sortedEff[i], sortedEff[j] = sortedEff[j], sortedEff[i]
				}
			}
		}
		defEff := ""
		if len(sortedEff) > 0 {
			defEff = sortedEff[0]
			for _, preferred := range []string{"high", "medium", "low"} {
				for _, e := range sortedEff {
					if e == preferred {
						defEff = e
						break
					}
				}
				if defEff == preferred {
					break
				}
			}
		}
		models = append(models, ModelOption{
			ID:            fm.base,
			Label:         fm.label,
			Badge:         fm.badge,
			DefaultEffort: defEff,
			Efforts:       sortedEff,
		})
	}

	for _, b := range order {
		appendFamily(b)
	}
	for _, b := range dynamicKeys {
		appendFamily(b)
	}

	// Build Orchestrator group using only actually available models
	var submodels []ModelOption
	for _, m := range models {
		if len(m.Efforts) > 0 {
			submodels = append(submodels, ModelOption{
				ID:            "orchestrator:" + m.ID,
				Label:         m.Label,
				DefaultEffort: m.DefaultEffort,
				Efforts:       m.Efforts,
			})
		}
		if len(submodels) >= 3 {
			break
		}
	}
	if len(submodels) > 0 {
		models = append([]ModelOption{{
			ID:            "orchestrator",
			Label:         "Orchestrator",
			Badge:         "New",
			DefaultEffort: submodels[0].DefaultEffort,
			Submodels:     submodels,
		}}, models...)
	}

	defModel := "gemini-4-hydrogen"
	defEffort := "high"
	if _, ok := families["gemini-4-hydrogen"]; !ok && len(models) > 0 {
		if len(models[0].Submodels) > 0 {
			defModel = models[0].Submodels[0].ID
			defEffort = models[0].Submodels[0].DefaultEffort
		} else {
			defModel = models[0].ID
			defEffort = models[0].DefaultEffort
		}
	}
	_ = availSet
	return models, defModel, defEffort
}

// BuildCatalogs returns tailored model, effort, permission, and action catalogs for every harness.
func BuildCatalogs(scopes *scope.Manager) []HarnessCatalog {
	agModels, agDefModel, agDefEffort := buildAntigravityModelCatalog(probeAntigravityAvailableModels(scopes))

	codexModels := loadCodexModelsCatalog(scopes)
	defaultCodex := ""
	defaultCodexEffort := "high"
	if len(codexModels) > 0 {
		defaultCodex = codexModels[0].ID
		if codexModels[0].DefaultEffort != "" {
			defaultCodexEffort = codexModels[0].DefaultEffort
		}
	}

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
			Harness: "claude-code",
			Models: []ModelOption{
				{ID: "", Label: "Default (Profile)", DefaultEffort: "high", Efforts: []string{"low", "medium", "high", "max"}},
				{ID: "claude-opus-4-8", Label: "Claude Opus 4.8", Badge: "Max", DefaultEffort: "high", Efforts: []string{"low", "medium", "high", "max"}},
				{ID: "claude-sonnet-4-8", Label: "Claude Sonnet 4.8", DefaultEffort: "medium", Efforts: []string{"low", "medium", "high"}},
				{ID: "claude-haiku-4-5-20251001", Label: "Claude Haiku 4.5", DefaultEffort: "low", Efforts: []string{"low", "medium", "high"}},
			},
			DefaultModel:  "",
			DefaultEffort: "high",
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
			Harness: "dsh",
			Models: []ModelOption{
				{ID: "", Label: "DeepSeek Default"},
				{ID: "deepseek-reasoner", Label: "DeepSeek R1 Reasoner", Badge: "New", DefaultEffort: "high", Efforts: []string{"medium", "high"}},
				{ID: "deepseek-chat", Label: "DeepSeek V3 Chat"},
			},
			DefaultModel: "",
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
			Harness: "opencode",
			Models: []ModelOption{
				{ID: "", Label: "Configured Provider"},
				{ID: "anthropic/claude-opus-4-8", Label: "Claude Opus 4.8"},
				{ID: "anthropic/claude-sonnet-4-8", Label: "Claude Sonnet 4.8"},
				{ID: "openai/gpt-6-astra", Label: "GPT-6-Astra"},
			},
			DefaultModel: "",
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
			Harness: "codebuddy",
			Models: []ModelOption{
				{ID: "", Label: "WorkBuddy Default"},
			},
			DefaultModel: "",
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

func loadCodexModelsCatalog(scopes *scope.Manager) []ModelOption {
	var paths []string
	if scopes != nil {
		if scopes.WSLHome != "" {
			paths = append(paths, filepath.Join(scopes.WSLHome, ".codex", "models_cache.json"))
		}
		if scopes.WinUserWSLPath != "" {
			paths = append(paths, filepath.Join(scopes.WinUserWSLPath, ".codex", "models_cache.json"))
		}
		if scopes.WinUserProfile != "" && scopes.HostOS == "windows" {
			paths = append(paths, filepath.Join(scopes.WinUserProfile, ".codex", "models_cache.json"))
		}
	}
	if home, err := os.UserHomeDir(); err == nil && home != "" {
		paths = append(paths, filepath.Join(home, ".codex", "models_cache.json"))
	}

	seen := map[string]bool{}
	var models []ModelOption
	for _, p := range paths {
		raw, err := os.ReadFile(p)
		if err != nil {
			continue
		}
		var doc struct {
			Models []struct {
				Slug                    string `json:"slug"`
				ID                      string `json:"id"`
				DisplayName             string `json:"display_name"`
				DefaultReasoningLevel   string `json:"default_reasoning_level"`
				SupportedReasoningLevel []struct {
					Effort string `json:"effort"`
				} `json:"supported_reasoning_levels"`
			} `json:"models"`
		}
		if json.Unmarshal(raw, &doc) != nil {
			continue
		}
		for _, m := range doc.Models {
			id := firstNonEmpty(m.Slug, m.ID)
			if id == "" || seen[id] {
				continue
			}
			seen[id] = true
			var efforts []string
			for _, lv := range m.SupportedReasoningLevel {
				if lv.Effort != "" {
					efforts = append(efforts, lv.Effort)
				}
			}
			defEff := m.DefaultReasoningLevel
			if defEff == "" && len(efforts) > 0 {
				defEff = efforts[minInt(2, len(efforts)-1)]
			}
			label := firstNonEmpty(m.DisplayName, id)
			badge := ""
			if strings.HasPrefix(id, "gpt-6") {
				badge = "New"
			}
			models = append(models, ModelOption{
				ID:            id,
				Label:         label,
				Badge:         badge,
				DefaultEffort: defEff,
				Efforts:       efforts,
			})
			if len(models) >= 10 {
				return models
			}
		}
		if len(models) > 0 {
			return models
		}
	}

	// Sensible fallback when models_cache.json isn't present
	return []ModelOption{
		{ID: "gpt-6-astra", Label: "GPT-6-Astra", Badge: "New", DefaultEffort: "ultra", Efforts: []string{"low", "medium", "high", "xhigh", "max", "ultra"}},
		{ID: "gpt-6.1-sol", Label: "GPT-6.1-Sol", Badge: "New", DefaultEffort: "high", Efforts: []string{"low", "medium", "high", "xhigh", "max", "ultra"}},
		{ID: "gpt-6.1-terra", Label: "GPT-6.1 Terra", DefaultEffort: "high", Efforts: []string{"low", "medium", "high", "xhigh", "max", "ultra"}},
		{ID: "gpt-6-luna", Label: "GPT-6-Luna", DefaultEffort: "medium", Efforts: []string{"low", "medium", "high", "xhigh", "max"}},
		{ID: "codex-auto-review", Label: "Codex Auto Review", DefaultEffort: "medium", Efforts: []string{"low", "medium", "high"}},
	}
}

// ResolveAntigravityModelID maps UI model + effort selection (e.g. gemini-4-hydrogen + high)
// to Antigravity LanguageServer model IDs (e.g. gemini-4-hydrogen-high).
func ResolveAntigravityModelID(model, effort string) string {
	m := strings.TrimSpace(model)
	eff := strings.ToLower(strings.TrimSpace(effort))
	if strings.HasPrefix(m, "orchestrator:") {
		m = strings.TrimPrefix(m, "orchestrator:")
	} else if m == "orchestrator" {
		m = "gemini-4-hydrogen"
	}
	switch m {
	case "", "pro":
		m = "gemini-4-hydrogen"
	case "flash":
		return "gemini-3.8-flash-tiered"
	case "flash_lite":
		return "gemini-3.5-flash-lite"
	}
	// Exact single-variant IDs or already effort-suffixed IDs pass through untouched
	for _, sfx := range []string{"-low", "-medium", "-high", "-xhigh", "-tiered", "-lite"} {
		if strings.HasSuffix(m, sfx) && m != "gemini-4-hydrogen-tiered" {
			return m
		}
	}
	if eff == "" {
		eff = "high"
	}
	if m == "gemini-4-hydrogen-tiered" {
		if eff != "high" && eff != "xhigh" {
			eff = "high"
		}
		return m + "-" + eff
	}
	if strings.HasPrefix(m, "gemini-4-") || strings.HasPrefix(m, "claude-") {
		if eff == "xhigh" && !strings.HasPrefix(m, "gemini-4-hydrogen") {
			eff = "high"
		}
		return m + "-" + eff
	}
	return m
}
