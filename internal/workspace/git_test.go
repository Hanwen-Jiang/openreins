package workspace

import (
	"context"
	"errors"
	"os"
	"os/exec"
	"path/filepath"
	"strings"
	"testing"

	"github.com/Hanwen-Jiang/openreins/internal/protocol"
)

func TestGitLifecycleAndReadOnlyGuard(t *testing.T) {
	if _, err := exec.LookPath("git"); err != nil {
		t.Skip("git not installed")
	}
	dir := t.TempDir()
	ctx := context.Background()

	run := func(args ...string) {
		t.Helper()
		c := exec.Command("git", args...)
		c.Dir = dir
		c.Stdin = strings.NewReader("")
		if out, err := c.CombinedOutput(); err != nil {
			t.Fatalf("git %v: %v\n%s", args, err, string(out))
		}
	}
	run("init", "-b", "main")
	run("config", "user.name", "OpenReins Test")
	run("config", "user.email", "test@openreins.dev")

	if err := os.WriteFile(filepath.Join(dir, "README.md"), []byte("# Hello\n"), 0o644); err != nil {
		t.Fatal(err)
	}
	run("add", "README.md")
	run("commit", "-m", "initial commit")

	if err := os.WriteFile(filepath.Join(dir, "README.md"), []byte("# Hello\nLine 2\n"), 0o644); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(filepath.Join(dir, "newfile.txt"), []byte("untracked\n"), 0o644); err != nil {
		t.Fatal(err)
	}

	roRoot := protocol.WorkspaceRoot{ID: "ro", Name: "repo", Path: dir, Mode: protocol.RootModeRO}
	if _, err := GitCommit(ctx, roRoot, ".", "should fail"); err == nil {
		t.Fatal("expected error committing on ro root")
	}
	if err := GitStage(ctx, roRoot, ".", []string{"README.md"}); !errors.Is(err, ErrReadOnlyRoot) {
		t.Fatalf("expected ErrReadOnlyRoot on stage, got %v", err)
	}

	rwRoot := protocol.WorkspaceRoot{ID: "rw", Name: "repo", Path: dir, Mode: protocol.RootModeRW}
	st, err := GitRepoStatus(ctx, rwRoot, ".")
	if err != nil {
		t.Fatalf("GitRepoStatus: %v", err)
	}
	if !st.IsRepo || st.Branch != "main" || len(st.Unstaged) != 1 || len(st.Untracked) != 1 {
		t.Fatalf("unexpected status: %+v", st)
	}

	diff, err := GitDiff(ctx, rwRoot, ".", "newfile.txt", false)
	if err != nil || !strings.Contains(diff, "+untracked") {
		t.Fatalf("expected synthesized untracked diff, got %q err=%v", diff, err)
	}

	if err := GitStage(ctx, rwRoot, ".", []string{"README.md", "newfile.txt"}); err != nil {
		t.Fatalf("GitStage: %v", err)
	}
	sha, err := GitCommit(ctx, rwRoot, ".", "feat: update readme and add newfile")
	if err != nil || sha == "" {
		t.Fatalf("GitCommit: sha=%q err=%v", sha, err)
	}
	logs, err := GitLog(ctx, rwRoot, ".", 5)
	if err != nil || len(logs) != 2 {
		t.Fatalf("GitLog: %+v err=%v", logs, err)
	}
}
