package pty

import (
	"context"
	"encoding/base64"
	"errors"
	"io"
	"os"
	"sync"

	"github.com/Hanwen-Jiang/openreins/internal/config"
	"github.com/Hanwen-Jiang/openreins/internal/scope"
)

var (
	ErrPTYDisabled = errors.New("web PTY is disabled by host policy")
	ErrSessionNotFound = errors.New("pty session not found")
)

// OutputFunc receives PTY output bytes for a session and client.
type OutputFunc func(sessionID, clientID string, data []byte)

// ExitFunc fires when a PTY process terminates.
type ExitFunc func(sessionID, clientID string, exitCode int, errMsg string)

type ptyHandle interface {
	Write(p []byte) (int, error)
	Resize(cols, rows uint16) error
	Close() error
}

type session struct {
	id       string
	clientID string
	scope    string
	handle   ptyHandle
	cancel   context.CancelFunc
}

// Manager tracks active remote Web PTY sessions with policy gating and client cleanup.
type Manager struct {
	mu       sync.Mutex
	sessions map[string]*session
	scopes   *scope.Manager
	onOutput OutputFunc
	onExit   ExitFunc
}

// NewManager creates a PTY manager.
func NewManager(scopes *scope.Manager, onOutput OutputFunc, onExit ExitFunc) *Manager {
	return &Manager{
		sessions: make(map[string]*session),
		scopes:   scopes,
		onOutput: onOutput,
		onExit:   onExit,
	}
}

// Open starts an interactive shell inside the requested scope (if allow_pty is true).
func (m *Manager) Open(ctx context.Context, allowPTY bool, clientID, scopeName, hostCwd string, cols, rows uint16) (string, string, error) {
	if !allowPTY {
		return "", "", ErrPTYDisabled
	}
	if scopeName == "" {
		scopeName = m.scopes.DefaultScope()
	}
	if !m.scopes.HasScope(scopeName) {
		return "", "", errors.New("requested scope is unavailable on this host")
	}
	if cols == 0 {
		cols = 120
	}
	if rows == 0 {
		rows = 32
	}

	sid := "pty_" + config.RandomHex(6)
	sctx, cancel := context.WithCancel(context.Background())

	h, reader, waitFn, resolvedScope, err := startShell(sctx, m.scopes, scopeName, hostCwd, cols, rows)
	if err != nil {
		cancel()
		return "", "", err
	}

	sess := &session{
		id:       sid,
		clientID: clientID,
		scope:    resolvedScope,
		handle:   h,
		cancel:   cancel,
	}
	m.mu.Lock()
	m.sessions[sid] = sess
	m.mu.Unlock()

	go func() {
		defer func() {
			_ = h.Close()
			cancel()
			m.mu.Lock()
			delete(m.sessions, sid)
			m.mu.Unlock()
		}()
		buf := make([]byte, 8192)
		for {
			n, rerr := reader.Read(buf)
			if n > 0 && m.onOutput != nil {
				chunk := make([]byte, n)
				copy(chunk, buf[:n])
				m.onOutput(sid, clientID, chunk)
			}
			if rerr != nil {
				if rerr != io.EOF && !errors.Is(rerr, os.ErrClosed) {
					// swallow normal PTY close errors on exit
				}
				break
			}
		}
		code, werr := waitFn()
		errMsg := ""
		if werr != nil {
			errMsg = werr.Error()
		}
		if m.onExit != nil {
			m.onExit(sid, clientID, code, errMsg)
		}
	}()

	return sid, resolvedScope, nil
}

// Input writes base64-encoded or UTF-8 terminal input into the PTY.
func (m *Manager) Input(sessionID, dataB64, raw string) error {
	m.mu.Lock()
	sess, ok := m.sessions[sessionID]
	m.mu.Unlock()
	if !ok {
		return ErrSessionNotFound
	}
	var payload []byte
	if dataB64 != "" {
		dec, err := base64.StdEncoding.DecodeString(dataB64)
		if err != nil {
			return err
		}
		payload = dec
	} else {
		payload = []byte(raw)
	}
	_, err := sess.handle.Write(payload)
	return err
}

// Resize updates terminal dimensions.
func (m *Manager) Resize(sessionID string, cols, rows uint16) error {
	m.mu.Lock()
	sess, ok := m.sessions[sessionID]
	m.mu.Unlock()
	if !ok {
		return ErrSessionNotFound
	}
	return sess.handle.Resize(cols, rows)
}

// Close terminates a PTY session.
func (m *Manager) Close(sessionID string) error {
	m.mu.Lock()
	sess, ok := m.sessions[sessionID]
	if ok {
		delete(m.sessions, sessionID)
	}
	m.mu.Unlock()
	if !ok {
		return nil
	}
	sess.cancel()
	return sess.handle.Close()
}

// CloseClientSessions terminates all PTY sessions owned by a disconnected client.
func (m *Manager) CloseClientSessions(clientID string) {
	if clientID == "" {
		return
	}
	m.mu.Lock()
	var toClose []*session
	for id, s := range m.sessions {
		if s.clientID == clientID {
			toClose = append(toClose, s)
			delete(m.sessions, id)
		}
	}
	m.mu.Unlock()
	for _, s := range toClose {
		s.cancel()
		_ = s.handle.Close()
	}
}

// CloseAll closes every active PTY session (used on daemon shutdown).
func (m *Manager) CloseAll() {
	m.mu.Lock()
	var toClose []*session
	for id, s := range m.sessions {
		toClose = append(toClose, s)
		delete(m.sessions, id)
	}
	m.mu.Unlock()
	for _, s := range toClose {
		s.cancel()
		_ = s.handle.Close()
	}
}
