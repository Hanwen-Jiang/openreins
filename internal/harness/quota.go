package harness

import (
	"bufio"
	"bytes"
	"context"
	"encoding/json"
	"fmt"
	"io"
	"math"
	"net/http"
	"os"
	"os/exec"
	"path/filepath"
	"sort"
	"strconv"
	"strings"
	"sync"
	"time"

	"github.com/Hanwen-Jiang/openreins/internal/scope"
)

const quotaCacheTTL = 45 * time.Second

// QuotaWindow describes a 5-hour or weekly rate-limit / token usage window.
type QuotaWindow struct {
	Label            string   `json:"label"`
	RemainingPercent *float64 `json:"remaining_percent,omitempty"`
	UsedPercent      *float64 `json:"used_percent,omitempty"`
	ResetsAt         int64    `json:"resets_at,omitempty"`
	WindowMinutes    int      `json:"window_minutes,omitempty"`
	Tokens           int64    `json:"tokens,omitempty"`
}

// HarnessQuota captures remaining quota, rolling token windows, balance, context pressure, and throughput for one harness.
type HarnessQuota struct {
	Harness         string       `json:"harness"`
	Source          string       `json:"source"`
	PlanType        string       `json:"plan_type,omitempty"`
	PrimaryWindow   *QuotaWindow `json:"primary_window,omitempty"`
	SecondaryWindow *QuotaWindow `json:"secondary_window,omitempty"`
	BalanceText     string       `json:"balance_text,omitempty"`
	Tokens5h        int64        `json:"tokens_5h"`
	Tokens7d        int64        `json:"tokens_7d"`
	ContextUsed     int64        `json:"context_used,omitempty"`
	ContextLimit    int64        `json:"context_limit,omitempty"`
	LastTokPerSec   float64      `json:"last_tok_per_sec,omitempty"`
	UpdatedAt       int64        `json:"updated_at"`
}

var (
	quotaCacheMu   sync.RWMutex
	quotaCacheAt   time.Time
	quotaCacheKey  string
	quotaCacheData []HarnessQuota
)

// CollectQuotasCached returns live/local quota snapshots across all harnesses with a 45s cache unless refresh is true.
func CollectQuotasCached(ctx context.Context, scopes *scope.Manager, activeHarness, activeSessionID string, refresh bool) []HarnessQuota {
	key := scopeCacheKey(scopes) + "|" + activeHarness + "|" + activeSessionID
	if !refresh {
		quotaCacheMu.RLock()
		if len(quotaCacheData) > 0 && quotaCacheKey == key && time.Since(quotaCacheAt) < quotaCacheTTL {
			out := make([]HarnessQuota, len(quotaCacheData))
			copy(out, quotaCacheData)
			quotaCacheMu.RUnlock()
			return out
		}
		quotaCacheMu.RUnlock()
	}

	built := collectAllQuotas(ctx, scopes, activeSessionID)
	quotaCacheMu.Lock()
	quotaCacheData = append([]HarnessQuota(nil), built...)
	quotaCacheKey = key
	quotaCacheAt = time.Now()
	quotaCacheMu.Unlock()
	return built
}

func collectAllQuotas(ctx context.Context, scopes *scope.Manager, activeSessionID string) []HarnessQuota {
	qctx, cancel := context.WithTimeout(ctx, 4500*time.Millisecond)
	defer cancel()

	var (
		wg  sync.WaitGroup
		mu  sync.Mutex
		res = make([]HarnessQuota, 0, 6)
	)
	add := func(q HarnessQuota) {
		mu.Lock()
		res = append(res, q)
		mu.Unlock()
	}

	wg.Add(5)
	go func() { defer wg.Done(); add(collectAntigravityQuota(scopes, activeSessionID)) }()
	go func() { defer wg.Done(); add(collectCodexQuota(qctx, scopes, activeSessionID)) }()
	go func() { defer wg.Done(); add(collectClaudeQuota(qctx, scopes, activeSessionID)) }()
	go func() { defer wg.Done(); add(collectOpenCodeQuota(scopes)) }()
	go func() {
		defer wg.Done()
		add(collectSimpleSessionQuota(scopes, "dsh", ".dsh", 1000000))
		add(collectSimpleSessionQuota(scopes, "codebuddy", ".codebuddy", 200000))
	}()
	wg.Wait()

	order := map[string]int{
		"antigravity": 1,
		"codex":       2,
		"claude-code": 3,
		"opencode":    4,
		"dsh":         5,
		"codebuddy":   6,
	}
	sort.Slice(res, func(i, j int) bool {
		return order[res[i].Harness] < order[res[j].Harness]
	})
	return res
}

func float64Ptr(v float64) *float64 {
	r := math.Round(v*10) / 10
	return &r
}

func normalizeWindowFromUsed(label string, defaultMins int, usedPct float64, winMins int, resetsAt int64, nowUnix int64) *QuotaWindow {
	if winMins <= 0 {
		winMins = defaultMins
	}
	if resetsAt > 0 && nowUnix >= resetsAt {
		usedPct = 0
	}
	if usedPct < 0 {
		usedPct = 0
	}
	if usedPct > 100 {
		usedPct = 100
	}
	rem := 100.0 - usedPct
	return &QuotaWindow{
		Label:            label,
		RemainingPercent: float64Ptr(rem),
		UsedPercent:      float64Ptr(usedPct),
		ResetsAt:         resetsAt,
		WindowMinutes:    winMins,
	}
}

type codexRateLimitWindowRaw struct {
	UsedPercent   float64 `json:"used_percent"`
	UsedPctCamel  float64 `json:"usedPercent"`
	WindowMinutes int     `json:"window_minutes"`
	WinMinsCamel  int     `json:"windowDurationMins"`
	ResetsAt      int64   `json:"resets_at"`
	ResetsAtCamel int64   `json:"resetsAt"`
}

type codexRateLimitPayloadRaw struct {
	LimitID   string                   `json:"limit_id"`
	LimitIDC  string                   `json:"limitId"`
	PlanType  string                   `json:"plan_type"`
	PlanTypeC string                   `json:"planType"`
	Primary   *codexRateLimitWindowRaw `json:"primary"`
	Secondary *codexRateLimitWindowRaw `json:"secondary"`
	Credits   *struct {
		HasCredits bool   `json:"has_credits"`
		HasCredC   bool   `json:"hasCredits"`
		Unlimited  bool   `json:"unlimited"`
		Balance    string `json:"balance"`
	} `json:"credits"`
}

func applyCodexRateLimitToQuota(q *HarnessQuota, rl *codexRateLimitPayloadRaw, nowUnix int64) {
	if rl == nil {
		return
	}
	if p := firstNonEmpty(rl.PlanType, rl.PlanTypeC); p != "" && q.PlanType == "" {
		q.PlanType = p
	}
	if rl.Primary != nil {
		used := rl.Primary.UsedPercent
		if used == 0 && rl.Primary.UsedPctCamel != 0 {
			used = rl.Primary.UsedPctCamel
		}
		wMins := rl.Primary.WindowMinutes
		if wMins == 0 {
			wMins = rl.Primary.WinMinsCamel
		}
		resAt := rl.Primary.ResetsAt
		if resAt == 0 {
			resAt = rl.Primary.ResetsAtCamel
		}
		w := normalizeWindowFromUsed("5h", 300, used, wMins, resAt, nowUnix)
		w.Tokens = q.Tokens5h
		q.PrimaryWindow = w
	}
	if rl.Secondary != nil {
		used := rl.Secondary.UsedPercent
		if used == 0 && rl.Secondary.UsedPctCamel != 0 {
			used = rl.Secondary.UsedPctCamel
		}
		wMins := rl.Secondary.WindowMinutes
		if wMins == 0 {
			wMins = rl.Secondary.WinMinsCamel
		}
		resAt := rl.Secondary.ResetsAt
		if resAt == 0 {
			resAt = rl.Secondary.ResetsAtCamel
		}
		w := normalizeWindowFromUsed("周", 10080, used, wMins, resAt, nowUnix)
		w.Tokens = q.Tokens7d
		q.SecondaryWindow = w
	}
	if rl.Credits != nil {
		if rl.Credits.Unlimited {
			q.BalanceText = "Unlimited"
		} else if rl.Credits.HasCredits || rl.Credits.HasCredC {
			if b := strings.TrimSpace(rl.Credits.Balance); b != "" && b != "0" {
				if strings.HasPrefix(b, "$") || strings.HasPrefix(b, "¥") {
					q.BalanceText = b
				} else {
					q.BalanceText = "$" + b
				}
			}
		}
	}
}

func parseCodexRolloutQuotaData(rolloutPaths []string, activeSessionID string, now time.Time) (bestRL *codexRateLimitPayloadRaw, tokens5h, tokens7d, ctxUsed, ctxLimit int64) {
	nowUnix := now.Unix()
	cutoff5h := now.Add(-5 * time.Hour).Unix()
	cutoff7d := now.Add(-7 * 24 * time.Hour).Unix()
	var bestRLTime int64
	bestIsPrimaryCodex := false
	var latestActiveTime int64

	for _, p := range rolloutPaths {
		st, err := os.Stat(p)
		if err != nil {
			continue
		}
		mtime := st.ModTime().Unix()
		matchesActive := activeSessionID != "" && strings.Contains(strings.ToLower(p), strings.ToLower(activeSessionID))
		if mtime < cutoff7d && len(rolloutPaths) > 1 && bestRL != nil && !matchesActive {
			continue
		}

		f, err := os.Open(p)
		if err != nil {
			continue
		}
		sc := bufio.NewScanner(f)
		sc.Buffer(make([]byte, 32*1024), 8*1024*1024)

		var fileLastTotal int64
		var fileCtxWin int64
		for sc.Scan() {
			raw := sc.Bytes()
			if !bytes.Contains(raw, []byte("token_count")) && !bytes.Contains(raw, []byte("rate_limits")) {
				continue
			}
			var obj struct {
				Type      string `json:"type"`
				Timestamp string `json:"timestamp"`
				Payload   struct {
					Type string `json:"type"`
					Info *struct {
						TotalTokenUsage *struct {
							TotalTokens int64 `json:"total_tokens"`
						} `json:"total_token_usage"`
						LastTokenUsage *struct {
							TotalTokens int64 `json:"total_tokens"`
						} `json:"last_token_usage"`
						ModelContextWindow int64 `json:"model_context_window"`
					} `json:"info"`
					RateLimits *codexRateLimitPayloadRaw `json:"rate_limits"`
				} `json:"payload"`
			}
			if json.Unmarshal(raw, &obj) != nil {
				continue
			}
			ts := parseTimestampUnix(obj.Timestamp)
			if ts == 0 {
				ts = mtime
			}
			if obj.Payload.Info != nil {
				if obj.Payload.Info.LastTokenUsage != nil && obj.Payload.Info.LastTokenUsage.TotalTokens > 0 {
					t := obj.Payload.Info.LastTokenUsage.TotalTokens
					if ts >= cutoff7d {
						tokens7d += t
					}
					if ts >= cutoff5h {
						tokens5h += t
					}
					fileLastTotal = t
				} else if obj.Payload.Info.TotalTokenUsage != nil && obj.Payload.Info.TotalTokenUsage.TotalTokens > 0 {
					fileLastTotal = obj.Payload.Info.TotalTokenUsage.TotalTokens
				}
				if obj.Payload.Info.ModelContextWindow > 0 {
					fileCtxWin = obj.Payload.Info.ModelContextWindow
				}
			}
			if rl := obj.Payload.RateLimits; rl != nil && (rl.Primary != nil || rl.Secondary != nil) {
				lid := strings.ToLower(firstNonEmpty(rl.LimitID, rl.LimitIDC))
				isCodex := lid == "" || lid == "codex"
				if bestRL == nil || (isCodex && !bestIsPrimaryCodex) || (isCodex == bestIsPrimaryCodex && ts >= bestRLTime) {
					cp := *rl
					bestRL = &cp
					bestRLTime = ts
					bestIsPrimaryCodex = isCodex
				}
			}
		}
		f.Close()

		if (matchesActive || activeSessionID == "") && fileLastTotal > 0 && mtime >= latestActiveTime {
			if matchesActive || ctxUsed == 0 {
				latestActiveTime = mtime
				ctxUsed = fileLastTotal
				if fileCtxWin > 0 {
					ctxLimit = fileCtxWin
				}
			}
		}
	}
	_ = nowUnix
	return bestRL, tokens5h, tokens7d, ctxUsed, ctxLimit
}

func probeCodexLiveRateLimits(ctx context.Context, scopes *scope.Manager) *codexRateLimitPayloadRaw {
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
	pctx, cancel := context.WithTimeout(ctx, 2000*time.Millisecond)
	defer cancel()

	req := `{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"clientInfo":{"name":"openreins","version":"1.0"}}}` + "\n" +
		`{"jsonrpc":"2.0","method":"initialized","params":{}}` + "\n" +
		`{"jsonrpc":"2.0","id":2,"method":"account/rateLimits/read","params":{}}` + "\n"
	cmd := exec.CommandContext(pctx, bin, "app-server")
	cmd.Stdin = strings.NewReader(req)
	out, err := cmd.Output()
	if err != nil && len(out) == 0 {
		return nil
	}
	for _, ln := range bytes.Split(out, []byte("\n")) {
		ln = bytes.TrimSpace(ln)
		if !bytes.Contains(ln, []byte(`"rateLimits`)) {
			continue
		}
		var resp struct {
			Result struct {
				RateLimits          *codexRateLimitPayloadRaw            `json:"rateLimits"`
				RateLimitsByLimitID map[string]*codexRateLimitPayloadRaw `json:"rateLimitsByLimitId"`
			} `json:"result"`
		}
		if json.Unmarshal(ln, &resp) == nil {
			if c, ok := resp.Result.RateLimitsByLimitID["codex"]; ok && (c.Primary != nil || c.Secondary != nil) {
				return c
			}
			if resp.Result.RateLimits != nil && (resp.Result.RateLimits.Primary != nil || resp.Result.RateLimits.Secondary != nil) {
				return resp.Result.RateLimits
			}
		}
	}
	return nil
}

func collectCodexQuota(ctx context.Context, scopes *scope.Manager, activeSessionID string) HarnessQuota {
	now := time.Now()
	q := HarnessQuota{
		Harness:   "codex",
		Source:    "codex-rollout",
		UpdatedAt: now.Unix(),
	}
	type cand struct {
		path  string
		mtime int64
	}
	var cands []cand
	if scopes != nil {
		for _, root := range codexSessionRoots(scopes) {
			_ = filepath.WalkDir(root.dir, func(p string, d os.DirEntry, err error) error {
				if err != nil || d.IsDir() || !strings.HasSuffix(d.Name(), ".jsonl") {
					return nil
				}
				if info, ierr := d.Info(); ierr == nil {
					cands = append(cands, cand{path: p, mtime: info.ModTime().Unix()})
				}
				return nil
			})
		}
	}
	sort.Slice(cands, func(i, j int) bool { return cands[i].mtime > cands[j].mtime })
	limit := minInt(12, len(cands))
	paths := make([]string, limit)
	for i := 0; i < limit; i++ {
		paths[i] = cands[i].path
	}

	bestRL, t5h, t7d, ctxUsed, ctxLimit := parseCodexRolloutQuotaData(paths, activeSessionID, now)
	q.Tokens5h = t5h
	q.Tokens7d = t7d
	q.ContextUsed = ctxUsed
	q.ContextLimit = ctxLimit

	if liveRL := probeCodexLiveRateLimits(ctx, scopes); liveRL != nil {
		bestRL = liveRL
		q.Source = "codex-live"
	}
	if bestRL != nil {
		applyCodexRateLimitToQuota(&q, bestRL, now.Unix())
	} else {
		q.PrimaryWindow = &QuotaWindow{Label: "5h", WindowMinutes: 300, Tokens: t5h}
		q.SecondaryWindow = &QuotaWindow{Label: "周", WindowMinutes: 10080, Tokens: t7d}
	}
	return q
}

type agTranscriptStats struct {
	tokens5h      int64
	tokens7d      int64
	ctxUsed       int64
	lastTokPerSec float64
}

func parseAGTranscriptQuota(tpath string, now time.Time) agTranscriptStats {
	var stats agTranscriptStats
	f, err := os.Open(tpath)
	if err != nil {
		return stats
	}
	defer f.Close()

	cutoff5h := now.Add(-5 * time.Hour).Unix()
	cutoff7d := now.Add(-7 * 24 * time.Hour).Unix()
	sc := bufio.NewScanner(f)
	sc.Buffer(make([]byte, 32*1024), 4*1024*1024)

	var pendingStart float64
	var pendingOut int64
	var maxCtxTS int64
	for sc.Scan() {
		raw := sc.Bytes()
		if !bytes.Contains(raw, []byte("created_at")) {
			continue
		}
		var obj struct {
			Type            string `json:"type"`
			CreatedAt       string `json:"created_at"`
			InputTokens     int64  `json:"input_tokens"`
			OutputTokens    int64  `json:"output_tokens"`
			CacheReadTokens int64  `json:"cache_read_tokens"`
		}
		if json.Unmarshal(raw, &obj) != nil {
			continue
		}
		var tsUnix int64
		var tsFloat float64
		if t, perr := time.Parse(time.RFC3339Nano, strings.TrimSpace(obj.CreatedAt)); perr == nil {
			tsUnix = t.Unix()
			tsFloat = float64(t.UnixNano()) / 1e9
		}
		if tsFloat > 0 {
			if pendingOut >= 80 && pendingStart > 0 && tsFloat > pendingStart {
				dt := tsFloat - pendingStart
				if dt >= 1.0 && dt <= 180 {
					tps := float64(pendingOut) / dt
					if tps <= 320 {
						stats.lastTokPerSec = math.Round(tps*10) / 10
					}
				}
			}
			pendingOut = 0
			pendingStart = 0
		}
		if obj.Type == "PLANNER_RESPONSE" {
			stepTok := obj.InputTokens + obj.OutputTokens
			if tsUnix >= cutoff7d {
				stats.tokens7d += stepTok
			}
			if tsUnix >= cutoff5h {
				stats.tokens5h += stepTok
			}
			if obj.InputTokens+obj.CacheReadTokens > 0 && tsUnix >= maxCtxTS {
				maxCtxTS = tsUnix
				stats.ctxUsed = obj.InputTokens + obj.CacheReadTokens + obj.OutputTokens
			}
			if tsFloat > 0 && obj.OutputTokens > 0 {
				pendingStart = tsFloat
				pendingOut = obj.OutputTokens
			}
		}
	}
	return stats
}

func collectAntigravityQuota(scopes *scope.Manager, activeSessionID string) HarnessQuota {
	now := time.Now()
	q := HarnessQuota{
		Harness:      "antigravity",
		Source:       "local-telemetry",
		ContextLimit: 1000000,
		UpdatedAt:    now.Unix(),
	}
	home := ""
	if scopes != nil {
		home = scopes.WSLHome
	}
	if home == "" {
		home, _ = os.UserHomeDir()
	}
	brainDir := filepath.Join(home, ".gemini", "antigravity", "brain")
	entries, err := os.ReadDir(brainDir)
	if err != nil {
		q.PrimaryWindow = &QuotaWindow{Label: "5h", WindowMinutes: 300}
		q.SecondaryWindow = &QuotaWindow{Label: "周", WindowMinutes: 10080}
		return q
	}

	type cand struct {
		cid   string
		path  string
		mtime int64
	}
	cutoff7d := now.Add(-7 * 24 * time.Hour).Unix()
	var cands []cand
	for _, de := range entries {
		if !de.IsDir() || len(de.Name()) < 8 {
			continue
		}
		tp := filepath.Join(brainDir, de.Name(), ".system_generated", "logs", "transcript.jsonl")
		if st, serr := os.Stat(tp); serr == nil {
			mt := st.ModTime().Unix()
			if mt >= cutoff7d || (activeSessionID != "" && strings.HasPrefix(strings.ToLower(de.Name()), strings.ToLower(activeSessionID))) {
				cands = append(cands, cand{cid: de.Name(), path: tp, mtime: mt})
			}
		}
	}
	sort.Slice(cands, func(i, j int) bool { return cands[i].mtime > cands[j].mtime })

	var latestCtx int64
	var latestTPS float64
	for i, c := range cands {
		if i >= 40 {
			break
		}
		st := parseAGTranscriptQuota(c.path, now)
		q.Tokens5h += st.tokens5h
		q.Tokens7d += st.tokens7d
		if i == 0 && st.ctxUsed > 0 {
			latestCtx = st.ctxUsed
		}
		if latestTPS == 0 && st.lastTokPerSec > 0 {
			latestTPS = st.lastTokPerSec
		}
		if activeSessionID != "" && strings.HasPrefix(strings.ToLower(c.cid), strings.ToLower(activeSessionID)) {
			if st.ctxUsed > 0 {
				q.ContextUsed = st.ctxUsed
			}
			if st.lastTokPerSec > 0 {
				q.LastTokPerSec = st.lastTokPerSec
			}
		}
	}
	if q.ContextUsed == 0 {
		q.ContextUsed = latestCtx
	}
	if q.LastTokPerSec == 0 {
		q.LastTokPerSec = latestTPS
	}
	q.PrimaryWindow = &QuotaWindow{Label: "5h", WindowMinutes: 300, Tokens: q.Tokens5h}
	q.SecondaryWindow = &QuotaWindow{Label: "周", WindowMinutes: 10080, Tokens: q.Tokens7d}
	return q
}

func collectClaudeQuota(ctx context.Context, scopes *scope.Manager, activeSessionID string) HarnessQuota {
	now := time.Now()
	cutoff5h := now.Add(-5 * time.Hour).Unix()
	cutoff7d := now.Add(-7 * 24 * time.Hour).Unix()
	q := HarnessQuota{
		Harness:      "claude-code",
		Source:       "local-telemetry",
		ContextLimit: 200000,
		UpdatedAt:    now.Unix(),
	}

	type cand struct {
		path  string
		mtime int64
	}
	var cands []cand
	if scopes != nil {
		for _, root := range claudeProjectDirs(scopes) {
			_ = filepath.WalkDir(root.dir, func(p string, d os.DirEntry, err error) error {
				if err != nil || d.IsDir() || !strings.HasSuffix(d.Name(), ".jsonl") {
					return nil
				}
				if info, ierr := d.Info(); ierr == nil {
					mt := info.ModTime().Unix()
					if mt >= cutoff7d || (activeSessionID != "" && strings.Contains(p, activeSessionID)) {
						cands = append(cands, cand{path: p, mtime: mt})
					}
				}
				return nil
			})
		}
	}
	sort.Slice(cands, func(i, j int) bool { return cands[i].mtime > cands[j].mtime })

	var latestCtx int64
	var latestTPS float64
	for i, c := range cands {
		if i >= 30 {
			break
		}
		f, err := os.Open(c.path)
		if err != nil {
			continue
		}
		sc := bufio.NewScanner(f)
		sc.Buffer(make([]byte, 32*1024), 8*1024*1024)
		var prevTS float64
		var fileCtx int64
		var fileTPS float64
		for sc.Scan() {
			raw := sc.Bytes()
			var obj struct {
				Type      string `json:"type"`
				Timestamp string `json:"timestamp"`
				Message   struct {
					Model string `json:"model"`
					Usage *struct {
						InputTokens              int64 `json:"input_tokens"`
						CacheCreationInputTokens int64 `json:"cache_creation_input_tokens"`
						CacheReadInputTokens     int64 `json:"cache_read_input_tokens"`
						OutputTokens             int64 `json:"output_tokens"`
					} `json:"usage"`
				} `json:"message"`
			}
			if json.Unmarshal(raw, &obj) != nil {
				continue
			}
			var tsUnix int64
			var tsFloat float64
			if t, perr := time.Parse(time.RFC3339Nano, strings.TrimSpace(obj.Timestamp)); perr == nil {
				tsUnix = t.Unix()
				tsFloat = float64(t.UnixNano()) / 1e9
			}
			if obj.Type == "assistant" && obj.Message.Usage != nil {
				u := obj.Message.Usage
				billTok := u.InputTokens + u.OutputTokens + u.CacheCreationInputTokens
				if tsUnix >= cutoff7d {
					q.Tokens7d += billTok
				}
				if tsUnix >= cutoff5h {
					q.Tokens5h += billTok
				}
				if ctx := u.InputTokens + u.CacheCreationInputTokens + u.CacheReadInputTokens; ctx > 0 {
					fileCtx = ctx
				}
				mLow := strings.ToLower(obj.Message.Model)
				if strings.Contains(mLow, "1m") || strings.Contains(mLow, "fable") || strings.Contains(mLow, "5-5") {
					q.ContextLimit = 1000000
				}
				if u.OutputTokens >= 80 && prevTS > 0 && tsFloat > prevTS {
					dt := tsFloat - prevTS
					if dt >= 0.5 && dt <= 180 {
						fileTPS = math.Round((float64(u.OutputTokens)/dt)*10) / 10
					}
				}
			}
			if tsFloat > 0 {
				prevTS = tsFloat
			}
		}
		f.Close()

		if i == 0 {
			latestCtx = fileCtx
			latestTPS = fileTPS
		}
		if activeSessionID != "" && strings.Contains(c.path, activeSessionID) {
			if fileCtx > 0 {
				q.ContextUsed = fileCtx
			}
			if fileTPS > 0 {
				q.LastTokPerSec = fileTPS
			}
		}
	}
	if q.ContextUsed == 0 {
		q.ContextUsed = latestCtx
	}
	if q.LastTokPerSec == 0 {
		q.LastTokPerSec = latestTPS
	}

	// Best-effort standard OpenAI/NewAPI billing check on non-Anthropic relay URL (token strictly in memory)
	for _, h := range hostProfileHomes(scopes) {
		raw, err := os.ReadFile(filepath.Join(h, ".claude", "settings.json"))
		if err != nil {
			continue
		}
		var doc struct {
			Env map[string]string `json:"env"`
		}
		if json.Unmarshal(raw, &doc) != nil {
			continue
		}
		for _, k := range []string{"ANTHROPIC_MODEL", "ANTHROPIC_DEFAULT_OPUS_MODEL", "ANTHROPIC_DEFAULT_FABLE_MODEL"} {
			if strings.Contains(strings.ToLower(doc.Env[k]), "[1m]") {
				q.ContextLimit = 1000000
			}
		}
		base := strings.TrimRight(strings.TrimSpace(doc.Env["ANTHROPIC_BASE_URL"]), "/")
		tok := strings.TrimSpace(doc.Env["ANTHROPIC_AUTH_TOKEN"])
		if base == "" || tok == "" || strings.Contains(base, ".example") || strings.Contains(base, "api.anthropic.com") {
			continue
		}
		if balText, remPct, ok := probeGatewayBillingBalance(ctx, base, tok); ok {
			q.Source = "gateway-billing"
			q.BalanceText = balText
			if remPct != nil {
				q.PrimaryWindow = &QuotaWindow{
					Label:            "额度",
					RemainingPercent: remPct,
					UsedPercent:      float64Ptr(100.0 - *remPct),
					Tokens:           q.Tokens5h,
				}
			}
			break
		}
	}

	if q.PrimaryWindow == nil {
		q.PrimaryWindow = &QuotaWindow{Label: "5h", WindowMinutes: 300, Tokens: q.Tokens5h}
	}
	q.SecondaryWindow = &QuotaWindow{Label: "周", WindowMinutes: 10080, Tokens: q.Tokens7d}
	return q
}

func probeGatewayBillingBalance(ctx context.Context, baseURL, token string) (string, *float64, bool) {
	bctx, cancel := context.WithTimeout(ctx, 2*time.Second)
	defer cancel()

	req, err := http.NewRequestWithContext(bctx, http.MethodGet, baseURL+"/v1/dashboard/billing/subscription", nil)
	if err != nil {
		return "", nil, false
	}
	req.Header.Set("Authorization", "Bearer "+token)
	req.Header.Set("User-Agent", "OpenReins/1.0")
	resp, err := (&http.Client{Timeout: 2 * time.Second}).Do(req)
	if err != nil {
		return "", nil, false
	}
	raw, _ := io.ReadAll(io.LimitReader(resp.Body, 256*1024))
	resp.Body.Close()
	if resp.StatusCode != http.StatusOK {
		return "", nil, false
	}
	var sub struct {
		HasPaymentMethod bool    `json:"has_payment_method"`
		HardLimitUSD     float64 `json:"hard_limit_usd"`
		SystemHardLimit  float64 `json:"system_hard_limit_usd"`
		AccessUntil      int64   `json:"access_until"`
	}
	if json.Unmarshal(raw, &sub) != nil {
		return "", nil, false
	}
	limitUSD := sub.HardLimitUSD
	if limitUSD <= 0 {
		limitUSD = sub.SystemHardLimit
	}
	if limitUSD <= 0 {
		return "", nil, false
	}

	// Fetch usage over the last 30 days
	startDate := time.Now().Add(-30 * 24 * time.Hour).Format("2006-01-02")
	endDate := time.Now().Add(24 * time.Hour).Format("2006-01-02")
	ureq, err := http.NewRequestWithContext(bctx, http.MethodGet,
		fmt.Sprintf("%s/v1/dashboard/billing/usage?start_date=%s&end_date=%s", baseURL, startDate, endDate), nil)
	var usedUSD float64
	if err == nil {
		ureq.Header.Set("Authorization", "Bearer "+token)
		ureq.Header.Set("User-Agent", "OpenReins/1.0")
		if uresp, uerr := (&http.Client{Timeout: 2 * time.Second}).Do(ureq); uerr == nil {
			uraw, _ := io.ReadAll(io.LimitReader(uresp.Body, 256*1024))
			uresp.Body.Close()
			if uresp.StatusCode == http.StatusOK {
				var udoc struct {
					TotalUsage float64 `json:"total_usage"` // OpenAI billing returns cents
				}
				if json.Unmarshal(uraw, &udoc) == nil {
					usedUSD = udoc.TotalUsage / 100.0
				}
			}
		}
	}
	remUSD := math.Max(0, limitUSD-usedUSD)
	pct := math.Max(0, math.Min(100, (remUSD/limitUSD)*100.0))
	return "$" + strconv.FormatFloat(remUSD, 'f', 2, 64), float64Ptr(pct), true
}

func collectOpenCodeQuota(scopes *scope.Manager) HarnessQuota {
	now := time.Now()
	q := HarnessQuota{
		Harness:         "opencode",
		Source:          "local-telemetry",
		ContextLimit:    1000000,
		PrimaryWindow:   &QuotaWindow{Label: "5h", WindowMinutes: 300},
		SecondaryWindow: &QuotaWindow{Label: "周", WindowMinutes: 10080},
		UpdatedAt:       now.Unix(),
	}
	if scopes != nil && scopes.WSLHome != "" {
		sessRoot := filepath.Join(scopes.WSLHome, ".local", "share", "opencode", "storage", "session")
		cutoff5h := now.Add(-5 * time.Hour).Unix()
		cutoff7d := now.Add(-7 * 24 * time.Hour).Unix()
		_ = filepath.WalkDir(sessRoot, func(p string, d os.DirEntry, err error) error {
			if err != nil || d.IsDir() || !strings.HasSuffix(d.Name(), ".json") {
				return nil
			}
			if info, ierr := d.Info(); ierr == nil {
				mt := info.ModTime().Unix()
				if mt >= cutoff7d {
					q.SecondaryWindow.WindowMinutes = 10080
				}
				if mt >= cutoff5h {
					q.PrimaryWindow.WindowMinutes = 300
				}
			}
			return nil
		})
	}
	return q
}

func collectSimpleSessionQuota(scopes *scope.Manager, harnessID, dotDir string, ctxLimit int64) HarnessQuota {
	now := time.Now()
	q := HarnessQuota{
		Harness:         harnessID,
		Source:          "local-telemetry",
		ContextLimit:    ctxLimit,
		PrimaryWindow:   &QuotaWindow{Label: "5h", WindowMinutes: 300},
		SecondaryWindow: &QuotaWindow{Label: "周", WindowMinutes: 10080},
		UpdatedAt:       now.Unix(),
	}
	return q
}
