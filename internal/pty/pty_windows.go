//go:build windows

package pty

import (
	"context"
	"io"
	"os/exec"

	"github.com/Hanwen-Jiang/openreins/internal/scope"
)

type winPipeHandle struct {
	stdin io.WriteCloser
}

func (w *winPipeHandle) Write(p []byte) (int, error) {
	return w.stdin.Write(p)
}

func (w *winPipeHandle) Resize(cols, rows uint16) error {
	return nil
}

func (w *winPipeHandle) Close() error {
	return w.stdin.Close()
}

func startShell(
	ctx context.Context,
	scopes *scope.Manager,
	scopeName string,
	hostCwd string,
	cols, rows uint16,
) (ptyHandle, io.Reader, func() (int, error), string, error) {
	var cmd *exec.Cmd
	if scopeName == "wsl" {
		wslCwd := scopes.TranslateForScope(hostCwd, "wsl")
		if wslCwd != "" {
			cmd = exec.CommandContext(ctx, "wsl.exe", "--cd", wslCwd, "-e", "/bin/bash", "-li")
		} else {
			cmd = exec.CommandContext(ctx, "wsl.exe", "-e", "/bin/bash", "-li")
		}
	} else {
		cmd = exec.CommandContext(ctx, "powershell.exe", "-NoLogo", "-NoProfile", "-NoExit")
		if hostCwd != "" {
			cmd.Dir = hostCwd
		}
	}
	stdin, err := cmd.StdinPipe()
	if err != nil {
		return nil, nil, nil, "", err
	}
	pr, pw := io.Pipe()
	cmd.Stdout = pw
	cmd.Stderr = pw
	if err := cmd.Start(); err != nil {
		_ = stdin.Close()
		_ = pw.Close()
		return nil, nil, nil, "", err
	}

	waitFn := func() (int, error) {
		werr := cmd.Wait()
		_ = pw.Close()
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

	return &winPipeHandle{stdin: stdin}, pr, waitFn, scopeName, nil
}
