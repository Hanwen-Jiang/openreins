package workspace

import (
	"context"
	"errors"
	"fmt"
	"os"
	"os/exec"
	"path/filepath"
	"strconv"
	"strings"

	"github.com/Hanwen-Jiang/openreins/internal/protocol"
)

// GitFileChange represents a changed or untracked file in a Git repository.
type GitFileChange struct {
	Path   string `json:"path"`
	Status string `json:"status"` // "M", "A", "D", "R", "U", "?"
	Staged bool   `json:"staged"`
	Added  int    `json:"added"`
	Delete int    `json:"deleted"`
}

// GitStatus represents branch, divergence, and working tree status.
type GitStatus struct {
	IsRepo    bool            `json:"is_repo"`
	RepoRoot  string          `json:"repo_root,omitempty"`
	Branch    string          `json:"branch"`
	Head      string          `json:"head"`
	Upstream  string          `json:"upstream,omitempty"`
	Ahead     int             `json:"ahead"`
	Behind    int             `json:"behind"`
	Staged    []GitFileChange `json:"staged"`
	Unstaged  []GitFileChange `json:"unstaged"`
	Untracked []GitFileChange `json:"untracked"`
	Writable  bool            `json:"writable"`
}

// GitCommitInfo represents one commit log entry.
type GitCommitInfo struct {
	Hash    string `json:"hash"`
	Author  string `json:"author"`
	Date    string `json:"date"`
	Subject string `json:"subject"`
}

func runGit(ctx context.Context, dir string, args ...string) (string, error) {
	cmd := exec.CommandContext(ctx, "git", args...)
	cmd.Dir = dir
	cmd.Stdin = strings.NewReader("")
	out, err := cmd.CombinedOutput()
	if err != nil {
		return string(out), fmt.Errorf("git %s: %w: %s", strings.Join(args, " "), err, strings.TrimSpace(string(out)))
	}
	return string(out), nil
}

func resolveRepoDir(root protocol.WorkspaceRoot, subPath string, writeIntent bool) (string, error) {
	abs, err := CheckAccess(root, subPath, writeIntent, false)
	if err != nil {
		return "", err
	}
	st, serr := os.Stat(abs)
	if serr != nil {
		return "", serr
	}
	if !st.IsDir() {
		abs = filepath.Dir(abs)
	}
	return abs, nil
}

// GitRepoStatus inspects Git branch, ahead/behind, staged/unstaged/untracked files, and numstats.
func GitRepoStatus(ctx context.Context, root protocol.WorkspaceRoot, subPath string) (GitStatus, error) {
	dir, err := resolveRepoDir(root, subPath, false)
	if err != nil {
		return GitStatus{}, err
	}
	out, err := runGit(ctx, dir, "status", "--porcelain=v2", "--branch", "-uall")
	if err != nil {
		if strings.Contains(err.Error(), "not a git repository") {
			return GitStatus{IsRepo: false, Writable: root.Mode == protocol.RootModeRW}, nil
		}
		return GitStatus{}, err
	}

	st := GitStatus{
		IsRepo:    true,
		RepoRoot:  cleanRelPath(subPath),
		Staged:    []GitFileChange{},
		Unstaged:  []GitFileChange{},
		Untracked: []GitFileChange{},
		Writable:  root.Mode == protocol.RootModeRW,
	}

	stagedStats := parseNumstat(ctx, dir, true)
	unstagedStats := parseNumstat(ctx, dir, false)

	for _, line := range strings.Split(strings.TrimRight(out, "\r\n"), "\n") {
		if line == "" {
			continue
		}
		switch {
		case strings.HasPrefix(line, "# branch.head "):
			st.Branch = strings.TrimPrefix(line, "# branch.head ")
		case strings.HasPrefix(line, "# branch.oid "):
			st.Head = strings.TrimPrefix(line, "# branch.oid ")
		case strings.HasPrefix(line, "# branch.upstream "):
			st.Upstream = strings.TrimPrefix(line, "# branch.upstream ")
		case strings.HasPrefix(line, "# branch.ab "):
			parts := strings.Fields(strings.TrimPrefix(line, "# branch.ab "))
			if len(parts) >= 2 {
				st.Ahead, _ = strconv.Atoi(strings.TrimPrefix(parts[0], "+"))
				st.Behind, _ = strconv.Atoi(strings.TrimPrefix(parts[1], "-"))
			}
		case strings.HasPrefix(line, "? "):
			p := strings.TrimPrefix(line, "? ")
			st.Untracked = append(st.Untracked, GitFileChange{Path: p, Status: "?"})
		case strings.HasPrefix(line, "1 ") || strings.HasPrefix(line, "2 "):
			fields := strings.Fields(line)
			if len(fields) < 9 {
				continue
			}
			xy := fields[1]
			var p string
			if strings.HasPrefix(line, "2 ") {
				// Rename line has tab separating new\told
				tabIdx := strings.LastIndex(line, "\t")
				if tabIdx > 0 {
					left := line[:tabIdx]
					pFields := strings.Fields(left)
					if len(pFields) > 0 {
						p = pFields[len(pFields)-1]
					}
				}
			}
			if p == "" {
				p = fields[len(fields)-1]
			}
			if len(xy) >= 2 {
				x, y := xy[0], xy[1]
				if x != '.' {
					s := stagedStats[p]
					st.Staged = append(st.Staged, GitFileChange{
						Path: p, Status: string(x), Staged: true, Added: s[0], Delete: s[1],
					})
				}
				if y != '.' {
					s := unstagedStats[p]
					st.Unstaged = append(st.Unstaged, GitFileChange{
						Path: p, Status: string(y), Staged: false, Added: s[0], Delete: s[1],
					})
				}
			}
		}
	}
	return st, nil
}

func parseNumstat(ctx context.Context, dir string, staged bool) map[string][2]int {
	args := []string{"diff", "--numstat"}
	if staged {
		args = append(args, "--cached")
	}
	out, err := runGit(ctx, dir, args...)
	res := make(map[string][2]int)
	if err != nil {
		return res
	}
	for _, line := range strings.Split(out, "\n") {
		parts := strings.Split(line, "\t")
		if len(parts) < 3 {
			continue
		}
		a, _ := strconv.Atoi(parts[0])
		d, _ := strconv.Atoi(parts[1])
		res[parts[2]] = [2]int{a, d}
	}
	return res
}

// GitDiff returns unified diff for a specific file or whole working tree.
func GitDiff(ctx context.Context, root protocol.WorkspaceRoot, subPath, filePath string, staged bool) (string, error) {
	dir, err := resolveRepoDir(root, subPath, false)
	if err != nil {
		return "", err
	}
	args := []string{"diff", "--no-ext-diff"}
	if staged {
		args = append(args, "--cached")
	}
	if filePath != "" {
		if _, cerr := CheckAccess(root, joinSub(subPath, filePath), false, true); cerr != nil {
			return "", cerr
		}
		args = append(args, "--", filePath)
	}
	out, err := runGit(ctx, dir, args...)
	if err != nil {
		return "", err
	}
	if strings.TrimSpace(out) == "" && filePath != "" && !staged {
		// Synthesize unified diff for untracked text file
		absFile, ferr := CheckAccess(root, joinSub(subPath, filePath), false, true)
		if ferr == nil {
			if st, serr := os.Stat(absFile); serr == nil && !st.IsDir() && st.Size() <= 512*1024 {
				if raw, rerr := os.ReadFile(absFile); rerr == nil && looksLikeText(raw) {
					lines := strings.Split(strings.TrimRight(string(raw), "\n"), "\n")
					var sb strings.Builder
					fmt.Fprintf(&sb, "--- /dev/null\n+++ b/%s\n@@ -0,0 +1,%d @@\n", filePath, len(lines))
					for _, ln := range lines {
						sb.WriteByte('+')
						sb.WriteString(ln)
						sb.WriteByte('\n')
					}
					return sb.String(), nil
				}
			}
		}
	}
	if len(out) > 1024*1024 {
		return out[:1024*1024] + "\n... [diff truncated at 1 MiB]\n", nil
	}
	return out, nil
}

// GitLog returns recent commits.
func GitLog(ctx context.Context, root protocol.WorkspaceRoot, subPath string, limit int) ([]GitCommitInfo, error) {
	if limit <= 0 || limit > 100 {
		limit = 20
	}
	dir, err := resolveRepoDir(root, subPath, false)
	if err != nil {
		return nil, err
	}
	out, err := runGit(ctx, dir, "log", fmt.Sprintf("-n%d", limit), "--pretty=format:%H%x1f%an%x1f%aI%x1f%s")
	if err != nil {
		if strings.Contains(err.Error(), "does not have any commits") {
			return []GitCommitInfo{}, nil
		}
		return nil, err
	}
	commits := []GitCommitInfo{}
	for _, ln := range strings.Split(strings.TrimSpace(out), "\n") {
		if ln == "" {
			continue
		}
		parts := strings.SplitN(ln, "\x1f", 4)
		if len(parts) < 4 {
			continue
		}
		commits = append(commits, GitCommitInfo{
			Hash:    parts[0],
			Author:  parts[1],
			Date:    parts[2],
			Subject: parts[3],
		})
	}
	return commits, nil
}

// GitStage stages specified paths inside a rw root.
func GitStage(ctx context.Context, root protocol.WorkspaceRoot, subPath string, paths []string) error {
	dir, err := resolveRepoDir(root, subPath, true)
	if err != nil {
		return err
	}
	if len(paths) == 0 {
		_, err = runGit(ctx, dir, "add", "-A")
		return err
	}
	for _, p := range paths {
		if _, cerr := CheckAccess(root, joinSub(subPath, p), true, false); cerr != nil {
			return cerr
		}
	}
	args := append([]string{"add", "--"}, paths...)
	_, err = runGit(ctx, dir, args...)
	return err
}

// GitUnstage unstages specified paths inside a rw root.
func GitUnstage(ctx context.Context, root protocol.WorkspaceRoot, subPath string, paths []string) error {
	dir, err := resolveRepoDir(root, subPath, true)
	if err != nil {
		return err
	}
	if len(paths) == 0 {
		_, err = runGit(ctx, dir, "reset", "HEAD")
		return err
	}
	args := append([]string{"reset", "HEAD", "--"}, paths...)
	_, err = runGit(ctx, dir, args...)
	return err
}

// GitDiscard discards unstaged/untracked changes for a single path inside a rw root.
func GitDiscard(ctx context.Context, root protocol.WorkspaceRoot, subPath, filePath string, untracked bool) error {
	if filePath == "" {
		return errors.New("file_path is required")
	}
	dir, err := resolveRepoDir(root, subPath, true)
	if err != nil {
		return err
	}
	absTarget, err := CheckAccess(root, joinSub(subPath, filePath), true, false)
	if err != nil {
		return err
	}
	if untracked {
		return os.RemoveAll(absTarget)
	}
	_, err = runGit(ctx, dir, "checkout", "--", filePath)
	return err
}

// GitCommit creates a commit inside a rw root.
func GitCommit(ctx context.Context, root protocol.WorkspaceRoot, subPath, message string) (string, error) {
	msg := strings.TrimSpace(message)
	if msg == "" {
		return "", errors.New("commit message cannot be empty")
	}
	dir, err := resolveRepoDir(root, subPath, true)
	if err != nil {
		return "", err
	}
	if _, err := runGit(ctx, dir, "commit", "-m", msg); err != nil {
		return "", err
	}
	sha, err := runGit(ctx, dir, "rev-parse", "--short", "HEAD")
	if err != nil {
		return "", nil
	}
	return strings.TrimSpace(sha), nil
}

func joinSub(subPath, rel string) string {
	sub := cleanRelPath(subPath)
	r := cleanRelPath(rel)
	if sub == "" || sub == "." {
		return r
	}
	if r == "" || r == "." {
		return sub
	}
	return sub + "/" + r
}
