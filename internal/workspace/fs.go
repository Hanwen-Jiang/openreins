package workspace

import (
	"bytes"
	"context"
	"crypto/sha256"
	"encoding/base64"
	"encoding/hex"
	"errors"
	"fmt"
	"io/fs"
	"mime"
	"os"
	"path/filepath"
	"sort"
	"strings"
	"time"
	"unicode/utf8"

	"github.com/Hanwen-Jiang/openreins/internal/protocol"
)

const (
	MaxTextReadBytes   = 2 * 1024 * 1024  // 2 MiB
	MaxImageReadBytes  = 8 * 1024 * 1024  // 8 MiB
	MaxWriteBytes      = 10 * 1024 * 1024 // 10 MiB
	MaxSearchEntries   = 40000
	DefaultSearchLimit = 60
)

// FileEntry represents a directory listing item.
type FileEntry struct {
	Name      string `json:"name"`
	Path      string `json:"path"`
	IsDir     bool   `json:"is_dir"`
	Size      int64  `json:"size"`
	MTime     int64  `json:"mtime"`
	Ext       string `json:"ext,omitempty"`
	Sensitive bool   `json:"sensitive,omitempty"`
}

// SearchHit represents a filename/path search match.
type SearchHit struct {
	Name  string `json:"name"`
	Path  string `json:"path"`
	IsDir bool   `json:"is_dir"`
	Size  int64  `json:"size"`
}

// ReadResult represents a classified file payload safe for remote preview/edit.
type ReadResult struct {
	Path      string `json:"path"`
	Name      string `json:"name"`
	Kind      string `json:"kind"` // "code" | "markdown" | "json" | "csv" | "image" | "pdf" | "binary" | "too_large"
	Language  string `json:"language,omitempty"`
	MimeType  string `json:"mime_type"`
	Size      int64  `json:"size"`
	MTime     int64  `json:"mtime"`
	SHA256    string `json:"sha256"`
	Encoding  string `json:"encoding"` // "utf8" | "base64" | "none"
	Content   string `json:"content,omitempty"`
	LineCount int    `json:"line_count,omitempty"`
	Writable  bool   `json:"writable"`
}

// WriteResult confirms a persisted file write.
type WriteResult struct {
	Path   string `json:"path"`
	Size   int64  `json:"size"`
	SHA256 string `json:"sha256"`
	MTime  int64  `json:"mtime"`
}

// List reads a directory inside root (directories first, sorted lexicographically).
func List(root protocol.WorkspaceRoot, relPath string) ([]FileEntry, error) {
	abs, err := CheckAccess(root, relPath, false, false)
	if err != nil {
		return nil, err
	}
	entries, err := os.ReadDir(abs)
	if err != nil {
		return nil, err
	}
	baseClean := cleanRelPath(relPath)
	if baseClean == "." {
		baseClean = ""
	}
	out := make([]FileEntry, 0, len(entries))
	for _, de := range entries {
		name := de.Name()
		childRel := name
		if baseClean != "" {
			childRel = baseClean + "/" + name
		}
		info, ierr := de.Info()
		var size int64
		var mtime int64
		if ierr == nil {
			size = info.Size()
			mtime = info.ModTime().Unix()
		}
		isDir := de.IsDir()
		if de.Type()&os.ModeSymlink != 0 {
			if st, serr := os.Stat(filepath.Join(abs, name)); serr == nil {
				isDir = st.IsDir()
				size = st.Size()
				mtime = st.ModTime().Unix()
			}
		}
		ext := ""
		if !isDir {
			ext = strings.ToLower(filepath.Ext(name))
		}
		out = append(out, FileEntry{
			Name:      name,
			Path:      childRel,
			IsDir:     isDir,
			Size:      size,
			MTime:     mtime,
			Ext:       ext,
			Sensitive: !root.AllowSensitive && IsSensitivePath(childRel),
		})
	}
	sort.Slice(out, func(i, j int) bool {
		if out[i].IsDir != out[j].IsDir {
			return out[i].IsDir
		}
		return strings.ToLower(out[i].Name) < strings.ToLower(out[j].Name)
	})
	return out, nil
}

// Search performs a fast bounded filename/path search inside root.
func Search(ctx context.Context, root protocol.WorkspaceRoot, query string, limit int) ([]SearchHit, error) {
	if limit <= 0 || limit > 200 {
		limit = DefaultSearchLimit
	}
	rootAbs, err := CheckAccess(root, ".", false, false)
	if err != nil {
		return nil, err
	}
	q := strings.ToLower(strings.TrimSpace(query))
	sctx, cancel := context.WithTimeout(ctx, 2500*time.Millisecond)
	defer cancel()

	hits := make([]SearchHit, 0, limit)
	visited := 0
	skipDirs := map[string]bool{
		".git":         true,
		"node_modules": true,
		".venv":        true,
		"__pycache__":  true,
		".cache":       true,
		".wrangler":    true,
	}

	_ = filepath.WalkDir(rootAbs, func(path string, d fs.DirEntry, werr error) error {
		if werr != nil {
			return nil
		}
		if sctx.Err() != nil || visited >= MaxSearchEntries || len(hits) >= limit {
			return filepath.SkipAll
		}
		if path == rootAbs {
			return nil
		}
		name := d.Name()
		if d.IsDir() && skipDirs[name] {
			return filepath.SkipDir
		}
		visited++
		rel, rerr := filepath.Rel(rootAbs, path)
		if rerr != nil {
			return nil
		}
		relSlash := filepath.ToSlash(rel)
		if !root.AllowSensitive && IsSensitivePath(relSlash) {
			if d.IsDir() {
				return filepath.SkipDir
			}
			return nil
		}
		if q == "" || strings.Contains(strings.ToLower(relSlash), q) {
			var size int64
			if info, ierr := d.Info(); ierr == nil {
				size = info.Size()
			}
			hits = append(hits, SearchHit{
				Name:  name,
				Path:  relSlash,
				IsDir: d.IsDir(),
				Size:  size,
			})
		}
		return nil
	})
	return hits, nil
}

// Read inspects and returns a file safely according to its format and size bounds.
func Read(root protocol.WorkspaceRoot, relPath string) (ReadResult, error) {
	abs, err := CheckAccess(root, relPath, false, true)
	if err != nil {
		return ReadResult{}, err
	}
	st, err := os.Stat(abs)
	if err != nil {
		return ReadResult{}, err
	}
	if st.IsDir() {
		return ReadResult{}, fmt.Errorf("%s is a directory", relPath)
	}

	ext := strings.ToLower(filepath.Ext(abs))
	name := filepath.Base(abs)
	clean := cleanRelPath(relPath)
	mimeType := detectMime(ext)
	writableBase := root.Mode == protocol.RootModeRW

	if isImageExt(ext) {
		if st.Size() > MaxImageReadBytes {
			sum, _ := partialSHA256(abs, 65536)
			return ReadResult{
				Path: clean, Name: name, Kind: "too_large", MimeType: mimeType,
				Size: st.Size(), MTime: st.ModTime().Unix(), SHA256: sum, Encoding: "none",
			}, nil
		}
		data, rerr := os.ReadFile(abs)
		if rerr != nil {
			return ReadResult{}, rerr
		}
		return ReadResult{
			Path: clean, Name: name, Kind: "image", MimeType: mimeType,
			Size: st.Size(), MTime: st.ModTime().Unix(), SHA256: sha256Hex(data),
			Encoding: "base64", Content: base64.StdEncoding.EncodeToString(data),
		}, nil
	}

	if ext == ".pdf" {
		sum, _ := partialSHA256(abs, 65536)
		return ReadResult{
			Path: clean, Name: name, Kind: "pdf", MimeType: "application/pdf",
			Size: st.Size(), MTime: st.ModTime().Unix(), SHA256: sum, Encoding: "none",
		}, nil
	}

	if st.Size() > MaxTextReadBytes {
		sum, _ := partialSHA256(abs, 65536)
		return ReadResult{
			Path: clean, Name: name, Kind: "too_large", MimeType: mimeType,
			Size: st.Size(), MTime: st.ModTime().Unix(), SHA256: sum, Encoding: "none",
		}, nil
	}

	data, err := os.ReadFile(abs)
	if err != nil {
		return ReadResult{}, err
	}
	sum := sha256Hex(data)
	if !looksLikeText(data) {
		return ReadResult{
			Path: clean, Name: name, Kind: "binary", MimeType: mimeType,
			Size: st.Size(), MTime: st.ModTime().Unix(), SHA256: sum, Encoding: "none",
		}, nil
	}

	kind, lang := classifyTextFormat(name, ext)
	lines := bytes.Count(data, []byte{'\n'}) + 1
	if len(data) == 0 {
		lines = 0
	}
	return ReadResult{
		Path: clean, Name: name, Kind: kind, Language: lang, MimeType: mimeType,
		Size: st.Size(), MTime: st.ModTime().Unix(), SHA256: sum,
		Encoding: "utf8", Content: string(data), LineCount: lines, Writable: writableBase,
	}, nil
}

// Write writes UTF-8 text or base64 binary upload inside a rw workspace root.
func Write(root protocol.WorkspaceRoot, relPath string, content string, encoding string, expectedSHA256 string) (WriteResult, error) {
	abs, err := CheckAccess(root, relPath, true, true)
	if err != nil {
		return WriteResult{}, err
	}
	var payload []byte
	switch strings.ToLower(strings.TrimSpace(encoding)) {
	case "", "utf8", "utf-8", "text":
		payload = []byte(content)
	case "base64":
		decoded, derr := base64.StdEncoding.DecodeString(content)
		if derr != nil {
			return WriteResult{}, fmt.Errorf("invalid base64 payload: %w", derr)
		}
		payload = decoded
	default:
		return WriteResult{}, fmt.Errorf("unsupported encoding %q", encoding)
	}
	if len(payload) > MaxWriteBytes {
		return WriteResult{}, fmt.Errorf("payload exceeds %d bytes", MaxWriteBytes)
	}

	if expectedSHA256 != "" {
		existing, rerr := os.ReadFile(abs)
		if rerr == nil {
			if cur := sha256Hex(existing); cur != expectedSHA256 {
				return WriteResult{}, fmt.Errorf("%w: expected %s got %s", ErrConflict, expectedSHA256, cur)
			}
		} else if !errors.Is(rerr, os.ErrNotExist) {
			return WriteResult{}, rerr
		}
	}

	if err := os.MkdirAll(filepath.Dir(abs), 0o755); err != nil {
		return WriteResult{}, err
	}
	if err := os.WriteFile(abs, payload, 0o644); err != nil {
		return WriteResult{}, err
	}
	st, err := os.Stat(abs)
	if err != nil {
		return WriteResult{}, err
	}
	return WriteResult{
		Path:   cleanRelPath(relPath),
		Size:   st.Size(),
		SHA256: sha256Hex(payload),
		MTime:  st.ModTime().Unix(),
	}, nil
}

// Download reads raw bytes up to MaxWriteBytes as base64 for browser download.
func Download(root protocol.WorkspaceRoot, relPath string) (map[string]any, error) {
	abs, err := CheckAccess(root, relPath, false, true)
	if err != nil {
		return nil, err
	}
	st, err := os.Stat(abs)
	if err != nil {
		return nil, err
	}
	if st.IsDir() {
		return nil, fmt.Errorf("%s is a directory", relPath)
	}
	if st.Size() > MaxWriteBytes {
		return nil, fmt.Errorf("file exceeds download limit (%d bytes)", MaxWriteBytes)
	}
	data, err := os.ReadFile(abs)
	if err != nil {
		return nil, err
	}
	ext := strings.ToLower(filepath.Ext(abs))
	return map[string]any{
		"filename":  filepath.Base(abs),
		"mime_type": detectMime(ext),
		"size":      st.Size(),
		"data_b64":  base64.StdEncoding.EncodeToString(data),
	}, nil
}

// Mkdir creates a directory inside a rw root.
func Mkdir(root protocol.WorkspaceRoot, relPath string) error {
	abs, err := CheckAccess(root, relPath, true, true)
	if err != nil {
		return err
	}
	return os.MkdirAll(abs, 0o755)
}

// Delete removes a file or directory inside a rw root (never deletes the root itself).
func Delete(root protocol.WorkspaceRoot, relPath string) error {
	clean := cleanRelPath(relPath)
	if clean == "" || clean == "." {
		return fmt.Errorf("%w: refusing to delete workspace root itself", ErrPathEscape)
	}
	abs, err := CheckAccess(root, clean, true, true)
	if err != nil {
		return err
	}
	return os.RemoveAll(abs)
}

// Rename moves a file or directory within the same rw root.
func Rename(root protocol.WorkspaceRoot, oldRel, newRel string) error {
	oldClean := cleanRelPath(oldRel)
	newClean := cleanRelPath(newRel)
	if oldClean == "" || oldClean == "." || newClean == "" || newClean == "." {
		return fmt.Errorf("%w: invalid rename path", ErrPathEscape)
	}
	absOld, err := CheckAccess(root, oldClean, true, true)
	if err != nil {
		return err
	}
	absNew, err := CheckAccess(root, newClean, true, true)
	if err != nil {
		return err
	}
	if err := os.MkdirAll(filepath.Dir(absNew), 0o755); err != nil {
		return err
	}
	return os.Rename(absOld, absNew)
}

func sha256Hex(b []byte) string {
	sum := sha256.Sum256(b)
	return hex.EncodeToString(sum[:])
}

func partialSHA256(path string, max int64) (string, error) {
	f, err := os.Open(path)
	if err != nil {
		return "", err
	}
	defer f.Close()
	buf := make([]byte, max)
	n, _ := f.Read(buf)
	return sha256Hex(buf[:n]), nil
}

func looksLikeText(data []byte) bool {
	if len(data) == 0 {
		return true
	}
	sample := data
	if len(sample) > 8192 {
		sample = sample[:8192]
	}
	if bytes.IndexByte(sample, 0) >= 0 {
		return false
	}
	return utf8.Valid(sample) || utf8.Valid(sample[:len(sample)-1])
}

func isImageExt(ext string) bool {
	switch ext {
	case ".png", ".jpg", ".jpeg", ".gif", ".webp", ".svg", ".ico", ".bmp":
		return true
	}
	return false
}

func detectMime(ext string) string {
	if ext != "" {
		if m := mime.TypeByExtension(ext); m != "" {
			return m
		}
	}
	switch ext {
	case ".ts", ".tsx", ".jsx", ".go", ".py", ".rs", ".md", ".yaml", ".yml", ".toml", ".json", ".csv", ".tsv":
		return "text/plain; charset=utf-8"
	}
	return "application/octet-stream"
}

func classifyTextFormat(name, ext string) (kind string, lang string) {
	switch ext {
	case ".md", ".markdown", ".mdx":
		return "markdown", "markdown"
	case ".json", ".jsonc", ".jsonl":
		return "json", "json"
	case ".csv", ".tsv":
		return "csv", strings.TrimPrefix(ext, ".")
	case ".go":
		return "code", "go"
	case ".ts", ".tsx":
		return "code", "typescript"
	case ".js", ".jsx", ".mjs", ".cjs":
		return "code", "javascript"
	case ".py":
		return "code", "python"
	case ".rs":
		return "code", "rust"
	case ".sh", ".bash", ".zsh":
		return "code", "bash"
	case ".ps1":
		return "code", "powershell"
	case ".yaml", ".yml":
		return "code", "yaml"
	case ".toml":
		return "code", "toml"
	case ".sql":
		return "code", "sql"
	case ".css", ".scss":
		return "code", "css"
	case ".html", ".htm":
		return "code", "html"
	}
	low := strings.ToLower(name)
	if low == "dockerfile" || low == "makefile" {
		return "code", low
	}
	return "code", "text"
}
