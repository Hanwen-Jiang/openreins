package workspace

import (
	"context"
	"errors"
	"os"
	"path/filepath"
	"testing"

	"github.com/Hanwen-Jiang/openreins/internal/protocol"
)

func TestSandboxReadOnlyAndTraversalAndSymlinks(t *testing.T) {
	base := t.TempDir()
	rootRW := filepath.Join(base, "rw_dir")
	rootRO := filepath.Join(base, "ro_dir")
	outside := filepath.Join(base, "outside")
	for _, d := range []string{rootRW, rootRO, outside} {
		if err := os.MkdirAll(d, 0o755); err != nil {
			t.Fatal(err)
		}
	}
	if err := os.WriteFile(filepath.Join(outside, "secret.txt"), []byte("nope"), 0o644); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(filepath.Join(rootRW, ".env"), []byte("TOKEN=123"), 0o644); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(filepath.Join(rootRW, ".env.example"), []byte("TOKEN="), 0o644); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(filepath.Join(rootRO, "data.csv"), []byte("a,b\n1,2\n"), 0o644); err != nil {
		t.Fatal(err)
	}
	// Symlink inside rootRW pointing outside
	if err := os.Symlink(outside, filepath.Join(rootRW, "escape_link")); err != nil {
		t.Skipf("symlink unsupported in test env: %v", err)
	}

	rw := protocol.WorkspaceRoot{ID: "r1", Name: "rw", Path: rootRW, Mode: protocol.RootModeRW}
	ro := protocol.WorkspaceRoot{ID: "r2", Name: "ro", Path: rootRO, Mode: protocol.RootModeRO}

	// 1. Read-only root must reject all writes BEFORE touching disk
	if _, err := Write(ro, "new.txt", "hello", "utf8", ""); !errors.Is(err, ErrReadOnlyRoot) {
		t.Fatalf("expected ErrReadOnlyRoot on Write, got %v", err)
	}
	if err := Mkdir(ro, "sub"); !errors.Is(err, ErrReadOnlyRoot) {
		t.Fatalf("expected ErrReadOnlyRoot on Mkdir, got %v", err)
	}
	if err := Delete(ro, "data.csv"); !errors.Is(err, ErrReadOnlyRoot) {
		t.Fatalf("expected ErrReadOnlyRoot on Delete, got %v", err)
	}
	// Read on ro must succeed
	res, err := Read(ro, "data.csv")
	if err != nil || res.Kind != "csv" || res.Writable {
		t.Fatalf("Read(ro data.csv) = (%+v, %v)", res, err)
	}

	// 2. Traversal & symlink escape checks
	if _, err := CheckAccess(rw, "../outside/secret.txt", false, true); !errors.Is(err, ErrPathEscape) {
		t.Fatalf("expected ErrPathEscape on .. traversal, got %v", err)
	}
	if _, err := CheckAccess(rw, "escape_link/secret.txt", false, true); !errors.Is(err, ErrPathEscape) {
		t.Fatalf("expected ErrPathEscape on symlink traversal, got %v", err)
	}

	// 3. Sensitive file policy (.env blocked, .env.example allowed)
	if _, err := Read(rw, ".env"); !errors.Is(err, ErrSensitiveFile) {
		t.Fatalf("expected ErrSensitiveFile on .env, got %v", err)
	}
	if ex, err := Read(rw, ".env.example"); err != nil || ex.Content != "TOKEN=" {
		t.Fatalf("expected .env.example readable, got (%+v, %v)", ex, err)
	}

	// 4. Write + optimistic SHA-256 conflict detection + Search
	wr, err := Write(rw, "src/hello.go", "package main\n", "utf8", "")
	if err != nil {
		t.Fatalf("Write failed: %v", err)
	}
	if _, err := Write(rw, "src/hello.go", "package main\n// v2\n", "utf8", "deadbeef"); !errors.Is(err, ErrConflict) {
		t.Fatalf("expected ErrConflict on wrong sha256, got %v", err)
	}
	if _, err := Write(rw, "src/hello.go", "package main\n// v2\n", "utf8", wr.SHA256); err != nil {
		t.Fatalf("Write with matching sha256 failed: %v", err)
	}
	hits, err := Search(context.Background(), rw, "hello", 20)
	if err != nil || len(hits) != 1 || hits[0].Path != "src/hello.go" {
		t.Fatalf("Search unexpected: hits=%+v err=%v", hits, err)
	}
}
