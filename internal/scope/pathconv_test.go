package scope

import "testing"

func TestPathConversions(t *testing.T) {
	cases := []struct {
		win string
		wsl string
		ok  bool
	}{
		{`E:\workspace\agent\openreins`, `/mnt/e/workspace/agent/openreins`, true},
		{`C:\Users\Lou\.claude\projects`, `/mnt/c/Users/Lou/.claude/projects`, true},
		{`F:\`, `/mnt/f`, true},
		{`\\wsl.localhost\Ubuntu-22.04\home\hanwen\.codex`, `/home/hanwen/.codex`, true},
	}
	for _, tc := range cases {
		gotWSL, ok := ToWSLPath(tc.win)
		if ok != tc.ok || gotWSL != tc.wsl {
			t.Errorf("ToWSLPath(%q) = (%q, %v), want (%q, %v)", tc.win, gotWSL, ok, tc.wsl, tc.ok)
		}
	}

	win1, ok := ToWindowsPath("/mnt/e/workspace/agent/openreins", "Ubuntu")
	if !ok || win1 != `E:\workspace\agent\openreins` {
		t.Fatalf("ToWindowsPath(/mnt/e/...) = (%q, %v)", win1, ok)
	}
	win2, ok := ToWindowsPath("/home/hanwen/.codex", "Ubuntu-24.04")
	if !ok || win2 != `\\wsl.localhost\Ubuntu-24.04\home\hanwen\.codex` {
		t.Fatalf("ToWindowsPath(/home/...) = (%q, %v)", win2, ok)
	}
}
