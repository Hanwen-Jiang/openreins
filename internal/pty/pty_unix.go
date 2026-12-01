//go:build !windows

package pty

import (
	"context"
	"io"
	"os"
	"os/exec"
	"strings"

	"github.com/Hanwen-Jiang/openreins/internal/scope"
	creackpty "github.com/creack/pty"
)

type unixPTYHandle struct {
	f *os.File
}

func (u *unixPTYHandle) Write(p []byte) (int, error) {
	return u.f.Write(p)
}

func (u *unixPTYHandle) Resize(cols, rows uint16) error {
	return creackpty.Setsize(u.f, &creackpty.Winsize{Rows: rows, Cols: cols})
}

func (u *unixPTYHandle) Close() error {
	return u.f.Close()
}

func startShell(
	ctx context.Context,
	scopes *scope.Manager,
	scopeName string,
	hostCwd string,
	cols, rows uint16,
) (ptyHandle, io.Reader, func() (int, error), string, error) {
	var cmd *exec.Cmd
	if scopeName == "windows" && scopes.HostOS == "linux" {
		winCwd := scopes.TranslateForScope(hostCwd, "windows")
		if winCwd != "" && !strings.HasPrefix(winCwd, `\\`) {
			cmd = exec.CommandContext(ctx, "powershell.exe", "-NoLogo", "-NoProfile", "-NoExit", "-Command",
				"Set-Location -LiteralPath '"+strings.ReplaceAll(winCwd, "'", "''")+"'")
		} else {
			cmd = exec.CommandContext(ctx, "powershell.exe", "-NoLogo", "-NoProfile")
		}
	} else {
		shell := os.Getenv("SHELL")
		if shell == "" {
			shell = "/bin/bash"
		}
		cmd = exec.CommandContext(ctx, shell, "-l")
		if hostCwd != "" {
			cmd.Dir = hostCwd
		}
	}
	cmd.Env = append(os.Environ(), "TERM=xterm-256color")

	ptmx, err := creackpty.StartWithSize(cmd, &creackpty.Winsize{Rows: rows, Cols: cols})
	if err != nil {
		return nil, nil, nil, "", err
	}

	waitFn := func() (int, error) {
		werr := cmd.Wait()
		code := 0
		if werr != nil {
			if ee, ok := werr.(*exec.ExitError); ok {
				code = ee.ExitCode()
			} else {
				code = 1
			}
		}
		return code, werr
	}

	return &unixPTYHandle{f: ptmx}, ptmx, waitFn, scopeName, nil
}
