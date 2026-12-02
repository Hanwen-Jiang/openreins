package harness

import (
	"context"
	"os"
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
	"gemini-4-hydrogen": {
		Label:         "Gemini 4 Hydrogen",
		Category:      "Direct Reasoning Models",
		ThinkingModel: "Gemini 4 Hydrogen",
		Badge:         "Default",
		Description:   "Full-stack coding & agentic execution",
		Speed:         4,
		Quality:       5,
		Cost:          3,
	},
	"gemini-4-neon": {
		Label:         "Gemini 4 Neon",
		Category:      "Direct Reasoning Models",
		ThinkingModel: "Gemini 4 Neon",
		Badge:         "New",
		Description:   "Frontier deep reasoning & complex architecture",
		Speed:         3,
		Quality:       5,
		Cost:          5,
	},
	"gemini-4-hydrogen-tiered": {
		Label:         "Gemini 4 Hydrogen Tiered",
		Category:      "Direct Reasoning Models",
		ThinkingModel: "Hydrogen Tiered",
		Badge:         "High/XHigh",
		Description:   "Tiered depth compute (High & XHigh)",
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
		ThinkingModel: "Opus 5.5",
		Badge:         "Max Quality",
		Description:   "Deep architecture, refactoring & review",
		Speed:         2,
		Quality:       5,
		Cost:          5,
	},
	"claude-sonnet-5-5": {
		Label:         "Claude Sonnet 5.5",
		Category:      "Direct Reasoning Models",
		ThinkingModel: "Sonnet 5.5",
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
		Description:   "High-throughput rapid iteration",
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
	hasOrchestratorRuntime := false
	for _, exact := range avail {
		if strings.HasPrefix(exact, "gemini-pro-orchestrator") {
			hasOrchestratorRuntime = true
			continue
		}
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
				if strings.HasPrefix(base, "gemini-4-") || strings.Contains(base, "-5-5") {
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
	sortFamilyEfforts := func(rawEffs []string) ([]string, string) {
		sortedEff := make([]string, len(rawEffs))
		copy(sortedEff, rawEffs)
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
		return sortedEff, defEff
	}

	var models []ModelOption
	// Synthesize Orchestrators strictly from live orchestrator-model-roles present in `avail`,
	// inheriting the thinking model's real supported effort tiers.
	if hasOrchestratorRuntime {
		orchRoleOrder := []struct {
			planner string
			label   string
			think   string
			desc    string
			badge   string
		}{
			{"gemini-4-carbon", "Orchestrator · Carbon", "Gemini 4 Carbon", "Gemini 4 Carbon planner → Hydrogen executor", "Balanced"},
			{"gemini-4-neon", "Orchestrator · Neon", "Gemini 4 Neon", "Gemini 4 Neon planner → Hydrogen executor", "Frontier"},
			{"claude-opus-5-5", "Orchestrator · Opus 5.5", "Claude Opus 5.5", "Claude Opus 5.5 planner → Hydrogen executor", "Max Quality"},
			{"gemini-4-argon", "Orchestrator · Argon", "Gemini 4 Argon", "Gemini 4 Argon planner → Hydrogen executor", "Agile"},
		}
		for _, role := range orchRoleOrder {
			fm, ok := families[role.planner]
			if !ok {
				continue
			}
			sortedEff, defEff := sortFamilyEfforts(fm.efforts)
			models = append(models, ModelOption{
				ID:            "orchestrator:" + role.planner,
				Label:         role.label,
				Description:   role.desc,
				Category:      "Orchestrators",
				ThinkingModel: role.think,
				Badge:         role.badge,
				Speed:         fm.spec.Speed,
				Quality:       fm.spec.Quality,
				Cost:          fm.spec.Cost,
				DefaultEffort: defEff,
				Efforts:       sortedEff,
			})
		}
	}

	used := map[string]bool{}
	appendFamily := func(base string) {
		fm, ok := families[base]
		if !ok || used[base] {
			return
		}
		used[base] = true
		sortedEff, defEff := sortFamilyEfforts(fm.efforts)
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
	return BuildCatalogsCached(scopes, false)
}

// NormalizeCatalogEffort clamps or clears an effort string so it always matches the target model's supported tiers.
func NormalizeCatalogEffort(cat HarnessCatalog, modelID, effort string) string {
	targetID := strings.TrimSpace(modelID)
	switch targetID {
	case "orchestrator", "gemini-pro-orchestrator":
		targetID = "orchestrator:gemini-4-carbon"
	case "gemini-pro-orchestrator-neon":
		targetID = "orchestrator:gemini-4-neon"
	case "gemini-pro-orchestrator-argon":
		targetID = "orchestrator:gemini-4-argon"
	}

	findModel := func(id string) *ModelOption {
		for i := range cat.Models {
			m := &cat.Models[i]
			if m.ID == id {
				return m
			}
			for j := range m.Submodels {
				sm := &m.Submodels[j]
				if sm.ID == id {
					return sm
				}
			}
		}
		return nil
	}

	matched := findModel(targetID)
	if matched == nil && targetID != modelID {
		matched = findModel(strings.TrimSpace(modelID))
	}
	if matched == nil && strings.HasPrefix(targetID, "orchestrator:") {
		matched = findModel(strings.TrimPrefix(targetID, "orchestrator:"))
	}
	eff := strings.ToLower(strings.TrimSpace(effort))
	if matched == nil {
		// Custom/Day-0 model IDs not yet in catalog pass valid effort strings through.
		switch eff {
		case "minimal", "low", "medium", "high", "xhigh", "max", "ultra":
			return eff
		}
		return ""
	}
	if len(matched.Efforts) == 0 {
		return ""
	}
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
	switch m {
	case "orchestrator", "gemini-pro-orchestrator":
		m = "orchestrator:gemini-4-carbon"
	case "gemini-pro-orchestrator-neon":
		m = "orchestrator:gemini-4-neon"
	case "gemini-pro-orchestrator-argon":
		m = "orchestrator:gemini-4-argon"
	}
	if strings.HasPrefix(m, "orchestrator:") {
		planner := strings.TrimPrefix(m, "orchestrator:")
		if eff == "" || eff == "high" {
			switch planner {
			case "gemini-4-carbon":
				return "gemini-pro-orchestrator"
			case "gemini-4-neon":
				return "gemini-pro-orchestrator-neon"
			case "gemini-4-argon":
				return "gemini-pro-orchestrator-argon"
			}
		}
		m = planner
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
