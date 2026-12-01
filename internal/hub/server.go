package hub

import (
	"encoding/json"
	"io/fs"
	"net/http"
	"path"
	"strings"
	"time"

	"github.com/Hanwen-Jiang/openreins/internal/protocol"
	"github.com/Hanwen-Jiang/openreins/internal/webui"
	"github.com/coder/websocket"
)

// Server exposes the self-hosted HTTP control plane, WebSocket relay, and embedded React workbench.
type Server struct {
	Store   *Store
	Auth    *Auth
	Relay   *Relay
	Mode    string // "local" | "selfhost"
	Version string
	mux     *http.ServeMux
}

// NewServer constructs an HTTP handler ready to serve OpenReins Hub APIs and WebUI.
func NewServer(store *Store, auth *Auth, mode, version string) *Server {
	s := &Server{
		Store:   store,
		Auth:    auth,
		Relay:   NewRelay(store),
		Mode:    mode,
		Version: version,
		mux:     http.NewServeMux(),
	}
	s.registerRoutes()
	stateDir := ""
	if store != nil && store.path != "" {
		stateDir = path.Dir(store.path)
	}
	MountEntries(s, stateDir)
	return s
}

// RegisterExtraRoute allows Phase 3 Entry Points APIs/webhooks to mount onto the Go Hub mux.
func (s *Server) RegisterExtraRoute(pattern string, h http.HandlerFunc) {
	s.mux.HandleFunc(pattern, h)
}

func (s *Server) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	s.mux.ServeHTTP(w, r)
}

func (s *Server) registerRoutes() {
	s.mux.HandleFunc("/api/health", s.handleHealth)
	s.mux.HandleFunc("/api/auth/me", s.handleAuthMe)
	s.mux.HandleFunc("/api/auth/login", s.handleAuthLogin)
	s.mux.HandleFunc("/api/auth/logout", s.handleAuthLogout)
	s.mux.HandleFunc("/api/pair/request", s.handlePairRequest)
	s.mux.HandleFunc("/api/pair/claim", s.handlePairClaim)
	s.mux.HandleFunc("/api/pair/poll", s.handlePairPoll)
	s.mux.HandleFunc("/api/hosts", s.handleHosts)
	s.mux.HandleFunc("/api/hosts/", s.handleHostItem)
	s.mux.HandleFunc("/api/ws/host", s.handleWSHost)
	s.mux.HandleFunc("/api/ws/client", s.handleWSClient)
	s.mux.HandleFunc("/", s.handleSPA)
}

func (s *Server) handleHealth(w http.ResponseWriter, r *http.Request) {
	writeJSON(w, http.StatusOK, map[string]any{
		"ok":       true,
		"mode":     s.Mode,
		"protocol": protocol.Version,
		"version":  s.Version,
		"time":     time.Now().UTC().Format(time.RFC3339),
	})
}

func (s *Server) handleAuthMe(w http.ResponseWriter, r *http.Request) {
	claims, ok := s.Auth.AuthenticateRequest(r)
	writeJSON(w, http.StatusOK, map[string]any{
		"authenticated": ok,
		"local_mode":    s.Auth.LocalMode && s.Auth.AccessKey == "",
		"user":          claims,
		"oauth":         []string{},
	})
}

func (s *Server) handleAuthLogin(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		writeErr(w, http.StatusMethodNotAllowed, "method not allowed")
		return
	}
	var body struct {
		AccessKey string `json:"access_key"`
	}
	if err := json.NewDecoder(r.Body).Decode(&body); err != nil {
		writeErr(w, http.StatusBadRequest, "invalid json")
		return
	}
	if !s.Auth.VerifyAccessKey(body.AccessKey) {
		writeErr(w, http.StatusUnauthorized, "invalid access key")
		return
	}
	claims := UserClaims{UserID: "owner", Name: "Owner", Provider: "access_key"}
	tok, err := s.Auth.IssueToken(claims)
	if err != nil {
		writeErr(w, http.StatusInternalServerError, err.Error())
		return
	}
	http.SetCookie(w, &http.Cookie{
		Name:     sessionCookieName,
		Value:    tok,
		Path:     "/",
		HttpOnly: true,
		SameSite: http.SameSiteLaxMode,
		MaxAge:   7 * 24 * 3600,
	})
	writeJSON(w, http.StatusOK, map[string]any{"token": tok, "user": claims})
}

func (s *Server) handleAuthLogout(w http.ResponseWriter, r *http.Request) {
	http.SetCookie(w, &http.Cookie{
		Name:     sessionCookieName,
		Value:    "",
		Path:     "/",
		HttpOnly: true,
		MaxAge:   -1,
	})
	writeJSON(w, http.StatusOK, map[string]any{"ok": true})
}

func (s *Server) handlePairRequest(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		writeErr(w, http.StatusMethodNotAllowed, "method not allowed")
		return
	}
	var body struct {
		Hostname string               `json:"hostname"`
		OS       string               `json:"os"`
		Arch     string               `json:"arch"`
		Version  string               `json:"version"`
		Scopes   []protocol.ScopeInfo `json:"scopes"`
	}
	if err := json.NewDecoder(r.Body).Decode(&body); err != nil {
		writeErr(w, http.StatusBadRequest, "invalid json")
		return
	}
	pr, pollTok := s.Store.CreatePairRequest(body.Hostname, body.OS, body.Arch, body.Version, body.Scopes)
	writeJSON(w, http.StatusOK, map[string]any{
		"pair_id":    pr.ID,
		"code":       pr.Code,
		"poll_token": pollTok,
		"expires_at": pr.ExpiresAt,
	})
}

func (s *Server) handlePairClaim(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		writeErr(w, http.StatusMethodNotAllowed, "method not allowed")
		return
	}
	claims, ok := s.Auth.AuthenticateRequest(r)
	if !ok {
		writeErr(w, http.StatusUnauthorized, "unauthorized")
		return
	}
	var body struct {
		Code string `json:"code"`
		Name string `json:"name"`
	}
	if err := json.NewDecoder(r.Body).Decode(&body); err != nil {
		writeErr(w, http.StatusBadRequest, "invalid json")
		return
	}
	rec, err := s.Store.ClaimPairRequest(strings.TrimSpace(body.Code), claims.UserID, strings.TrimSpace(body.Name))
	if err != nil {
		writeErr(w, http.StatusBadRequest, err.Error())
		return
	}
	writeJSON(w, http.StatusOK, map[string]any{
		"host": map[string]any{
			"id":       rec.ID,
			"name":     rec.Name,
			"hostname": rec.Hostname,
			"os":       rec.OS,
			"arch":     rec.Arch,
			"scopes":   rec.Scopes,
		},
	})
}

func (s *Server) handlePairPoll(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		writeErr(w, http.StatusMethodNotAllowed, "method not allowed")
		return
	}
	var body struct {
		PairID    string `json:"pair_id"`
		PollToken string `json:"poll_token"`
	}
	if err := json.NewDecoder(r.Body).Decode(&body); err != nil {
		writeErr(w, http.StatusBadRequest, "invalid json")
		return
	}
	pr, status := s.Store.PollPairRequest(body.PairID, body.PollToken)
	if status != 200 {
		writeErr(w, status, "pair poll failed")
		return
	}
	writeJSON(w, http.StatusOK, map[string]any{
		"status":      pr.Status,
		"host_id":     pr.HostID,
		"host_name":   pr.HostName,
		"host_secret": pr.IssuedSecret,
	})
}

func (s *Server) handleHosts(w http.ResponseWriter, r *http.Request) {
	claims, ok := s.Auth.AuthenticateRequest(r)
	if !ok {
		writeErr(w, http.StatusUnauthorized, "unauthorized")
		return
	}
	hosts := s.Store.ListHosts(claims.UserID)
	out := make([]map[string]any, 0, len(hosts))
	for _, h := range hosts {
		online, info := s.Relay.HostSnapshot(h.ID)
		scopes := h.Scopes
		if info != nil && len(info.Scopes) > 0 {
			scopes = info.Scopes
		}
		out = append(out, map[string]any{
			"id":           h.ID,
			"name":         h.Name,
			"hostname":     h.Hostname,
			"os":           h.OS,
			"arch":         h.Arch,
			"scopes":       scopes,
			"online":       online,
			"last_seen_at": h.LastSeenAt,
			"host_info":    info,
		})
	}
	writeJSON(w, http.StatusOK, map[string]any{"hosts": out})
}

func (s *Server) handleHostItem(w http.ResponseWriter, r *http.Request) {
	claims, ok := s.Auth.AuthenticateRequest(r)
	if !ok {
		writeErr(w, http.StatusUnauthorized, "unauthorized")
		return
	}
	hostID := strings.TrimPrefix(r.URL.Path, "/api/hosts/")
	if hostID == "" || strings.Contains(hostID, "/") {
		writeErr(w, http.StatusNotFound, "not found")
		return
	}
	switch r.Method {
	case http.MethodPatch:
		var body struct {
			Name string `json:"name"`
		}
		if err := json.NewDecoder(r.Body).Decode(&body); err != nil || strings.TrimSpace(body.Name) == "" {
			writeErr(w, http.StatusBadRequest, "name is required")
			return
		}
		rec, found := s.Store.RenameHost(hostID, claims.UserID, strings.TrimSpace(body.Name))
		if !found {
			writeErr(w, http.StatusNotFound, "host not found")
			return
		}
		writeJSON(w, http.StatusOK, map[string]any{"host": rec})
	case http.MethodDelete:
		if !s.Store.DeleteHost(hostID, claims.UserID) {
			writeErr(w, http.StatusNotFound, "host not found")
			return
		}
		writeJSON(w, http.StatusOK, map[string]any{"ok": true})
	default:
		writeErr(w, http.StatusMethodNotAllowed, "method not allowed")
	}
}

func (s *Server) handleWSHost(w http.ResponseWriter, r *http.Request) {
	hostID := r.URL.Query().Get("host_id")
	authz := r.Header.Get("Authorization")
	secret := strings.TrimSpace(strings.TrimPrefix(authz, "Bearer "))
	if hostID == "" || secret == "" {
		writeErr(w, http.StatusUnauthorized, "missing host credentials")
		return
	}
	if _, ok := s.Store.VerifyHostSecret(hostID, secret); !ok {
		writeErr(w, http.StatusUnauthorized, "invalid host credentials")
		return
	}
	conn, err := websocket.Accept(w, r, &websocket.AcceptOptions{InsecureSkipVerify: true})
	if err != nil {
		return
	}
	s.Relay.ServeHost(r.Context(), hostID, conn)
}

func (s *Server) handleWSClient(w http.ResponseWriter, r *http.Request) {
	claims, ok := s.Auth.AuthenticateRequest(r)
	if !ok {
		writeErr(w, http.StatusUnauthorized, "unauthorized")
		return
	}
	hostID := r.URL.Query().Get("host_id")
	if _, found := s.Store.GetHost(hostID, claims.UserID); !found {
		writeErr(w, http.StatusNotFound, "host not found")
		return
	}
	conn, err := websocket.Accept(w, r, &websocket.AcceptOptions{InsecureSkipVerify: true})
	if err != nil {
		return
	}
	s.Relay.ServeClient(r.Context(), hostID, conn)
}

func (s *Server) handleSPA(w http.ResponseWriter, r *http.Request) {
	if strings.HasPrefix(r.URL.Path, "/api/") {
		writeErr(w, http.StatusNotFound, "api endpoint not found")
		return
	}
	dist := webui.DistFS()
	clean := strings.TrimPrefix(path.Clean("/"+r.URL.Path), "/")
	if clean == "" {
		clean = "index.html"
	}
	if f, err := dist.Open(clean); err == nil {
		_ = f.Close()
		http.FileServer(http.FS(dist)).ServeHTTP(w, r)
		return
	}
	// SPA fallback to index.html
	idx, err := fs.ReadFile(dist, "index.html")
	if err != nil {
		http.Error(w, "webui assets missing", http.StatusNotFound)
		return
	}
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	_, _ = w.Write(idx)
}

func writeJSON(w http.ResponseWriter, code int, v any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.WriteHeader(code)
	_ = json.NewEncoder(w).Encode(v)
}

func writeErr(w http.ResponseWriter, code int, msg string) {
	writeJSON(w, code, map[string]any{"error": msg})
}
