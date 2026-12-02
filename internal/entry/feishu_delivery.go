package entry

import (
	"bytes"
	"context"
	"encoding/csv"
	"fmt"
	"log"
	"net/url"
	"os"
	"path/filepath"
	"regexp"
	"sort"
	"strings"
	"time"

	"github.com/Hanwen-Jiang/openreins/internal/entry/feishu"
	"github.com/Hanwen-Jiang/openreins/internal/harness"
)

const feishuDeliveryPromptHint = `

<OPENREINS_FEISHU_DELIVERY>
This task was sent from Feishu and appears to ask for a document or table/spreadsheet.
In addition to creating any workspace files needed, OpenReins will automatically create a native Feishu Cloud Document (Docx) / Feishu Cloud Spreadsheet (Sheet) and send it directly to the user's Feishu group chat if you either:
1. Include <OPENREINS_FEISHU_DOC title="Document Title">...full Markdown...</OPENREINS_FEISHU_DOC> and/or <OPENREINS_FEISHU_SHEET title="Table Title">[{"name":"Sheet1","rows":[["Col1","Col2"],["v1","v2"]]}]</OPENREINS_FEISHU_SHEET> in your final response; OR
2. Write clean .md / .csv files and summarize or link them in your final message.
Always produce complete, clear final text in your response (never end silently with no text).
</OPENREINS_FEISHU_DELIVERY>`

var (
	fileURLInTextRe  = regexp.MustCompile(`file://([^\s\)"'>]+)`)
	absPathInTextRe  = regexp.MustCompile(`(/(?:mnt/[a-zA-Z]|home)/[^\s"'` + "`" + `<>\)\]]+\.(?:md|csv|tsv|xlsx|docx|pdf))`)
	jsonPathFieldRe  = regexp.MustCompile(`"(?:path|file|TargetFile|AbsolutePath|file_path)"\s*:\s*"([^"]+)"`)
)

func buildFeishuDeliveryPromptHint(prompt string) string {
	wantsDoc, wantsSheet := feishu.IsDocOrTablePrompt(prompt)
	if !wantsDoc && !wantsSheet {
		return ""
	}
	return feishuDeliveryPromptHint
}

type discoveredRunFiles struct {
	mdFiles     []string
	csvFiles    []string
	binaryFiles []string
}

func (c *HostEntryController) homeDir() string {
	if sc := c.harnessMgr.Scopes(); sc != nil && sc.WSLHome != "" {
		return sc.WSLHome
	}
	h, _ := os.UserHomeDir()
	return h
}

func (c *HostEntryController) normalizeCandidateFile(rawPath string) string {
	p := strings.TrimSpace(rawPath)
	if p == "" {
		return ""
	}
	if strings.HasPrefix(p, "file://") {
		p = strings.TrimPrefix(p, "file://")
		if dec, err := url.PathUnescape(p); err == nil {
			p = dec
		}
		if len(p) >= 3 && p[0] == '/' && ((p[1] >= 'a' && p[1] <= 'z') || (p[1] >= 'A' && p[1] <= 'Z')) && p[2] == ':' {
			p = p[1:]
		}
	}
	if sc := c.harnessMgr.Scopes(); sc != nil {
		p = sc.WinPathToHostFS(p)
	}
	if !filepath.IsAbs(p) {
		return ""
	}
	return filepath.Clean(p)
}

func (c *HostEntryController) isAllowedArtifactPath(absPath string) bool {
	clean := filepath.Clean(absPath)
	st, err := os.Stat(clean)
	if err != nil || st.IsDir() || st.Size() == 0 || st.Size() > 12<<20 {
		return false
	}
	low := strings.ToLower(clean)
	home := c.homeDir()
	if home != "" {
		brainBase := filepath.Clean(filepath.Join(home, ".gemini", "antigravity", "brain")) + string(filepath.Separator)
		if strings.HasPrefix(clean, brainBase) {
			rel := strings.TrimPrefix(clean, brainBase)
			for _, seg := range strings.Split(filepath.ToSlash(rel), "/") {
				if strings.HasPrefix(seg, ".") {
					return false
				}
			}
			return true
		}
	}
	for _, r := range c.harnessMgr.HostInfo().Roots {
		rp := strings.TrimRight(filepath.Clean(r.Path), string(filepath.Separator))
		if low == strings.ToLower(rp) || strings.HasPrefix(low, strings.ToLower(rp)+string(filepath.Separator)) {
			return true
		}
	}
	return false
}

func (c *HostEntryController) collectRunCandidateFiles(harnessName, sessionID, rawText string, events []harness.TranscriptEvent, sinceUnix int64) discoveredRunFiles {
	var allPaths []string
	seen := make(map[string]bool)
	addPath := func(p string) {
		norm := c.normalizeCandidateFile(p)
		if norm == "" || seen[norm] {
			return
		}
		if c.isAllowedArtifactPath(norm) {
			seen[norm] = true
			allPaths = append(allPaths, norm)
		}
	}

	for _, m := range fileURLInTextRe.FindAllStringSubmatch(rawText, -1) {
		if len(m) >= 2 {
			addPath("file://" + m[1])
		}
	}
	for _, m := range absPathInTextRe.FindAllStringSubmatch(rawText, -1) {
		if len(m) >= 2 {
			addPath(m[1])
		}
	}
	for _, ev := range events {
		if ev.Kind == "tool_call" && ev.ToolArgs != "" {
			for _, m := range jsonPathFieldRe.FindAllStringSubmatch(ev.ToolArgs, -1) {
				if len(m) >= 2 {
					addPath(m[1])
				}
			}
		}
	}

	// Scan Antigravity session brain folder for generated non-dot .md / .csv / .xlsx / .docx / .pdf artifacts
	if harnessName == "antigravity" && sessionID != "" {
		if home := c.homeDir(); home != "" {
			brainRoot := filepath.Join(home, ".gemini", "antigravity", "brain")
			if dir := resolveAGBrainDirForID(brainRoot, sessionID); dir != "" {
				type cand struct {
					path  string
					mtime int64
				}
				var found []cand
				entries, _ := os.ReadDir(dir)
				for _, de := range entries {
					if de.IsDir() || strings.HasPrefix(de.Name(), ".") {
						continue
					}
					ext := strings.ToLower(filepath.Ext(de.Name()))
					switch ext {
					case ".md", ".csv", ".tsv", ".xlsx", ".docx", ".pdf":
						fp := filepath.Join(dir, de.Name())
						if st, err := de.Info(); err == nil {
							if sinceUnix == 0 || st.ModTime().Unix() >= sinceUnix-15 {
								found = append(found, cand{path: fp, mtime: st.ModTime().Unix()})
							}
						}
					}
				}
				sort.Slice(found, func(i, j int) bool { return found[i].mtime > found[j].mtime })
				for _, f := range found {
					addPath(f.path)
				}
			}
		}
	}

	var res discoveredRunFiles
	for _, p := range allPaths {
		switch strings.ToLower(filepath.Ext(p)) {
		case ".md":
			res.mdFiles = append(res.mdFiles, p)
		case ".csv", ".tsv":
			res.csvFiles = append(res.csvFiles, p)
		case ".xlsx", ".docx", ".pdf":
			res.binaryFiles = append(res.binaryFiles, p)
		}
	}
	return res
}

func resolveAGBrainDirForID(brainRoot, sessionID string) string {
	sid := strings.TrimSpace(filepath.Base(sessionID))
	if sid == "" {
		return ""
	}
	exact := filepath.Join(brainRoot, sid)
	if st, err := os.Stat(exact); err == nil && st.IsDir() {
		return exact
	}
	entries, err := os.ReadDir(brainRoot)
	if err != nil {
		return ""
	}
	lowPrefix := strings.ToLower(sid)
	for _, de := range entries {
		if de.IsDir() && strings.HasPrefix(strings.ToLower(de.Name()), lowPrefix) {
			return filepath.Join(brainRoot, de.Name())
		}
	}
	return ""
}

func (c *HostEntryController) resolveDeliveryChatIDs(ctx context.Context, client *feishu.Client, originChatID, rootID, subPath string) []string {
	var out []string
	seen := make(map[string]bool)
	add := func(cid string) {
		cid = strings.TrimSpace(cid)
		if cid != "" && !seen[cid] {
			seen[cid] = true
			out = append(out, cid)
		}
	}
	add(originChatID)

	prefs := c.sessions.GetPrefs(originChatID)
	projKey := prefs.ProjectKey
	if projKey == "" && rootID != "" && subPath != "" {
		projKey = rootID + ":" + filepath.ToSlash(strings.Trim(subPath, `/\`))
	}
	if projKey == "" && rootID != "" {
		// Match against active discovered project if subPath was empty
		abs := c.absPathForProject(rootID, subPath)
		for _, p := range c.discoverProjects(ctx) {
			if strings.EqualFold(p.AbsPath, abs) && p.BoundChatID != "" {
				projKey = p.Key
				break
			}
		}
	}
	if projKey != "" {
		if boundCID, ok := c.sessions.LookupProjectChat(projKey); ok && boundCID != "" && boundCID != originChatID {
			if client.ChatExists(ctx, boundCID) {
				add(boundCID)
			}
		}
	}
	return out
}

func inferTitleFromFileOrPrompt(path, content, fallback string) string {
	for _, ln := range strings.Split(content, "\n") {
		t := strings.TrimSpace(ln)
		if strings.HasPrefix(t, "#") {
			t = strings.TrimSpace(strings.TrimLeft(t, "#"))
			if t != "" {
				return t
			}
		}
	}
	if path != "" {
		base := strings.TrimSuffix(filepath.Base(path), filepath.Ext(path))
		if base != "" {
			return base
		}
	}
	if fallback != "" {
		return fallback
	}
	return "OpenReins Document"
}

func rowsToCSVBytes(rows [][]string) []byte {
	var buf bytes.Buffer
	buf.WriteString("\ufeff")
	w := csv.NewWriter(&buf)
	for _, r := range rows {
		_ = w.Write(r)
	}
	w.Flush()
	return buf.Bytes()
}

func (c *HostEntryController) publishFeishuRunArtifacts(
	ctx context.Context,
	client *feishu.Client,
	binding feishu.SessionBinding,
	chatID, replyMID, promptText, rawText, cleanText string,
	taggedDocs []feishu.FeishuDocSpec,
	taggedSheets []feishu.FeishuSheetSpec,
	run *harness.ActiveRun,
	forceExport bool,
) ([]feishu.ChoiceButton, string) {
	wantsDoc, wantsSheet := feishu.IsDocOrTablePrompt(promptText)
	if forceExport {
		wantsDoc = true
	}

	var docs []feishu.FeishuDocSpec
	var sheets []feishu.FeishuSheetSpec
	docs = append(docs, taggedDocs...)
	sheets = append(sheets, taggedSheets...)

	var events []harness.TranscriptEvent
	var startedAt int64
	var subPath string
	if run != nil {
		events = run.Events
		startedAt = run.StartedAt
		subPath = run.SubPath
	}
	candFiles := c.collectRunCandidateFiles(binding.Harness, binding.SessionID, rawText, events, startedAt)
	if forceExport && len(candFiles.mdFiles) == 0 && startedAt > 0 {
		// On manual export, also search older artifacts in the session
		candFiles = c.collectRunCandidateFiles(binding.Harness, binding.SessionID, rawText, events, 0)
	}

	if wantsDoc || wantsSheet || forceExport || len(docs) == 0 {
		for _, mdPath := range candFiles.mdFiles {
			if len(docs) >= 3 {
				break
			}
			// Only auto-publish disk .md files when user asked for a doc/table, manual export, or it's an Antigravity artifact referenced in output
			inBrain := strings.Contains(filepath.ToSlash(mdPath), "/.gemini/antigravity/brain/")
			referenced := strings.Contains(rawText, filepath.Base(mdPath))
			if !wantsDoc && !wantsSheet && !forceExport && !inBrain && !referenced {
				continue
			}
			rawBytes, err := os.ReadFile(mdPath)
			if err != nil || len(bytes.TrimSpace(rawBytes)) == 0 {
				continue
			}
			mdStr := string(rawBytes)
			title := inferTitleFromFileOrPrompt(mdPath, mdStr, "OpenReins Document")
			docs = append(docs, feishu.FeishuDocSpec{Title: title, Markdown: mdStr, SourcePath: mdPath})
			if wantsSheet && len(sheets) == 0 {
				if tbls := feishu.ExtractMarkdownTables(mdStr); len(tbls) > 0 {
					var tabs []feishu.FeishuSheetTab
					for ti, rows := range tbls {
						if len(rows) >= 2 && ti < 6 {
							tabs = append(tabs, feishu.FeishuSheetTab{Name: fmt.Sprintf("Table%d", ti+1), Rows: rows})
						}
					}
					if len(tabs) > 0 {
						sheets = append(sheets, feishu.FeishuSheetSpec{Title: title + "（表格）", Tabs: tabs, SourcePath: mdPath})
					}
				}
			}
		}
	}

	for _, csvPath := range candFiles.csvFiles {
		if len(sheets) >= 3 {
			break
		}
		if !wantsDoc && !wantsSheet && !forceExport && !strings.Contains(rawText, filepath.Base(csvPath)) {
			continue
		}
		rawBytes, err := os.ReadFile(csvPath)
		if err != nil {
			continue
		}
		comma := ','
		if strings.HasSuffix(strings.ToLower(csvPath), ".tsv") {
			comma = '\t'
		}
		rows := feishu.ParseDelimitedTable(string(rawBytes), comma)
		if len(rows) > 0 {
			title := inferTitleFromFileOrPrompt(csvPath, "", "OpenReins Table")
			sheets = append(sheets, feishu.FeishuSheetSpec{
				Title:      title,
				Tabs:       []feishu.FeishuSheetTab{{Name: "Sheet1", Rows: rows}},
				SourcePath: csvPath,
			})
		}
	}

	// Heuristic fallback directly from agent final response
	if len(docs) == 0 && len(sheets) == 0 {
		tbls := feishu.ExtractMarkdownTables(cleanText)
		titleHint := inferTitleFromFileOrPrompt("", cleanText, strings.TrimSpace(promptText))
		if titleHint == "" {
			titleHint = "OpenReins Report"
		}
		if len([]rune(titleHint)) > 48 {
			titleHint = string([]rune(titleHint)[:48])
		}
		if wantsSheet && len(tbls) > 0 {
			var tabs []feishu.FeishuSheetTab
			for ti, rows := range tbls {
				if len(rows) >= 2 && ti < 6 {
					tabs = append(tabs, feishu.FeishuSheetTab{Name: fmt.Sprintf("Table%d", ti+1), Rows: rows})
				}
			}
			if len(tabs) > 0 {
				sheets = append(sheets, feishu.FeishuSheetSpec{Title: titleHint, Tabs: tabs})
			}
			if (wantsDoc || len([]rune(cleanText)) >= 500) && len([]rune(cleanText)) >= 120 {
				docs = append(docs, feishu.FeishuDocSpec{Title: titleHint, Markdown: cleanText})
			}
		} else if (wantsDoc || forceExport) && len([]rune(cleanText)) >= 120 {
			docs = append(docs, feishu.FeishuDocSpec{Title: titleHint, Markdown: cleanText})
			if len(tbls) > 0 && len(tbls[0]) >= 4 {
				sheets = append(sheets, feishu.FeishuSheetSpec{
					Title: titleHint + "（表格）",
					Tabs:  []feishu.FeishuSheetTab{{Name: "Table1", Rows: tbls[0]}},
				})
			}
		}
	}

	if len(docs) == 0 && len(sheets) == 0 && len(candFiles.binaryFiles) == 0 {
		return nil, ""
	}

	targetChats := c.resolveDeliveryChatIDs(ctx, client, chatID, binding.RootID, subPath)
	primaryChat := chatID
	if len(targetChats) > 0 {
		primaryChat = targetChats[0]
	}
	userOpenID := c.sessions.GetLastUserOpenID()

	var published []feishu.PublishedArtifact
	var scopeTips []string

	for _, docSpec := range docs {
		art, err := client.CreateCloudDoc(ctx, docSpec.Title, docSpec.Markdown, userOpenID, primaryChat)
		if err != nil {
			log.Printf("feishu docx create err=%v", err)
			if feishu.IsScopeError(err) {
				scopeTips = append(scopeTips, "docx:document / drive:drive")
			}
			fname := safeArtifactFilename(docSpec.Title, ".md")
			for _, tc := range targetChats {
				if _, uerr := client.UploadAndSendFile(ctx, tc, fname, []byte(docSpec.Markdown)); uerr == nil {
					published = append(published, feishu.PublishedArtifact{
						Kind:         "file",
						Title:        fname,
						FallbackFile: true,
					})
					break
				}
			}
			continue
		}
		published = append(published, art)
	}

	for _, shSpec := range sheets {
		art, err := client.CreateCloudSheet(ctx, shSpec.Title, shSpec.Tabs, userOpenID, primaryChat)
		if err != nil {
			log.Printf("feishu sheet create err=%v", err)
			if feishu.IsScopeError(err) {
				scopeTips = append(scopeTips, "sheets:spreadsheet / drive:drive")
			}
			fname := safeArtifactFilename(shSpec.Title, ".csv")
			csvData := rowsToCSVBytes(shSpec.Tabs[0].Rows)
			for _, tc := range targetChats {
				if _, uerr := client.UploadAndSendFile(ctx, tc, fname, csvData); uerr == nil {
					published = append(published, feishu.PublishedArtifact{
						Kind:         "file",
						Title:        fname,
						FallbackFile: true,
					})
					break
				}
			}
			continue
		}
		published = append(published, art)
	}

	for _, binPath := range candFiles.binaryFiles {
		if !wantsDoc && !wantsSheet && !forceExport && !strings.Contains(rawText, filepath.Base(binPath)) {
			continue
		}
		data, err := os.ReadFile(binPath)
		if err != nil || len(data) == 0 {
			continue
		}
		for _, tc := range targetChats {
			if _, uerr := client.UploadAndSendFile(ctx, tc, filepath.Base(binPath), data); uerr != nil {
				log.Printf("feishu upload file %s chat=%s err=%v", binPath, tc, uerr)
			}
		}
		published = append(published, feishu.PublishedArtifact{Kind: "file", Title: filepath.Base(binPath)})
	}

	if len(published) == 0 {
		return nil, ""
	}

	var linkButtons []feishu.ChoiceButton
	var lines []string
	for _, art := range published {
		switch art.Kind {
		case "docx":
			lines = append(lines, fmt.Sprintf("- **飞书云文档**: [%s](%s)", art.Title, art.URL))
			if len(linkButtons) < 4 {
				linkButtons = append(linkButtons, feishu.ChoiceButton{
					Label: "打开飞书文档 · " + shortArtifactTitle(art.Title, 14),
					Type:  "primary",
					URL:   art.URL,
				})
			}
		case "sheet":
			lines = append(lines, fmt.Sprintf("- **飞书电子表格**: [%s](%s)", art.Title, art.URL))
			if len(linkButtons) < 4 {
				linkButtons = append(linkButtons, feishu.ChoiceButton{
					Label: "打开飞书表格 · " + shortArtifactTitle(art.Title, 14),
					Type:  "primary",
					URL:   art.URL,
				})
			}
		default:
			lines = append(lines, fmt.Sprintf("- **群文件附件**: `%s`", art.Title))
		}
	}
	if len(scopeTips) > 0 {
		lines = append(lines, fmt.Sprintf("\n_提示：若需生成在线飞书云文档而非本地附件，请在飞书开放平台开通 `%s` 权限并发布应用版本。_", strings.Join(dedupStrings(scopeTips), ", ")))
	}

	cardBody := strings.Join(lines, "\n") + "\n\n_已为当前群组与会话用户开通查看/编辑权限。_"
	for _, tc := range targetChats {
		// Send dedicated artifact delivery card into any cross-delivered project group (or if manually triggered / has links)
		if tc != chatID || forceExport || len(linkButtons) > 0 {
			delivCard := feishu.BuildActionCardV2(
				"飞书文档 / 表格已生成",
				fmt.Sprintf("%s · Session #%s", binding.Harness, truncateID(binding.SessionID)),
				cardBody,
				"OpenReins Feishu Docs Publisher",
				"green",
				linkButtons,
			)
			refMID := ""
			if tc == chatID {
				refMID = replyMID
			}
			if _, serr := client.ReplyCard(ctx, refMID, tc, delivCard); serr != nil {
				log.Printf("feishu delivery card err chat=%s: %v", tc, serr)
			}
		}
	}

	return linkButtons, strings.Join(lines, "\n")
}

func safeArtifactFilename(title, ext string) string {
	s := strings.TrimSpace(title)
	s = strings.Map(func(r rune) rune {
		switch r {
		case '/', '\\', ':', '*', '?', '"', '<', '>', '|':
			return '_'
		}
		return r
	}, s)
	if s == "" {
		s = "openreins-artifact"
	}
	if len([]rune(s)) > 64 {
		s = string([]rune(s)[:64])
	}
	return s + ext
}

func shortArtifactTitle(s string, maxRunes int) string {
	rs := []rune(strings.TrimSpace(s))
	if len(rs) <= maxRunes {
		return strings.TrimSpace(s)
	}
	return string(rs[:maxRunes-1]) + "…"
}

func dedupStrings(in []string) []string {
	seen := make(map[string]bool, len(in))
	var out []string
	for _, s := range in {
		if !seen[s] {
			seen[s] = true
			out = append(out, s)
		}
	}
	return out
}

func (c *HostEntryController) exportSessionToFeishuAsync(
	client *feishu.Client,
	chatID, replyToMsgID, harnessName, scopeName, sessionID, rootID, titleOverride string,
) {
	ctx, cancel := context.WithTimeout(context.Background(), 45*time.Second)
	defer cancel()

	if strings.TrimSpace(sessionID) == "" {
		if last, ok := c.sessions.LastSession(chatID); ok {
			harnessName = firstString(harnessName, last.Harness)
			scopeName = firstString(scopeName, last.Scope)
			sessionID = last.SessionID
			rootID = firstString(rootID, last.RootID)
		}
	}
	if sessionID == "" {
		_, _ = client.ReplyCard(ctx, replyToMsgID, chatID, feishu.BuildCardV2(
			"未找到可导出的会话",
			"Export to Feishu Doc",
			"当前群组还没有绑定的历史会话。请先运行一次任务或引用回复某张结果卡片后再发送 `转飞书文档`。",
			"OpenReins Docs",
			"orange",
			nil,
		))
		return
	}

	evs, err := c.harnessMgr.GetTranscript(ctx, harnessName, scopeName, sessionID)
	if err != nil {
		_, _ = client.ReplyCard(ctx, replyToMsgID, chatID, feishu.BuildCardV2(
			"读取会话失败",
			sessionID,
			err.Error(),
			"OpenReins Docs",
			"red",
			nil,
		))
		return
	}

	var lastAssistants []string
	for _, ev := range evs {
		if ev.Kind == "assistant_text" && strings.TrimSpace(ev.Content) != "" {
			lastAssistants = append(lastAssistants, strings.TrimSpace(ev.Content))
		}
	}
	rawText := ""
	if len(lastAssistants) > 0 {
		// Combine up to the last 2 assistant messages for context
		start := max(0, len(lastAssistants)-2)
		rawText = strings.Join(lastAssistants[start:], "\n\n")
	}
	cleanText, taggedDocs, taggedSheets := feishu.ParseFeishuArtifacts(rawText)
	if titleOverride != "" && len(taggedDocs) == 0 {
		cleanText = "# " + strings.TrimSpace(titleOverride) + "\n\n" + cleanText
	}

	prefs := c.sessions.GetPrefs(chatID)
	binding := feishu.SessionBinding{
		Harness:   harnessName,
		Scope:     scopeName,
		SessionID: sessionID,
		RootID:    firstString(rootID, prefs.RootID),
	}
	mockRun := &harness.ActiveRun{
		Harness:   harnessName,
		Scope:     scopeName,
		RootID:    binding.RootID,
		SubPath:   prefs.SubPath,
		SessionID: sessionID,
		Events:    evs,
	}
	btns, summary := c.publishFeishuRunArtifacts(ctx, client, binding, chatID, replyToMsgID, firstString(titleOverride, "转飞书文档 表格"), rawText, cleanText, taggedDocs, taggedSheets, mockRun, true)
	if len(btns) == 0 && summary == "" {
		_, _ = client.ReplyCard(ctx, replyToMsgID, chatID, feishu.BuildCardV2(
			"未检测到可发布文档内容",
			harnessName+" · #"+truncateID(sessionID),
			"该会话最近一轮没有检测到 `.md` / `.csv` 文件或足够的 Markdown 正文内容。",
			"OpenReins Docs",
			"orange",
			nil,
		))
	}
}
