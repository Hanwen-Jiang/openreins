package hub

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"strings"
	"sync"
	"time"

	"github.com/Hanwen-Jiang/openreins/internal/protocol"
	"github.com/coder/websocket"
)

type wsConnWriter struct {
	conn *websocket.Conn
	mu   sync.Mutex
}

func (w *wsConnWriter) send(ctx context.Context, env protocol.Envelope) error {
	raw, err := json.Marshal(env)
	if err != nil {
		return err
	}
	w.mu.Lock()
	defer w.mu.Unlock()
	wctx, cancel := context.WithTimeout(ctx, 15*time.Second)
	defer cancel()
	return w.conn.Write(wctx, websocket.MessageText, raw)
}

type hostRoom struct {
	mu       sync.RWMutex
	hostID   string
	hostConn *wsConnWriter
	hostInfo *protocol.HostInfo
	clients  map[string]*wsConnWriter
	pending  map[string]chan protocol.Envelope
}

// Relay routes JSON-RPC 2.0 requests and push notifications between paired hosts and browser clients.
type Relay struct {
	mu    sync.RWMutex
	rooms map[string]*hostRoom
	store *Store
}

func NewRelay(store *Store) *Relay {
	return &Relay{
		rooms: make(map[string]*hostRoom),
		store: store,
	}
}

func (r *Relay) getRoom(hostID string) *hostRoom {
	r.mu.Lock()
	defer r.mu.Unlock()
	rm, ok := r.rooms[hostID]
	if !ok {
		rm = &hostRoom{
			hostID:  hostID,
			clients: make(map[string]*wsConnWriter),
			pending: make(map[string]chan protocol.Envelope),
		}
		r.rooms[hostID] = rm
	}
	return rm
}

// IsOnline reports whether hostID currently holds an active WebSocket relay connection.
func (r *Relay) IsOnline(hostID string) bool {
	r.mu.RLock()
	rm, ok := r.rooms[hostID]
	r.mu.RUnlock()
	if !ok {
		return false
	}
	rm.mu.RLock()
	defer rm.mu.RUnlock()
	return rm.hostConn != nil
}

// HostSnapshot returns current online status and last host_hello info.
func (r *Relay) HostSnapshot(hostID string) (bool, *protocol.HostInfo) {
	r.mu.RLock()
	rm, ok := r.rooms[hostID]
	r.mu.RUnlock()
	if !ok {
		return false, nil
	}
	rm.mu.RLock()
	defer rm.mu.RUnlock()
	return rm.hostConn != nil, rm.hostInfo
}

// ServeHost handles the persistent outbound WebSocket connection from a host daemon.
func (r *Relay) ServeHost(ctx context.Context, hostID string, conn *websocket.Conn) {
	conn.SetReadLimit(20 * 1024 * 1024)
	rm := r.getRoom(hostID)
	writer := &wsConnWriter{conn: conn}

	rm.mu.Lock()
	if rm.hostConn != nil {
		_ = rm.hostConn.conn.Close(websocket.StatusPolicyViolation, "superseded by new host connection")
	}
	rm.hostConn = writer
	rm.mu.Unlock()
	r.store.TouchHost(hostID)
	r.broadcastStatus(ctx, rm, true)

	defer func() {
		rm.mu.Lock()
		if rm.hostConn == writer {
			rm.hostConn = nil
		}
		rm.mu.Unlock()
		r.broadcastStatus(context.Background(), rm, false)
		_ = conn.Close(websocket.StatusNormalClosure, "closed")
	}()

	for {
		_, data, err := conn.Read(ctx)
		if err != nil {
			return
		}
		var env protocol.Envelope
		if jerr := json.Unmarshal(data, &env); jerr != nil {
			continue
		}
		r.store.TouchHost(hostID)
		if env.Method == "host.hello" {
			var info protocol.HostInfo
			if json.Unmarshal(env.Params, &info) == nil {
				rm.mu.Lock()
				rm.hostInfo = &info
				rm.mu.Unlock()
				r.broadcastStatus(ctx, rm, true)
			}
		}

		if env.IsResponse() {
			r.routeResponseToClient(ctx, rm, env)
			continue
		}
		if env.IsNotification() {
			r.routeNotificationToClients(ctx, rm, env)
		}
	}
}

// ServeClient attaches an authenticated browser client WebSocket to a host room.
func (r *Relay) ServeClient(ctx context.Context, hostID string, conn *websocket.Conn) {
	conn.SetReadLimit(20 * 1024 * 1024)
	rm := r.getRoom(hostID)
	clientID := "cli_" + randomHex(6)
	writer := &wsConnWriter{conn: conn}

	rm.mu.Lock()
	rm.clients[clientID] = writer
	online := rm.hostConn != nil
	info := rm.hostInfo
	rm.mu.Unlock()

	if raw, err := json.Marshal(map[string]any{"online": online, "host_info": info}); err == nil {
		_ = writer.send(ctx, protocol.Envelope{
			JSONRPC: protocol.JSONRPCVersion,
			Method:  "relay.host_status",
			Params:  raw,
		})
	}

	defer func() {
		rm.mu.Lock()
		delete(rm.clients, clientID)
		hc := rm.hostConn
		rm.mu.Unlock()
		if hc != nil {
			if p, err := json.Marshal(map[string]string{"client_id": clientID}); err == nil {
				_ = hc.send(context.Background(), protocol.Envelope{
					JSONRPC: protocol.JSONRPCVersion,
					Method:  "relay.client_disconnected",
					Params:  p,
				})
			}
		}
		_ = conn.Close(websocket.StatusNormalClosure, "closed")
	}()

	for {
		_, data, err := conn.Read(ctx)
		if err != nil {
			return
		}
		var env protocol.Envelope
		if jerr := json.Unmarshal(data, &env); jerr != nil {
			continue
		}
		if !env.IsRequest() {
			continue
		}
		rm.mu.RLock()
		hc := rm.hostConn
		rm.mu.RUnlock()
		if hc == nil {
			_ = writer.send(ctx, protocol.Envelope{
				JSONRPC: protocol.JSONRPCVersion,
				ID:      env.ID,
				Error:   protocol.NewRPCError(protocol.CodeHostOffline, "host is offline"),
			})
			continue
		}
		// Tag ID with clientID::base64(origID) so any JSON ID type (string/number) survives intact.
		tagged := env
		taggedID, _ := json.Marshal(clientID + "::" + string(env.ID))
		tagged.ID = taggedID
		_ = hc.send(ctx, tagged)
	}
}

// CallHost executes a server-originated RPC against an online host (used by Entry Points / webhooks).
func (r *Relay) CallHost(ctx context.Context, hostID, method string, params any) (json.RawMessage, error) {
	rm := r.getRoom(hostID)
	rm.mu.RLock()
	hc := rm.hostConn
	rm.mu.RUnlock()
	if hc == nil {
		return nil, errors.New("host is offline")
	}
	reqID := "srv_" + randomHex(8)
	ch := make(chan protocol.Envelope, 1)
	rm.mu.Lock()
	rm.pending[reqID] = ch
	rm.mu.Unlock()
	defer func() {
		rm.mu.Lock()
		delete(rm.pending, reqID)
		rm.mu.Unlock()
	}()

	pBytes, _ := json.Marshal(params)
	idBytes, _ := json.Marshal(reqID)
	if err := hc.send(ctx, protocol.Envelope{
		JSONRPC: protocol.JSONRPCVersion,
		ID:      idBytes,
		Method:  method,
		Params:  pBytes,
	}); err != nil {
		return nil, err
	}

	select {
	case <-ctx.Done():
		return nil, ctx.Err()
	case resp := <-ch:
		if resp.Error != nil {
			return nil, fmt.Errorf("%s", resp.Error.Message)
		}
		return resp.Result, nil
	}
}

func (r *Relay) routeResponseToClient(ctx context.Context, rm *hostRoom, env protocol.Envelope) {
	var rawStr string
	if json.Unmarshal(env.ID, &rawStr) != nil {
		return
	}
	if strings.HasPrefix(rawStr, "srv_") {
		rm.mu.RLock()
		ch := rm.pending[rawStr]
		rm.mu.RUnlock()
		if ch != nil {
			select {
			case ch <- env:
			default:
			}
		}
		return
	}
	idx := strings.Index(rawStr, "::")
	if idx <= 0 {
		return
	}
	clientID := rawStr[:idx]
	origID := rawStr[idx+2:]
	env.ID = json.RawMessage(origID)

	rm.mu.RLock()
	cli := rm.clients[clientID]
	rm.mu.RUnlock()
	if cli != nil {
		_ = cli.send(ctx, env)
	}
}

func (r *Relay) routeNotificationToClients(ctx context.Context, rm *hostRoom, env protocol.Envelope) {
	// If notification targets a specific client_id (e.g. pty.output), deliver only to that client.
	var target struct {
		ClientID string `json:"client_id"`
	}
	_ = json.Unmarshal(env.Params, &target)

	rm.mu.RLock()
	if target.ClientID != "" {
		cli := rm.clients[target.ClientID]
		rm.mu.RUnlock()
		if cli != nil {
			_ = cli.send(ctx, env)
		}
		return
	}
	clients := make([]*wsConnWriter, 0, len(rm.clients))
	for _, c := range rm.clients {
		clients = append(clients, c)
	}
	rm.mu.RUnlock()

	for _, c := range clients {
		_ = c.send(ctx, env)
	}
}

func (r *Relay) broadcastStatus(ctx context.Context, rm *hostRoom, online bool) {
	rm.mu.RLock()
	info := rm.hostInfo
	clients := make([]*wsConnWriter, 0, len(rm.clients))
	for _, c := range rm.clients {
		clients = append(clients, c)
	}
	rm.mu.RUnlock()
	raw, _ := json.Marshal(map[string]any{"online": online, "host_info": info})
	env := protocol.Envelope{
		JSONRPC: protocol.JSONRPCVersion,
		Method:  "relay.host_status",
		Params:  raw,
	}
	for _, c := range clients {
		_ = c.send(ctx, env)
	}
}
