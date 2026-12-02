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
	Description   string        `json:"description,omitempty"`
	Category      string        `json:"category,omitempty"`
	ThinkingModel string        `json:"thinking_model,omitempty"`
	Badge         string        `json:"badge,omitempty"`
	Speed         int           `json:"speed,omitempty"`
	Quality       int           `json:"quality,omitempty"`
	Cost          int           `json:"cost,omitempty"`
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
	"gemini-pro-orchestrator-neon",
	"gemini-pro-orchestrator-argon",
	"gemini-pro-orchestrator",
	"gemini-4-hydrogen-low",
	"gemini-4-hydrogen-medium",
	"gemini-4-hydrogen-high",
	"gemini-4-hydrogen-xhigh",
	"gemini-4-neon-low",
	"gemini-4-neon-medium",
	"gemini-4-neon-high",
	"gemini-4-neon-xhigh",
	"gemini-4-hydrogen-tiered-high",
	"gemini-4-hydrogen-tiered-xhigh",
	"gemini-4-carbon-low",
	"gemini-4-carbon-medium",
	"gemini-4-carbon-high",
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

type agFamilySpec struct {
	Label         string
	Category      string
	ThinkingModel string
	Badge         string
	Description   string
	Speed         int
	Quality       int
	Cost          int
}

var agFamilySpecs = map[string]agFamilySpec{
	"gemini-pro-orchestrator-neon": {
		Label:         "Orchestrator · Neon",
		Category:      "Two-Phase Orchestrators",
		ThinkingModel: "Think: Gemini 4 Neon",
		Badge:         "Frontier",
		Description:   "Neon deep-thinking planner → fast Hydrogen executor",
		Speed:         3,
		Quality:       5,
		Cost:          5,
	},
	"gemini-pro-orchestrator-argon": {
		Label:         "Orchestrator · Argon",
		Category:      "Two-Phase Orchestrators",
		ThinkingModel: "Think: Gemini 4 Argon",
		Badge:         "Balanced",
		Description:   "Argon reasoning planner → fast Hydrogen executor",
		Speed:         4,
		Quality:       5,
		Cost:          4,
	},
	"gemini-pro-orchestrator": {
		Label:         "Orchestrator · Hydrogen",
		Category:      "Two-Phase Orchestrators",
		ThinkingModel: "Think: Gemini 4 Hydrogen",
		Badge:         "Agile",
		Description:   "Hydrogen planner → fast executor for agile multi-step work",
		Speed:         4,
		Quality:       4,
		Cost:          3,
	},
	"gemini-4-hydrogen": {
		Label:         "Gemini 4 Hydrogen",
		Category:      "Direct Reasoning Models",
		ThinkingModel: "Gemini 4 Hydrogen",
		Badge:         "Default",
		Description:   "Flagship full-stack coding & agentic execution",
		Speed:         4,
		Quality:       5,
		Cost:          3,
	},
	"gemini-4-neon": {
		Label:         "Gemini 4 Neon",
		Category:      "Direct Reasoning Models",
		ThinkingModel: "Gemini 4 Neon",
		Badge:         "New",
		Description:   "Frontier deep reasoning & complex system architecture",
		Speed:         3,
		Quality:       5,
		Cost:          5,
	},
	"gemini-4-hydrogen-tiered": {
		Label:         "Gemini 4 Hydrogen Tiered",
		Category:      "Direct Reasoning Models",
		ThinkingModel: "Hydrogen Tiered",
		Badge:         "High/XHigh",
		Description:   "High-depth tiered compute (supports High & XHigh only)",
		Speed:         3,
		Quality:       5,
		Cost:          4,
	},
	"gemini-4-carbon": {
		Label:         "Gemini 4 Carbon",
		Category:      "Direct Reasoning Models",
		ThinkingModel: "Gemini 4 Carbon",
		Badge:         "New",
		Description:   "Structured analytical reasoning & code synthesis",
		Speed:         4,
		Quality:       4,
		Cost:          3,
	},
	"gemini-4-argon": {
		Label:         "Gemini 4 Argon",
		Category:      "Direct Reasoning Models",
		ThinkingModel: "Gemini 4 Argon",
		Badge:         "New",
		Description:   "Balanced multi-step reasoning & planning",
		Speed:         4,
		Quality:       5,
		Cost:          4,
	},
	"claude-opus-5-5": {
		Label:         "Claude Opus 5.5",
		Category:      "Direct Reasoning Models",
		ThinkingModel: "Anthropic Opus 5.5",
		Badge:         "Max Quality",
		Description:   "Deep architecture, nuanced refactoring & code review",
		Speed:         2,
		Quality:       5,
		Cost:          5,
	},
	"claude-sonnet-5-5": {
		Label:         "Claude Sonnet 5.5",
		Category:      "Direct Reasoning Models",
		ThinkingModel: "Anthropic Sonnet 5.5",
		Badge:         "",
		Description:   "Fast, reliable daily software engineering",
		Speed:         4,
		Quality:       4,
		Cost:          3,
	},
	"gemini-3.8-flash-tiered": {
		Label:         "Gemini 3.8 Flash Tiered",
		Category:      "Fast & Lightweight",
		ThinkingModel: "Flash Tiered",
		Badge:         "Fast",
		Description:   "High-throughput rapid iteration (fixed reasoning tier)",
		Speed:         5,
		Quality:       4,
		Cost:          2,
	},
	"gemini-3.5-flash-lite": {
		Label:         "Gemini 3.5 Flash Lite",
		Category:      "Fast & Lightweight",
		ThinkingModel: "Flash Lite",
		Badge:         "Ultra Fast",
		Description:   "Instant lightweight lookups & quick edits",
		Speed:         5,
		Quality:       3,
		Cost:          1,
	},
}

func buildAntigravityModelCatalog(avail []string) ([]ModelOption, string, string) {
	if len(avail) == 0 {
		avail = defaultAntigravityAvailable
	}

	// Group available exact IDs into clean base families + effort levels
	type familyMeta struct {
		base    string
		spec    agFamilySpec
		efforts []string
	}
	order := []string{
		"gemini-pro-orchestrator-neon",
		"gemini-pro-orchestrator-argon",
		"gemini-pro-orchestrator",
		"gemini-4-hydrogen",
		"gemini-4-neon",
		"gemini-4-hydrogen-tiered",
		"gemini-4-carbon",
		"gemini-4-argon",
		"claude-opus-5-5",
		"claude-sonnet-5-5",
		"gemini-3.8-flash-tiered",
		"gemini-3.5-flash-lite",
	}
	effortSuffixes := []string{"-xhigh", "-high", "-medium", "-low", "-max", "-ultra", "-minimal"}

	families := map[string]*familyMeta{}
	var dynamicKeys []string
	for _, exact := range avail {
		base := exact
		eff := ""
		for _, candEff := range effortSuffixes {
			if strings.HasSuffix(exact, candEff) {
				base = strings.TrimSuffix(exact, candEff)
				eff = strings.TrimPrefix(candEff, "-")
				break
			}
		}
		fm, ok := families[base]
		if !ok {
			spec, hasSpec := agFamilySpecs[base]
			if !hasSpec {
				spec = agFamilySpec{
					Label:       base,
					Category:    "Additional Host Models",
					Description: "Dynamically discovered host model",
					Speed:       4,
					Quality:     4,
					Cost:        3,
				}
				if strings.Contains(base, "orchestrator") {
					spec.Category = "Two-Phase Orchestrators"
					spec.ThinkingModel = "Planner: " + base
					spec.Description = "Two-phase Plan → Execute orchestrator"
				} else if strings.HasPrefix(base, "gemini-4-") || strings.Contains(base, "-5-5") {
					spec.Badge = "New"
				}
			}
			fm = &familyMeta{base: base, spec: spec}
			families[base] = fm
			dynamicKeys = append(dynamicKeys, base)
		}
		if eff != "" {
			seenEff := false
			for _, existing := range fm.efforts {
				if existing == eff {
					seenEff = true
					break
				}
			}
			if !seenEff {
				fm.efforts = append(fm.efforts, eff)
			}
		}
	}

	effortOrder := map[string]int{
		"minimal": 1,
		"low":     2,
		"medium":  3,
		"high":    4,
		"xhigh":   5,
		"max":     6,
		"ultra":   7,
	}
	var models []ModelOption
	used := map[string]bool{}
	appendFamily := func(base string) {
		fm, ok := families[base]
		if !ok || used[base] {
			return
		}
		used[base] = true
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
			Label:         fm.spec.Label,
			Description:   fm.spec.Description,
			Category:      fm.spec.Category,
			ThinkingModel: fm.spec.ThinkingModel,
			Badge:         fm.spec.Badge,
			Speed:         fm.spec.Speed,
			Quality:       fm.spec.Quality,
			Cost:          fm.spec.Cost,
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

	defModel := "gemini-4-hydrogen"
	defEffort := "high"
	if _, ok := families["gemini-4-hydrogen"]; !ok && len(models) > 0 {
		defModel = models[0].ID
		defEffort = models[0].DefaultEffort
	}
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
				{ID: "", Label: "Default (Profile)", Category: "Claude Code Models", Description: "Uses your host Claude Code profile default", Speed: 4, Quality: 5, Cost: 3, DefaultEffort: "high", Efforts: []string{"low", "medium", "high", "max"}},
				{ID: "claude-opus-4-8", Label: "Claude Opus 4.8", Category: "Claude Code Models", Description: "Maximum architectural reasoning & complex code review", Badge: "Max", Speed: 2, Quality: 5, Cost: 5, DefaultEffort: "high", Efforts: []string{"low", "medium", "high", "max"}},
				{ID: "claude-sonnet-4-8", Label: "Claude Sonnet 4.8", Category: "Claude Code Models", Description: "Balanced speed & strong daily coding", Speed: 4, Quality: 5, Cost: 3, DefaultEffort: "medium", Efforts: []string{"low", "medium", "high"}},
				{ID: "claude-haiku-4-5-20251001", Label: "Claude Haiku 4.5", Category: "Claude Code Models", Description: "Fast, low-cost execution & edits", Speed: 5, Quality: 3, Cost: 1, DefaultEffort: "low", Efforts: []string{"low", "medium", "high"}},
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
				{ID: "", Label: "DeepSeek Default", Category: "DeepSeek Harness Models", Description: "Active Windows host DeepSeek configuration", Speed: 4, Quality: 4, Cost: 2},
				{ID: "deepseek-reasoner", Label: "DeepSeek R1 Reasoner", Category: "DeepSeek Harness Models", Description: "Chain-of-thought analytical reasoning", Badge: "New", Speed: 3, Quality: 5, Cost: 2, DefaultEffort: "high", Efforts: []string{"medium", "high"}},
				{ID: "deepseek-chat", Label: "DeepSeek V3 Chat", Category: "DeepSeek Harness Models", Description: "Fast direct coding (fixed profile, no effort tiers)", Speed: 5, Quality: 4, Cost: 1},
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
				{ID: "", Label: "Configured Provider", Category: "OpenCode Providers", Description: "Uses OpenCode local provider default", Speed: 4, Quality: 4, Cost: 3},
				{ID: "anthropic/claude-opus-4-8", Label: "Claude Opus 4.8", Category: "OpenCode Providers", Description: "Anthropic Opus via OpenCode", Speed: 2, Quality: 5, Cost: 5},
				{ID: "anthropic/claude-sonnet-4-8", Label: "Claude Sonnet 4.8", Category: "OpenCode Providers", Description: "Anthropic Sonnet via OpenCode", Speed: 4, Quality: 4, Cost: 3},
				{ID: "openai/gpt-6-astra", Label: "GPT-6-Astra", Category: "OpenCode Providers", Description: "OpenAI Astra via OpenCode", Speed: 2, Quality: 5, Cost: 5},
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

func rateCodexModel(id string) (desc string, speed, quality, cost int) {
	s := strings.ToLower(id)
	switch {
	case strings.Contains(s, "astra") || strings.Contains(s, "opus"):
		return "Frontier flagship coding & architecture", 2, 5, 5
	case strings.Contains(s, "sol") || strings.Contains(s, "terra"):
		return "Workhorse model for coding & everyday tasks", 4, 5, 3
	case strings.Contains(s, "luna") || strings.Contains(s, "mini"):
		return "Fast responses for focused iterations", 5, 4, 2
	case strings.Contains(s, "review"):
		return "Specialized code review & static audit", 4, 5, 3
	default:
		return "OpenAI Codex reasoning model", 4, 4, 3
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
				Description             string `json:"description"`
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
			desc, spd, qual, cost := rateCodexModel(id)
			if d := strings.TrimSpace(m.Description); d != "" {
				desc = d
			}
			models = append(models, ModelOption{
				ID:            id,
				Label:         label,
				Description:   desc,
				Category:      "OpenAI Codex Models",
				Badge:         badge,
				Speed:         spd,
				Quality:       qual,
				Cost:          cost,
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
		{ID: "gpt-6-astra", Label: "GPT-6-Astra", Category: "OpenAI Codex Models", Description: "Frontier flagship coding & architecture", Badge: "New", Speed: 2, Quality: 5, Cost: 5, DefaultEffort: "ultra", Efforts: []string{"low", "medium", "high", "xhigh", "max", "ultra"}},
		{ID: "gpt-6.1-sol", Label: "GPT-6.1-Sol", Category: "OpenAI Codex Models", Description: "Latest workhorse model for coding and everyday work", Badge: "New", Speed: 4, Quality: 5, Cost: 3, DefaultEffort: "high", Efforts: []string{"low", "medium", "high", "xhigh", "max", "ultra"}},
		{ID: "gpt-6.1-terra", Label: "GPT-6.1 Terra", Category: "OpenAI Codex Models", Description: "High-capacity engineering & long-context reasoning", Speed: 4, Quality: 5, Cost: 3, DefaultEffort: "high", Efforts: []string{"low", "medium", "high", "xhigh", "max", "ultra"}},
		{ID: "gpt-6-luna", Label: "GPT-6-Luna", Category: "OpenAI Codex Models", Description: "Fast iterations and everyday coding tasks", Speed: 5, Quality: 4, Cost: 2, DefaultEffort: "medium", Efforts: []string{"low", "medium", "high", "xhigh", "max"}},
		{ID: "codex-auto-review", Label: "Codex Auto Review", Category: "OpenAI Codex Models", Description: "Dedicated code review & regression analysis", Speed: 4, Quality: 5, Cost: 3, DefaultEffort: "medium", Efforts: []string{"low", "medium", "high"}},
	}
}

// NormalizeCatalogEffort clamps or clears an effort string so it always matches the target model's supported tiers.
func NormalizeCatalogEffort(cat HarnessCatalog, modelID, effort string) string {
	targetID := strings.TrimSpace(modelID)
	if strings.HasPrefix(targetID, "orchestrator:") {
		targetID = strings.TrimPrefix(targetID, "orchestrator:")
	} else if targetID == "orchestrator" {
		targetID = "gemini-pro-orchestrator"
	}

	var matched *ModelOption
	for i := range cat.Models {
		m := &cat.Models[i]
		if m.ID == targetID || m.ID == modelID {
			matched = m
			break
		}
		for j := range m.Submodels {
			sm := &m.Submodels[j]
			if sm.ID == targetID || sm.ID == modelID {
				matched = sm
				break
			}
		}
		if matched != nil {
			break
		}
	}
	if matched == nil || len(matched.Efforts) == 0 {
		return ""
	}
	eff := strings.ToLower(strings.TrimSpace(effort))
	for _, allowed := range matched.Efforts {
		if allowed == eff {
			return eff
		}
	}
	if matched.DefaultEffort != "" {
		return matched.DefaultEffort
	}
	return matched.Efforts[0]
}

// ResolveAntigravityModelID maps UI model + effort selection (e.g. gemini-4-hydrogen + high)
// to Antigravity LanguageServer model IDs (e.g. gemini-4-hydrogen-high).
func ResolveAntigravityModelID(model, effort string) string {
	m := strings.TrimSpace(model)
	eff := strings.ToLower(strings.TrimSpace(effort))
	if strings.HasPrefix(m, "orchestrator:") {
		m = strings.TrimPrefix(m, "orchestrator:")
	} else if m == "orchestrator" {
		m = "gemini-pro-orchestrator"
	}
	switch m {
	case "", "pro":
		m = "gemini-4-hydrogen"
	case "flash":
		return "gemini-3.8-flash-tiered"
	case "flash_lite":
		return "gemini-3.5-flash-lite"
	}
	if strings.HasPrefix(m, "gemini-pro-orchestrator") {
		return m
	}
	// Exact single-variant IDs or already effort-suffixed IDs pass through untouched
	for _, sfx := range []string{"-xhigh", "-high", "-medium", "-low", "-max", "-ultra", "-minimal", "-tiered", "-lite"} {
		if strings.HasSuffix(m, sfx) && m != "gemini-4-hydrogen-tiered" {
			return m
		}
	}

	agModelsCacheMu.RLock()
	cachedAvail := agModelsCacheList
	agModelsCacheMu.RUnlock()
	if len(cachedAvail) > 0 {
		availSet := make(map[string]bool, len(cachedAvail))
		hasVariant := false
		for _, id := range cachedAvail {
			availSet[id] = true
			if strings.HasPrefix(id, m+"-") {
				hasVariant = true
			}
		}
		if availSet[m] && !hasVariant {
			return m
		}
		if eff != "" && availSet[m+"-"+eff] {
			return m + "-" + eff
		}
		for _, cand := range []string{"high", "xhigh", "medium", "low", "max"} {
			if availSet[m+"-"+cand] {
				return m + "-" + cand
			}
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
		allowXHigh := m == "gemini-4-hydrogen" || m == "gemini-4-neon"
		if eff == "xhigh" && !allowXHigh {
			eff = "high"
		}
		if eff != "low" && eff != "medium" && eff != "high" && eff != "xhigh" {
			eff = "high"
		}
		return m + "-" + eff
	}
	return m
}
