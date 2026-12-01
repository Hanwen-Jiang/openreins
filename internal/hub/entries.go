package hub

import (
	"crypto/subtle"
	"encoding/json"
	"io"
	"net/http"
	"path/filepath"
	"strings"
	"time"

	"github.com/Hanwen-Jiang/openreins/internal/entry"
	"github.com/Hanwen-Jiang/openreins/internal/entry/feishu"
)

// MountEntries attaches /api/entries/* and /api/hooks/* routes onto a Go Hub Server.
func MountEntries(srv *Server, stateDir string) *entry.Store {
	path := ""
	if stateDir != "" {
		path = filepath.Join(stateDir, "entry_state.json")
	}
	est, _ := entry.NewStore(path)

	srv.RegisterExtraRoute("/api/entries/schemas", func(w http.ResponseWriter, r *http.Request) {
		if _, ok := srv.Auth.AuthenticateRequest(r); !ok {
			writeErr(w, http.StatusUnauthorized, "unauthorized")
			return
		}
		writeJSON(w, http.StatusOK, map[string]any{"schemas": entry.AllSchemas()})
	})

	srv.RegisterExtraRoute("/api/entries", func(w http.ResponseWriter, r *http.Request) {
		claims, ok := srv.Auth.AuthenticateRequest(r)
		if !ok {
			writeErr(w, http.StatusUnauthorized, "unauthorized")
			return
		}
		schemas := entry.AllSchemas()
		switch r.Method {
		case http.MethodGet:
			list := est.ListConnections(claims.UserID)
			redacted := make([]entry.Connection, 0, len(list))
			for _, c := range list {
				redacted = append(redacted, entry.RedactConnection(c, schemas))
			}
			writeJSON(w, http.StatusOK, map[string]any{"entries": redacted})
		case http.MethodPost:
			var body entry.Connection
			if err := json.NewDecoder(r.Body).Decode(&body); err != nil {
				writeErr(w, http.StatusBadRequest, "invalid json")
				return
			}
			if body.Kind == "" || body.Name == "" || body.HostID == "" {
				writeErr(w, http.StatusBadRequest, "kind, name, and host_id are required")
				return
			}
			body.UserID = claims.UserID
			created, rawSec := est.CreateConnection(body)
			created.WebhookURL = "/api/hooks/" + webhookKindPath(created.Kind) + "/" + created.ID
			writeJSON(w, http.StatusOK, map[string]any{
				"entry":  entry.RedactConnection(created, schemas),
				"secret": rawSec,
			})
		default:
			writeErr(w, http.StatusMethodNotAllowed, "method not allowed")
		}
	})

	srv.RegisterExtraRoute("/api/entries/", func(w http.ResponseWriter, r *http.Request) {
		claims, ok := srv.Auth.AuthenticateRequest(r)
		if !ok {
			writeErr(w, http.StatusUnauthorized, "unauthorized")
			return
		}
		rest := strings.TrimPrefix(r.URL.Path, "/api/entries/")
		parts := strings.Split(strings.Trim(rest, "/"), "/")
		if len(parts) == 0 || parts[0] == "" {
			writeErr(w, http.StatusNotFound, "not found")
			return
		}
		entryID := parts[0]
		schemas := entry.AllSchemas()

		if len(parts) == 2 && parts[1] == "rotate-secret" && r.Method == http.MethodPost {
			sec, found := est.RotateSecret(entryID, claims.UserID)
			if !found {
				writeErr(w, http.StatusNotFound, "entry not found")
				return
			}
			writeJSON(w, http.StatusOK, map[string]any{"secret": sec})
			return
		}

		if len(parts) == 2 && parts[1] == "triggers" && r.Method == http.MethodGet {
			if _, found := est.GetConnection(entryID, claims.UserID); !found {
				writeErr(w, http.StatusNotFound, "entry not found")
				return
			}
			writeJSON(w, http.StatusOK, map[string]any{
				"triggers":   est.ListTriggers(entryID, claims.UserID, 30),
				"deliveries": est.ListDeliveries(entryID, 30),
			})
			return
		}

		if len(parts) == 2 && parts[1] == "simulate" && r.Method == http.MethodPost {
			conn, found := est.GetConnection(entryID, claims.UserID)
			if !found {
				writeErr(w, http.StatusNotFound, "entry not found")
				return
			}
			var sim struct {
				Text string `json:"text"`
			}
			_ = json.NewDecoder(r.Body).Decode(&sim)
			if strings.TrimSpace(sim.Text) == "" {
				sim.Text = "/reins status check"
			}
			plan := feishu.ParseMessage(sim.Text, nil, conn.Harness, true)
			card := feishu.BuildCardV2(
				"Simulation · "+conn.Name,
				conn.Kind+" -> "+(conn.Harness)+" ("+conn.HostID+")",
				sim.Text,
				"Dry-run Card 2.0 Preview",
				"blue",
				nil,
			)
			writeJSON(w, http.StatusOK, map[string]any{
				"plan": plan,
				"card": card,
			})
			return
		}

		if len(parts) == 4 && parts[1] == "deliveries" && parts[3] == "replay" && r.Method == http.MethodPost {
			dlv, found := est.GetDelivery(parts[2])
			if !found || dlv.ConnectionID != entryID {
				writeErr(w, http.StatusNotFound, "delivery not found")
				return
			}
			dlv.State = "sent"
			dlv.Attempts++
			est.SaveDelivery(dlv)
			writeJSON(w, http.StatusOK, map[string]any{"delivery": dlv})
			return
		}

		if len(parts) == 1 {
			switch r.Method {
			case http.MethodPatch:
				var patch struct {
					Name    *string        `json:"name"`
					Enabled *bool          `json:"enabled"`
					HostID  *string        `json:"host_id"`
					RootID  *string        `json:"root_id"`
					Scope   *string        `json:"scope"`
					Harness *string        `json:"harness"`
					Model   *string        `json:"model"`
					Config  map[string]any `json:"config"`
				}
				if err := json.NewDecoder(r.Body).Decode(&patch); err != nil {
					writeErr(w, http.StatusBadRequest, "invalid json")
					return
				}
				updated, found := est.UpdateConnection(entryID, claims.UserID, func(c *entry.Connection) {
					if patch.Name != nil {
						c.Name = *patch.Name
					}
					if patch.Enabled != nil {
						c.Enabled = *patch.Enabled
					}
					if patch.HostID != nil {
						c.HostID = *patch.HostID
					}
					if patch.RootID != nil {
						c.RootID = *patch.RootID
					}
					if patch.Scope != nil {
						c.Scope = *patch.Scope
					}
					if patch.Harness != nil {
						c.Harness = *patch.Harness
					}
					if patch.Model != nil {
						c.Model = *patch.Model
					}
					if patch.Config != nil {
						if c.Config == nil {
							c.Config = map[string]any{}
						}
						for k, v := range patch.Config {
							if s, ok := v.(string); ok && s == "••••••••" {
								continue
							}
							c.Config[k] = v
						}
					}
				})
				if !found {
					writeErr(w, http.StatusNotFound, "entry not found")
					return
				}
				// If feishu websocket mode, sync to online host
				if updated.Kind == "feishu" && srv.Relay.IsOnline(updated.HostID) {
					mode, _ := updated.Config["channel_mode"].(string)
					appID, _ := updated.Config["app_id"].(string)
					appSec, _ := updated.Config["app_secret"].(string)
					ldoc, _ := updated.Config["living_doc_token"].(string)
					_, _ = srv.Relay.CallHost(r.Context(), updated.HostID, "entry.feishu_ws_sync", map[string]any{
						"connection_id":    updated.ID,
						"enabled":          updated.Enabled && mode == "websocket",
						"app_id":           appID,
						"app_secret":       appSec,
						"root_id":          updated.RootID,
						"scope":            updated.Scope,
						"harness":          updated.Harness,
						"model":            updated.Model,
						"living_doc_token": ldoc,
					})
				}
				writeJSON(w, http.StatusOK, map[string]any{"entry": entry.RedactConnection(updated, schemas)})
			case http.MethodDelete:
				if !est.DeleteConnection(entryID, claims.UserID) {
					writeErr(w, http.StatusNotFound, "entry not found")
					return
				}
				writeJSON(w, http.StatusOK, map[string]any{"ok": true})
			default:
				writeErr(w, http.StatusMethodNotAllowed, "method not allowed")
			}
			return
		}
		writeErr(w, http.StatusNotFound, "not found")
	})

	srv.RegisterExtraRoute("/api/hooks/feishu/", func(w http.ResponseWriter, r *http.Request) {
		if r.Method != http.MethodPost {
			writeErr(w, http.StatusMethodNotAllowed, "method not allowed")
			return
		}
		entryID := strings.Trim(strings.TrimPrefix(r.URL.Path, "/api/hooks/feishu/"), "/")
		conn, found := est.GetConnection(entryID, "")
		if !found || conn.Kind != "feishu" {
			writeErr(w, http.StatusNotFound, "entry not found")
			return
		}
		raw, _ := io.ReadAll(io.LimitReader(r.Body, 2<<20))
		var body struct {
			Type      string `json:"type"`
			Challenge string `json:"challenge"`
			Token     string `json:"token"`
			Header    struct {
				EventID   string `json:"event_id"`
				EventType string `json:"event_type"`
				Token     string `json:"token"`
			} `json:"header"`
			Event map[string]any `json:"event"`
		}
		if err := json.Unmarshal(raw, &body); err != nil {
			writeErr(w, http.StatusBadRequest, "invalid json")
			return
		}
		if expectedTok, _ := conn.Config["verification_token"].(string); expectedTok != "" {
			gotTok := body.Token
			if gotTok == "" {
				gotTok = body.Header.Token
			}
			if subtle.ConstantTimeCompare([]byte(gotTok), []byte(expectedTok)) != 1 {
				writeErr(w, http.StatusUnauthorized, "invalid verification token")
				return
			}
		}
		if body.Type == "url_verification" {
			writeJSON(w, http.StatusOK, map[string]string{"challenge": body.Challenge})
			return
		}
		if !conn.Enabled {
			writeJSON(w, http.StatusOK, map[string]any{"ignored": "entry disabled"})
			return
		}

		// Handle interactive HITL approval card action callback
		if body.Header.EventType == "card.action.trigger" {
			if action, ok := body.Event["action"].(map[string]any); ok {
				if val, ok := action["value"].(map[string]any); ok {
					aid, _ := val["approval_id"].(string)
					approved, _ := val["approved"].(bool)
					if aid != "" {
						_, _ = srv.Relay.CallHost(r.Context(), conn.HostID, "entry.card_action", map[string]any{
							"approval_id": aid,
							"approved":    approved,
						})
					}
				}
			}
			writeJSON(w, http.StatusOK, map[string]any{"ok": true})
			return
		}

		dedup := body.Header.EventID
		if dedup == "" {
			dedup = entry.HashSecret(string(raw))[:16]
		}
		trig, added, err := est.EnqueueTrigger(conn, entry.Trigger{
			ConnectionID: conn.ID,
			UserID:       conn.UserID,
			Kind:         "feishu",
			DedupKey:     dedup,
			State:        "accepted",
			SourceRef:    "feishu:" + dedup,
			Instruction:  extractFeishuWebhookText(body.Event),
			CreatedAt:    time.Now().Unix(),
		})
		if err != nil {
			writeErr(w, http.StatusTooManyRequests, err.Error())
			return
		}
		if added && trig.Instruction != "" {
			if _, derr := srv.Relay.CallHost(r.Context(), conn.HostID, "entry.dispatch", map[string]any{
				"connection": conn,
				"trigger":    trig,
			}); derr != nil {
				est.UpdateTrigger(trig.ID, func(t *entry.Trigger) { t.State = "failed"; t.Reason = derr.Error() })
			} else {
				est.UpdateTrigger(trig.ID, func(t *entry.Trigger) { t.State = "running" })
			}
		}
		writeJSON(w, http.StatusOK, map[string]any{"ok": true, "trigger_id": trig.ID, "dedup": !added})
	})

	srv.RegisterExtraRoute("/api/hooks/entry/", func(w http.ResponseWriter, r *http.Request) {
		if r.Method != http.MethodPost {
			writeErr(w, http.StatusMethodNotAllowed, "method not allowed")
			return
		}
		entryID := strings.Trim(strings.TrimPrefix(r.URL.Path, "/api/hooks/entry/"), "/")
		conn, found := est.GetConnection(entryID, "")
		if !found {
			writeErr(w, http.StatusNotFound, "entry not found")
			return
		}
		if !entry.VerifyBearerSecret(r.Header, conn.SecretHash) {
			writeErr(w, http.StatusUnauthorized, "invalid bearer secret")
			return
		}
		raw, _ := io.ReadAll(io.LimitReader(r.Body, 2<<20))
		trigs, err := (entry.GenericWebhookKind{}).Ingest(r.Context(), entry.Inbound{
			Trusted:    true,
			Body:       raw,
			Header:     r.Header,
			Now:        time.Now(),
			Connection: conn,
		})
		if err != nil {
			writeErr(w, http.StatusBadRequest, err.Error())
			return
		}
		if !conn.Enabled {
			writeErr(w, http.StatusForbidden, "entry disabled")
			return
		}
		trig, added, eerr := est.EnqueueTrigger(conn, trigs[0])
		if eerr != nil {
			writeErr(w, http.StatusTooManyRequests, eerr.Error())
			return
		}
		if added {
			if _, derr := srv.Relay.CallHost(r.Context(), conn.HostID, "entry.dispatch", map[string]any{
				"connection": conn,
				"trigger":    trig,
			}); derr != nil {
				est.UpdateTrigger(trig.ID, func(t *entry.Trigger) { t.State = "failed"; t.Reason = derr.Error() })
			} else {
				est.UpdateTrigger(trig.ID, func(t *entry.Trigger) { t.State = "running" })
			}
		}
		writeJSON(w, http.StatusOK, map[string]any{"ok": true, "trigger_id": trig.ID, "dedup": !added})
	})

	return est
}

func webhookKindPath(kind string) string {
	if kind == "feishu" {
		return "feishu"
	}
	return "entry"
}

func extractFeishuWebhookText(ev map[string]any) string {
	msg, _ := ev["message"].(map[string]any)
	if msg == nil {
		return ""
	}
	cStr, _ := msg["content"].(string)
	var c struct {
		Text string `json:"text"`
	}
	if json.Unmarshal([]byte(cStr), &c) == nil {
		return strings.TrimSpace(c.Text)
	}
	return strings.TrimSpace(cStr)
}
