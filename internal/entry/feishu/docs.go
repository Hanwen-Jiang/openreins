package feishu

import (
	"bytes"
	"context"
	"encoding/csv"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"mime/multipart"
	"net/http"
	"net/url"
	"path/filepath"
	"regexp"
	"strings"
	"time"
)

// FeishuDocSpec describes a structured document extracted from agent output or workspace artifacts.
type FeishuDocSpec struct {
	Title      string
	Markdown   string
	SourcePath string
}

// FeishuSheetTab represents one worksheet tab with a 2D matrix of cell values.
type FeishuSheetTab struct {
	Name string     `json:"name"`
	Rows [][]string `json:"rows"`
}

// FeishuSheetSpec describes a spreadsheet to publish to Feishu Cloud Sheets.
type FeishuSheetSpec struct {
	Title      string
	Tabs       []FeishuSheetTab
	SourcePath string
}

// PublishedArtifact describes a created Feishu Docx, Sheet, or fallback IM file attachment.
type PublishedArtifact struct {
	Kind         string // "docx" | "sheet" | "file"
	Title        string
	Token        string
	URL          string
	FallbackFile bool
	ScopeHint    string
}

var (
	feishuDocTagRe   = regexp.MustCompile(`(?is)<OPENREINS_FEISHU_DOC(?:\s+title=["']([^"']*)["'])?\s*>([\s\S]*?)</OPENREINS_FEISHU_DOC>`)
	feishuSheetTagRe = regexp.MustCompile(`(?is)<OPENREINS_FEISHU_SHEET(?:\s+title=["']([^"']*)["'])?\s*>([\s\S]*?)</OPENREINS_FEISHU_SHEET>`)
	mdHeadingRe      = regexp.MustCompile(`^(#{1,4})\s+(.+)$`)
	mdOrderedRe      = regexp.MustCompile(`^\d+[.)]\s+(.+)$`)
	mdInlineTokenRe  = regexp.MustCompile("(\\*\\*[^*]+\\*\\*|`[^`]+`|\\[[^\\]]+\\]\\(https?://[^\\)\\s]+\\))")
)

// IsDocOrTablePrompt detects whether an incoming prompt explicitly requests a written document or table/spreadsheet.
func IsDocOrTablePrompt(prompt string) (wantsDoc bool, wantsSheet bool) {
	s := strings.TrimSpace(prompt)
	if s == "" {
		return false, false
	}
	low := strings.ToLower(s)
	sheetKeywords := []string{
		"表格", "电子表格", "飞书表", "在线表", "excel", "xlsx", "csv",
		"spreadsheet", "排期表", "对比表", "统计表", "汇总表",
	}
	for _, kw := range sheetKeywords {
		if strings.Contains(low, kw) {
			wantsSheet = true
			break
		}
	}
	if !wantsSheet && (strings.Contains(low, "sheet") || strings.Contains(low, "列表") || strings.Contains(low, "清单")) {
		for _, kw := range []string{"表格", "电子表", "飞书表", "在线表", "总表", "制表", "建表", "csv", "excel", "xlsx", "sheet"} {
			if strings.Contains(low, kw) {
				wantsSheet = true
				break
			}
		}
	}

	docKeywords := []string{
		"写一份文档", "写个文档", "写文档", "生成文档", "导出文档", "写成文档",
		"飞书文档", "云文档", "作战文档", "方案文档", "分析报告", "总结报告",
		"发到这里", "发到群里", "发一份文档", "一份文档", "write a doc",
		"write a report", "feishu doc", "generate doc", "create a doc",
	}
	for _, kw := range docKeywords {
		if strings.Contains(low, kw) {
			wantsDoc = true
			break
		}
	}
	if !wantsDoc && strings.Contains(low, "文档") && (strings.Contains(low, "写") || strings.Contains(low, "生成") || strings.Contains(low, "发") || strings.Contains(low, "整理")) {
		wantsDoc = true
	}
	if !wantsDoc && strings.Contains(low, "报告") && (strings.Contains(low, "写") || strings.Contains(low, "生成") || strings.Contains(low, "发")) {
		wantsDoc = true
	}
	return wantsDoc, wantsSheet
}

// ParseFeishuArtifacts extracts <OPENREINS_FEISHU_DOC> and <OPENREINS_FEISHU_SHEET> tags and returns cleaned display text.
func ParseFeishuArtifacts(text string) (cleanText string, docs []FeishuDocSpec, sheets []FeishuSheetSpec) {
	cleanText = text

	cleanText = feishuDocTagRe.ReplaceAllStringFunc(cleanText, func(match string) string {
		sub := feishuDocTagRe.FindStringSubmatch(match)
		if len(sub) < 3 {
			return ""
		}
		title := strings.TrimSpace(sub[1])
		body := strings.TrimSpace(sub[2])
		if body == "" {
			return ""
		}
		if title == "" {
			title = inferMarkdownTitle(body, "OpenReins Document")
		}
		docs = append(docs, FeishuDocSpec{Title: title, Markdown: body})
		return ""
	})

	cleanText = feishuSheetTagRe.ReplaceAllStringFunc(cleanText, func(match string) string {
		sub := feishuSheetTagRe.FindStringSubmatch(match)
		if len(sub) < 3 {
			return ""
		}
		title := strings.TrimSpace(sub[1])
		body := strings.TrimSpace(sub[2])
		if body == "" {
			return ""
		}
		tabs := parseSheetBody(body)
		if len(tabs) == 0 {
			return ""
		}
		if title == "" {
			title = "OpenReins Sheet"
		}
		sheets = append(sheets, FeishuSheetSpec{Title: title, Tabs: tabs})
		return ""
	})

	for strings.Contains(cleanText, "\n\n\n") {
		cleanText = strings.ReplaceAll(cleanText, "\n\n\n", "\n\n")
	}
	cleanText = strings.TrimSpace(cleanText)
	return cleanText, docs, sheets
}

func inferMarkdownTitle(md, fallback string) string {
	for _, ln := range strings.Split(md, "\n") {
		t := strings.TrimSpace(ln)
		if strings.HasPrefix(t, "#") {
			t = strings.TrimSpace(strings.TrimLeft(t, "#"))
			if t != "" {
				return truncateRunes(t, 80)
			}
		}
	}
	return fallback
}

func parseSheetBody(raw string) []FeishuSheetTab {
	trimmed := strings.TrimSpace(raw)
	// Strip optional ```json / ```csv fences
	if strings.HasPrefix(trimmed, "```") {
		if nl := strings.IndexByte(trimmed, '\n'); nl >= 0 {
			trimmed = strings.TrimSpace(trimmed[nl+1:])
			trimmed = strings.TrimSuffix(trimmed, "```")
			trimmed = strings.TrimSpace(trimmed)
		}
	}

	if strings.HasPrefix(trimmed, "[") || strings.HasPrefix(trimmed, "{") {
		// Variant A: [{"name"/"sheet": "...", "rows": [[...]]}]
		var tabsRaw []struct {
			Name  string  `json:"name"`
			Sheet string  `json:"sheet"`
			Rows  [][]any `json:"rows"`
		}
		if json.Unmarshal([]byte(trimmed), &tabsRaw) == nil && len(tabsRaw) > 0 {
			var out []FeishuSheetTab
			for i, tr := range tabsRaw {
				rows := coerceAnyMatrix(tr.Rows)
				if len(rows) == 0 {
					continue
				}
				name := strings.TrimSpace(tr.Name)
				if name == "" {
					name = strings.TrimSpace(tr.Sheet)
				}
				if name == "" {
					name = fmt.Sprintf("Sheet%d", i+1)
				}
				out = append(out, FeishuSheetTab{Name: name, Rows: rows})
			}
			if len(out) > 0 {
				return out
			}
		}

		// Variant B: [[...], [...]]
		var mat [][]any
		if json.Unmarshal([]byte(trimmed), &mat) == nil && len(mat) > 0 {
			rows := coerceAnyMatrix(mat)
			if len(rows) > 0 {
				return []FeishuSheetTab{{Name: "Sheet1", Rows: rows}}
			}
		}

		// Variant C: {"sheets": [...]} or {"rows": [[...]]}
		var obj struct {
			Sheets []struct {
				Name  string  `json:"name"`
				Sheet string  `json:"sheet"`
				Rows  [][]any `json:"rows"`
			} `json:"sheets"`
			Rows [][]any `json:"rows"`
		}
		if json.Unmarshal([]byte(trimmed), &obj) == nil {
			var out []FeishuSheetTab
			for i, sh := range obj.Sheets {
				rows := coerceAnyMatrix(sh.Rows)
				if len(rows) == 0 {
					continue
				}
				name := strings.TrimSpace(sh.Name)
				if name == "" {
					name = strings.TrimSpace(sh.Sheet)
				}
				if name == "" {
					name = fmt.Sprintf("Sheet%d", i+1)
				}
				out = append(out, FeishuSheetTab{Name: name, Rows: rows})
			}
			if len(out) > 0 {
				return out
			}
			if rows := coerceAnyMatrix(obj.Rows); len(rows) > 0 {
				return []FeishuSheetTab{{Name: "Sheet1", Rows: rows}}
			}
		}
	}

	// Variant D: Markdown pipe table(s)
	if mdTables := ExtractMarkdownTables(trimmed); len(mdTables) > 0 {
		var out []FeishuSheetTab
		for i, rows := range mdTables {
			out = append(out, FeishuSheetTab{Name: fmt.Sprintf("Table%d", i+1), Rows: rows})
		}
		return out
	}

	// Variant E: CSV
	if rows := ParseDelimitedTable(trimmed, ','); len(rows) > 0 {
		return []FeishuSheetTab{{Name: "Sheet1", Rows: rows}}
	}
	return nil
}

func coerceAnyMatrix(in [][]any) [][]string {
	out := make([][]string, 0, len(in))
	for _, r := range in {
		if len(r) == 0 {
			continue
		}
		row := make([]string, len(r))
		for i, v := range r {
			if v == nil {
				row[i] = ""
			} else {
				row[i] = strings.TrimSpace(fmt.Sprint(v))
			}
		}
		out = append(out, row)
	}
	return out
}

// ParseDelimitedTable parses CSV or TSV content into a 2D slice of cells.
func ParseDelimitedTable(raw string, comma rune) [][]string {
	raw = strings.TrimSpace(strings.TrimPrefix(raw, "\ufeff"))
	if raw == "" {
		return nil
	}
	r := csv.NewReader(strings.NewReader(raw))
	r.Comma = comma
	r.LazyQuotes = true
	r.FieldsPerRecord = -1
	rows, err := r.ReadAll()
	if err != nil && len(rows) == 0 {
		return nil
	}
	var out [][]string
	for _, row := range rows {
		nonEmpty := false
		for i, c := range row {
			row[i] = strings.TrimSpace(c)
			if row[i] != "" {
				nonEmpty = true
			}
		}
		if nonEmpty {
			out = append(out, row)
		}
	}
	return out
}

// ExtractMarkdownTables extracts all GitHub-flavored pipe tables from Markdown text.
func ExtractMarkdownTables(md string) [][][]string {
	lines := strings.Split(strings.ReplaceAll(md, "\r\n", "\n"), "\n")
	var tables [][][]string

	splitPipeRow := func(ln string) []string {
		s := strings.TrimSpace(ln)
		s = strings.TrimPrefix(s, "|")
		s = strings.TrimSuffix(s, "|")
		parts := strings.Split(s, "|")
		for i := range parts {
			parts[i] = strings.TrimSpace(parts[i])
		}
		return parts
	}
	isSepLine := func(ln string) bool {
		s := strings.TrimSpace(ln)
		if !strings.Contains(s, "-") || !strings.Contains(s, "|") {
			return false
		}
		cells := splitPipeRow(s)
		if len(cells) == 0 {
			return false
		}
		for _, c := range cells {
			clean := strings.Trim(c, ":- ")
			if clean != "" {
				return false
			}
		}
		return true
	}

	inFence := false
	for i := 0; i < len(lines); i++ {
		trimmed := strings.TrimSpace(lines[i])
		if strings.HasPrefix(trimmed, "```") {
			inFence = !inFence
			continue
		}
		if inFence {
			continue
		}
		if i+1 < len(lines) && strings.Contains(lines[i], "|") && isSepLine(lines[i+1]) {
			var tbl [][]string
			hdr := splitPipeRow(lines[i])
			tbl = append(tbl, hdr)
			i += 2
			for i < len(lines) {
				rowTrim := strings.TrimSpace(lines[i])
				if rowTrim == "" || !strings.Contains(rowTrim, "|") || strings.HasPrefix(rowTrim, "```") {
					i--
					break
				}
				tbl = append(tbl, splitPipeRow(rowTrim))
				i++
			}
			if len(tbl) >= 2 {
				tables = append(tables, tbl)
			}
		}
	}
	return tables
}

// SheetColName converts a 0-based column index into an Excel/Sheets column letter (0->"A", 25->"Z", 26->"AA").
func SheetColName(colIdx int) string {
	if colIdx < 0 {
		colIdx = 0
	}
	var b []byte
	for {
		rem := colIdx % 26
		b = append([]byte{byte('A' + rem)}, b...)
		colIdx = colIdx/26 - 1
		if colIdx < 0 {
			break
		}
	}
	return string(b)
}

// MarkdownToDocxBlocks converts Markdown text into Feishu Docx v1 block payloads.
func MarkdownToDocxBlocks(md string) []map[string]any {
	norm := FormatForFeishu(md)
	if norm == "" {
		return nil
	}
	lines := strings.Split(norm, "\n")
	var blocks []map[string]any

	inCode := false
	var codeLines []string
	flushCode := func() {
		if len(codeLines) == 0 {
			return
		}
		txt := strings.Join(codeLines, "\n")
		for _, part := range splitRunesChunks(txt, 1800) {
			blocks = append(blocks, map[string]any{
				"block_type": 14,
				"code": map[string]any{
					"style":    map[string]any{"language": 1, "wrap": true},
					"elements": []map[string]any{{"text_run": map[string]any{"content": part}}},
				},
			})
		}
		codeLines = nil
	}

	makeTextBlock := func(blockType int, fieldName string, line string) map[string]any {
		return map[string]any{
			"block_type": blockType,
			fieldName: map[string]any{
				"elements": parseInlineDocxElements(line),
			},
		}
	}

	isTableSep := func(ln string) bool {
		s := strings.TrimSpace(ln)
		if !strings.Contains(s, "-") || !strings.Contains(s, "|") {
			return false
		}
		s = strings.Trim(s, "| ")
		for _, ch := range s {
			if ch != '-' && ch != ':' && ch != '|' && ch != ' ' {
				return false
			}
		}
		return true
	}

	for i := 0; i < len(lines); i++ {
		rawLn := lines[i]
		trimmed := strings.TrimSpace(rawLn)

		if strings.HasPrefix(trimmed, "```") {
			if inCode {
				flushCode()
				inCode = false
			} else {
				inCode = true
				codeLines = nil
			}
			continue
		}
		if inCode {
			codeLines = append(codeLines, rawLn)
			continue
		}

		if trimmed == "" {
			continue
		}
		if trimmed == "---" || trimmed == "***" || trimmed == "___" {
			blocks = append(blocks, map[string]any{
				"block_type": 22,
				"divider":    map[string]any{},
			})
			continue
		}

		// Markdown pipe table -> readable heading + formatted bullet rows inside Docx
		if i+1 < len(lines) && strings.Contains(rawLn, "|") && isTableSep(lines[i+1]) {
			splitRow := func(ln string) []string {
				s := strings.TrimSuffix(strings.TrimPrefix(strings.TrimSpace(ln), "|"), "|")
				cols := strings.Split(s, "|")
				for idx := range cols {
					cols[idx] = strings.TrimSpace(cols[idx])
				}
				return cols
			}
			headers := splitRow(rawLn)
			blocks = append(blocks, makeTextBlock(2, "text", "**"+strings.Join(headers, "  |  ")+"**"))
			i += 2
			for i < len(lines) {
				rowStr := strings.TrimSpace(lines[i])
				if rowStr == "" || !strings.Contains(rowStr, "|") || strings.HasPrefix(rowStr, "```") {
					i--
					break
				}
				cols := splitRow(rowStr)
				var pairs []string
				for cIdx, val := range cols {
					if val == "" {
						continue
					}
					if cIdx < len(headers) && headers[cIdx] != "" {
						pairs = append(pairs, fmt.Sprintf("**%s**: %s", headers[cIdx], val))
					} else {
						pairs = append(pairs, val)
					}
				}
				if len(pairs) > 0 {
					blocks = append(blocks, makeTextBlock(12, "bullet", strings.Join(pairs, " · ")))
				}
				i++
			}
			continue
		}

		if m := mdHeadingRe.FindStringSubmatch(trimmed); len(m) == 3 {
			lvl := len(m[1]) // 1..4 -> block_type 3..6
			field := fmt.Sprintf("heading%d", lvl)
			blocks = append(blocks, makeTextBlock(2+lvl, field, m[2]))
			continue
		}
		if strings.HasPrefix(trimmed, "- ") || strings.HasPrefix(trimmed, "* ") || strings.HasPrefix(trimmed, "• ") {
			item := strings.TrimSpace(strings.TrimPrefix(strings.TrimPrefix(strings.TrimPrefix(trimmed, "- "), "* "), "• "))
			blocks = append(blocks, makeTextBlock(12, "bullet", item))
			continue
		}
		if m := mdOrderedRe.FindStringSubmatch(trimmed); len(m) == 2 {
			blocks = append(blocks, makeTextBlock(13, "ordered", m[1]))
			continue
		}
		if strings.HasPrefix(trimmed, "> ") {
			quote := strings.TrimSpace(strings.TrimPrefix(trimmed, "> "))
			blocks = append(blocks, makeTextBlock(2, "text", "**▍** "+quote))
			continue
		}

		for _, chunk := range splitRunesChunks(trimmed, 1800) {
			blocks = append(blocks, makeTextBlock(2, "text", chunk))
		}
	}
	if inCode {
		flushCode()
	}
	return blocks
}

func parseInlineDocxElements(line string) []map[string]any {
	line = FormatForFeishu(line)
	if line == "" {
		return []map[string]any{{"text_run": map[string]any{"content": " "}}}
	}
	var elems []map[string]any
	appendRun := func(content string, style map[string]any) {
		if content == "" {
			return
		}
		for _, part := range splitRunesChunks(content, 1800) {
			run := map[string]any{"content": part}
			if len(style) > 0 {
				run["text_element_style"] = style
			}
			elems = append(elems, map[string]any{"text_run": run})
		}
	}

	locs := mdInlineTokenRe.FindAllStringIndex(line, -1)
	if len(locs) == 0 {
		appendRun(line, nil)
		return elems
	}
	pos := 0
	for _, loc := range locs {
		if loc[0] > pos {
			appendRun(line[pos:loc[0]], nil)
		}
		tok := line[loc[0]:loc[1]]
		switch {
		case strings.HasPrefix(tok, "**") && strings.HasSuffix(tok, "**") && len(tok) > 4:
			appendRun(tok[2:len(tok)-2], map[string]any{"bold": true})
		case strings.HasPrefix(tok, "`") && strings.HasSuffix(tok, "`") && len(tok) > 2:
			appendRun(tok[1:len(tok)-1], map[string]any{"inline_code": true})
		case strings.HasPrefix(tok, "[") && strings.Contains(tok, "](") && strings.HasSuffix(tok, ")"):
			mid := strings.Index(tok, "](")
			lbl := strings.TrimSpace(tok[1:mid])
			href := strings.TrimSpace(tok[mid+2 : len(tok)-1])
			if lbl == "" {
				lbl = href
			}
			appendRun(lbl, map[string]any{
				"link": map[string]any{"url": url.QueryEscape(href)},
			})
		default:
			appendRun(tok, nil)
		}
		pos = loc[1]
	}
	if pos < len(line) {
		appendRun(line[pos:], nil)
	}
	if len(elems) == 0 {
		appendRun(line, nil)
	}
	return elems
}

func splitRunesChunks(s string, maxRunes int) []string {
	rs := []rune(s)
	if len(rs) <= maxRunes {
		return []string{s}
	}
	var out []string
	for i := 0; i < len(rs); i += maxRunes {
		end := min(len(rs), i+maxRunes)
		out = append(out, string(rs[i:end]))
	}
	return out
}

func truncateRunes(s string, maxRunes int) string {
	rs := []rune(strings.TrimSpace(s))
	if maxRunes <= 0 || len(rs) <= maxRunes {
		return strings.TrimSpace(s)
	}
	return string(rs[:maxRunes-1]) + "…"
}

type FeishuAPIError struct {
	Code    int
	Message string
}

func (e *FeishuAPIError) Error() string {
	return fmt.Sprintf("feishu api (%d): %s", e.Code, e.Message)
}

// IsScopeError reports whether an error indicates missing Feishu app OAuth/tenant scopes.
func IsScopeError(err error) bool {
	if err == nil {
		return false
	}
	var apiErr *FeishuAPIError
	if errors.As(err, &apiErr) {
		switch apiErr.Code {
		case 99991672, 99991668, 99991669, 99991401, 1061004, 1770032:
			return true
		}
	}
	low := strings.ToLower(err.Error())
	return strings.Contains(low, "permission") || strings.Contains(low, "scope") || strings.Contains(low, "forbidden") || strings.Contains(low, "99991672")
}

func (c *Client) doFeishuJSON(ctx context.Context, method, endpoint string, body any) ([]byte, error) {
	tok, err := c.TenantToken(ctx)
	if err != nil {
		return nil, err
	}
	var reader io.Reader
	if body != nil {
		b, err := json.Marshal(body)
		if err != nil {
			return nil, err
		}
		reader = bytes.NewReader(b)
	}
	req, err := http.NewRequestWithContext(ctx, method, endpoint, reader)
	if err != nil {
		return nil, err
	}
	req.Header.Set("Authorization", "Bearer "+tok)
	req.Header.Set("Content-Type", "application/json; charset=utf-8")

	cli := c.http
	if cli == nil {
		cli = &http.Client{Timeout: 20 * time.Second}
	}
	resp, err := cli.Do(req)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()
	raw, _ := io.ReadAll(io.LimitReader(resp.Body, 4<<20))
	var res struct {
		Code int    `json:"code"`
		Msg  string `json:"msg"`
	}
	if json.Unmarshal(raw, &res) == nil && res.Code != 0 {
		return raw, &FeishuAPIError{Code: res.Code, Message: res.Msg}
	}
	if resp.StatusCode >= 300 {
		return raw, fmt.Errorf("feishu http %d: %s", resp.StatusCode, strings.TrimSpace(string(raw)))
	}
	return raw, nil
}

// CreateCloudDoc creates a native Feishu Cloud Document (docx), writes Markdown blocks, grants access, and returns its URL.
func (c *Client) CreateCloudDoc(ctx context.Context, title, markdownBody, userOpenID, chatID string) (PublishedArtifact, error) {
	title = truncateRunes(title, 100)
	if title == "" {
		title = "OpenReins Document"
	}
	raw, err := c.doFeishuJSON(ctx, http.MethodPost,
		"https://open.feishu.cn/open-apis/docx/v1/documents",
		map[string]any{"title": title},
	)
	if err != nil {
		return PublishedArtifact{}, err
	}
	var created struct {
		Data struct {
			Document struct {
				DocumentID string `json:"document_id"`
			} `json:"document"`
		} `json:"data"`
	}
	if err := json.Unmarshal(raw, &created); err != nil || created.Data.Document.DocumentID == "" {
		return PublishedArtifact{}, fmt.Errorf("feishu docx create returned empty document_id")
	}
	docID := created.Data.Document.DocumentID

	blocks := MarkdownToDocxBlocks(markdownBody)
	const batchSize = 40
	for i := 0; i < len(blocks); i += batchSize {
		end := min(len(blocks), i+batchSize)
		endpoint := fmt.Sprintf(
			"https://open.feishu.cn/open-apis/docx/v1/documents/%s/blocks/%s/children?document_revision_id=-1",
			url.PathEscape(docID), url.PathEscape(docID),
		)
		if _, berr := c.doFeishuJSON(ctx, http.MethodPost, endpoint, map[string]any{
			"index":    -1,
			"children": blocks[i:end],
		}); berr != nil {
			// Continue with remaining blocks on non-fatal block formatting rejection
			if IsScopeError(berr) {
				return PublishedArtifact{}, berr
			}
		}
	}

	c.grantDriveAccess(ctx, docID, "docx", userOpenID, chatID)
	docURL := c.resolveDriveURL(ctx, docID, "docx", "https://feishu.cn/docx/"+docID)
	return PublishedArtifact{
		Kind:  "docx",
		Title: title,
		Token: docID,
		URL:   docURL,
	}, nil
}

// CreateCloudSheet creates a native Feishu Cloud Spreadsheet, populates sheets & values, grants access, and returns its URL.
func (c *Client) CreateCloudSheet(ctx context.Context, title string, tabs []FeishuSheetTab, userOpenID, chatID string) (PublishedArtifact, error) {
	title = truncateRunes(title, 100)
	if title == "" {
		title = "OpenReins Table"
	}
	if len(tabs) == 0 {
		return PublishedArtifact{}, fmt.Errorf("no spreadsheet rows to publish")
	}
	raw, err := c.doFeishuJSON(ctx, http.MethodPost,
		"https://open.feishu.cn/open-apis/sheets/v3/spreadsheets",
		map[string]any{"title": title},
	)
	if err != nil {
		return PublishedArtifact{}, err
	}
	var created struct {
		Data struct {
			Spreadsheet struct {
				SpreadsheetToken string `json:"spreadsheet_token"`
				URL              string `json:"url"`
			} `json:"spreadsheet"`
		} `json:"data"`
	}
	if err := json.Unmarshal(raw, &created); err != nil || created.Data.Spreadsheet.SpreadsheetToken == "" {
		return PublishedArtifact{}, fmt.Errorf("feishu sheets create returned empty token")
	}
	token := created.Data.Spreadsheet.SpreadsheetToken
	sheetURL := strings.TrimSpace(created.Data.Spreadsheet.URL)

	// Query initial sheet ID
	qRaw, qerr := c.doFeishuJSON(ctx, http.MethodGet,
		fmt.Sprintf("https://open.feishu.cn/open-apis/sheets/v3/spreadsheets/%s/sheets/query", url.PathEscape(token)),
		nil,
	)
	var sheetIDs []string
	if qerr == nil {
		var qDoc struct {
			Data struct {
				Sheets []struct {
					SheetID string `json:"sheet_id"`
				} `json:"sheets"`
			} `json:"data"`
		}
		if json.Unmarshal(qRaw, &qDoc) == nil {
			for _, s := range qDoc.Data.Sheets {
				if s.SheetID != "" {
					sheetIDs = append(sheetIDs, s.SheetID)
				}
			}
		}
	}

	// Create additional tabs if needed & rename first tab
	if len(sheetIDs) > 0 {
		var requests []map[string]any
		if name0 := truncateRunes(tabs[0].Name, 40); name0 != "" {
			requests = append(requests, map[string]any{
				"updateSheet": map[string]any{
					"properties": map[string]any{"sheetId": sheetIDs[0], "title": name0},
				},
			})
		}
		for i := 1; i < len(tabs); i++ {
			tName := truncateRunes(tabs[i].Name, 40)
			if tName == "" {
				tName = fmt.Sprintf("Sheet%d", i+1)
			}
			requests = append(requests, map[string]any{
				"addSheet": map[string]any{
					"properties": map[string]any{"title": tName, "index": i},
				},
			})
		}
		if len(requests) > 0 {
			bRaw, berr := c.doFeishuJSON(ctx, http.MethodPost,
				fmt.Sprintf("https://open.feishu.cn/open-apis/sheets/v2/spreadsheets/%s/sheets_batch_update", url.PathEscape(token)),
				map[string]any{"requests": requests},
			)
			if berr == nil {
				var bDoc struct {
					Data struct {
						Replies []struct {
							AddSheet *struct {
								Properties struct {
									SheetID string `json:"sheetId"`
								} `json:"properties"`
							} `json:"addSheet"`
						} `json:"replies"`
					} `json:"data"`
				}
				if json.Unmarshal(bRaw, &bDoc) == nil {
					for _, rep := range bDoc.Data.Replies {
						if rep.AddSheet != nil && rep.AddSheet.Properties.SheetID != "" {
							sheetIDs = append(sheetIDs, rep.AddSheet.Properties.SheetID)
						}
					}
				}
			}
		}
	}

	for ti, tab := range tabs {
		if ti >= len(sheetIDs) || len(tab.Rows) == 0 {
			break
		}
		sid := sheetIDs[ti]
		maxCols := 1
		for _, r := range tab.Rows {
			if len(r) > maxCols {
				maxCols = len(r)
			}
		}
		if len(tab.Rows) > 180 {
			_, _ = c.doFeishuJSON(ctx, http.MethodPost,
				fmt.Sprintf("https://open.feishu.cn/open-apis/sheets/v2/spreadsheets/%s/dimension_range", url.PathEscape(token)),
				map[string]any{
					"dimension": map[string]any{
						"sheetId":        sid,
						"majorDimension": "ROWS",
						"length":         len(tab.Rows) - 180 + 20,
					},
				},
			)
		}
		if maxCols > 18 {
			_, _ = c.doFeishuJSON(ctx, http.MethodPost,
				fmt.Sprintf("https://open.feishu.cn/open-apis/sheets/v2/spreadsheets/%s/dimension_range", url.PathEscape(token)),
				map[string]any{
					"dimension": map[string]any{
						"sheetId":        sid,
						"majorDimension": "COLUMNS",
						"length":         maxCols - 18 + 4,
					},
				},
			)
		}

		endCol := SheetColName(maxCols - 1)
		const rowBatch = 350
		for start := 0; start < len(tab.Rows); start += rowBatch {
			end := min(len(tab.Rows), start+rowBatch)
			cellRange := fmt.Sprintf("%s!A%d:%s%d", sid, start+1, endCol, end)
			_, _ = c.doFeishuJSON(ctx, http.MethodPut,
				fmt.Sprintf("https://open.feishu.cn/open-apis/sheets/v2/spreadsheets/%s/values", url.PathEscape(token)),
				map[string]any{
					"valueRange": map[string]any{
						"range":  cellRange,
						"values": tab.Rows[start:end],
					},
				},
			)
		}
	}

	c.grantDriveAccess(ctx, token, "sheet", userOpenID, chatID)
	if sheetURL == "" {
		sheetURL = c.resolveDriveURL(ctx, token, "sheet", "https://feishu.cn/sheets/"+token)
	}
	return PublishedArtifact{
		Kind:  "sheet",
		Title: title,
		Token: token,
		URL:   sheetURL,
	}, nil
}

func (c *Client) grantDriveAccess(ctx context.Context, token, docType, userOpenID, chatID string) {
	if uid := strings.TrimSpace(userOpenID); uid != "" {
		ep := fmt.Sprintf("https://open.feishu.cn/open-apis/drive/v1/permissions/%s/members?type=%s&need_notification=false", url.PathEscape(token), url.QueryEscape(docType))
		if _, err := c.doFeishuJSON(ctx, http.MethodPost, ep, map[string]any{
			"member_type": "openid",
			"member_id":   uid,
			"perm":        "full_access",
		}); err != nil {
			_, _ = c.doFeishuJSON(ctx, http.MethodPost, ep, map[string]any{
				"member_type": "openid",
				"member_id":   uid,
				"perm":        "edit",
			})
		}
	}
	if cid := strings.TrimSpace(chatID); strings.HasPrefix(cid, "oc_") {
		ep := fmt.Sprintf("https://open.feishu.cn/open-apis/drive/v1/permissions/%s/members?type=%s&need_notification=false", url.PathEscape(token), url.QueryEscape(docType))
		_, _ = c.doFeishuJSON(ctx, http.MethodPost, ep, map[string]any{
			"member_type": "openchat",
			"member_id":   cid,
			"perm":        "edit",
		})
	}
	pubEP := fmt.Sprintf("https://open.feishu.cn/open-apis/drive/v1/permissions/%s/public?type=%s", url.PathEscape(token), url.QueryEscape(docType))
	if _, err := c.doFeishuJSON(ctx, http.MethodPatch, pubEP, map[string]any{
		"external_access_entity": "open",
		"security_entity":        "anyone_can_view",
		"link_share_entity":      "tenant_editable",
	}); err != nil {
		_, _ = c.doFeishuJSON(ctx, http.MethodPatch, pubEP, map[string]any{
			"link_share_entity": "tenant_readable",
		})
	}
}

func (c *Client) resolveDriveURL(ctx context.Context, token, docType, fallback string) string {
	raw, err := c.doFeishuJSON(ctx, http.MethodPost,
		"https://open.feishu.cn/open-apis/drive/v1/metas/batch_query",
		map[string]any{
			"request_docs": []map[string]any{{"doc_token": token, "doc_type": docType}},
			"with_url":     true,
		},
	)
	if err != nil {
		return fallback
	}
	var out struct {
		Data struct {
			Metas []struct {
				URL string `json:"url"`
			} `json:"metas"`
		} `json:"data"`
	}
	if json.Unmarshal(raw, &out) == nil && len(out.Data.Metas) > 0 && strings.TrimSpace(out.Data.Metas[0].URL) != "" {
		return strings.TrimSpace(out.Data.Metas[0].URL)
	}
	return fallback
}

// UploadAndSendFile uploads a file to Feishu IM and sends it directly into chatID as a downloadable file message.
func (c *Client) UploadAndSendFile(ctx context.Context, chatID, fileName string, data []byte) (string, error) {
	chatID = strings.TrimSpace(chatID)
	fileName = filepath.Base(strings.TrimSpace(fileName))
	if chatID == "" || fileName == "" || len(data) == 0 {
		return "", fmt.Errorf("chatID, fileName, and non-empty data are required")
	}
	tok, err := c.TenantToken(ctx)
	if err != nil {
		return "", err
	}

	ext := strings.ToLower(filepath.Ext(fileName))
	fileType := "stream"
	switch ext {
	case ".xls", ".xlsx", ".csv":
		fileType = "xls"
	case ".doc", ".docx":
		fileType = "doc"
	case ".pdf":
		fileType = "pdf"
	}

	var buf bytes.Buffer
	mw := multipart.NewWriter(&buf)
	_ = mw.WriteField("file_type", fileType)
	_ = mw.WriteField("file_name", fileName)
	fw, err := mw.CreateFormFile("file", fileName)
	if err != nil {
		return "", err
	}
	if _, err := fw.Write(data); err != nil {
		return "", err
	}
	_ = mw.Close()

	req, err := http.NewRequestWithContext(ctx, http.MethodPost, "https://open.feishu.cn/open-apis/im/v1/files", &buf)
	if err != nil {
		return "", err
	}
	req.Header.Set("Authorization", "Bearer "+tok)
	req.Header.Set("Content-Type", mw.FormDataContentType())

	cli := &http.Client{Timeout: 45 * time.Second}
	resp, err := cli.Do(req)
	if err != nil {
		return "", err
	}
	defer resp.Body.Close()
	raw, _ := io.ReadAll(io.LimitReader(resp.Body, 2<<20))
	var upRes struct {
		Code int    `json:"code"`
		Msg  string `json:"msg"`
		Data struct {
			FileKey string `json:"file_key"`
		} `json:"data"`
	}
	if err := json.Unmarshal(raw, &upRes); err != nil {
		return "", fmt.Errorf("feishu file upload decode err: %w", err)
	}
	if upRes.Code != 0 || upRes.Data.FileKey == "" {
		return "", &FeishuAPIError{Code: upRes.Code, Message: upRes.Msg}
	}

	contentJSON, _ := json.Marshal(map[string]string{"file_key": upRes.Data.FileKey})
	sendRaw, serr := c.doFeishuJSON(ctx, http.MethodPost,
		"https://open.feishu.cn/open-apis/im/v1/messages?receive_id_type=chat_id",
		map[string]any{
			"receive_id": chatID,
			"msg_type":   "file",
			"content":    string(contentJSON),
		},
	)
	if serr != nil {
		return "", serr
	}
	var sendRes struct {
		Data struct {
			MessageID string `json:"message_id"`
		} `json:"data"`
	}
	_ = json.Unmarshal(sendRaw, &sendRes)
	return sendRes.Data.MessageID, nil
}
