package entry

import (
	"crypto/rand"
	"encoding/hex"
	"encoding/json"
	"errors"
	"os"
	"path/filepath"
	"sort"
	"sync"
	"time"
)

// Store manages Entry Point connections, deduplicated triggers, and deliveries with 0600 file persistence.
type Store struct {
	mu          sync.RWMutex
	path        string
	Connections map[string]Connection `json:"connections"`
	Triggers    map[string]Trigger    `json:"triggers"`
	Deliveries  map[string]Delivery   `json:"deliveries"`
}

func NewStore(path string) (*Store, error) {
	s := &Store{
		path:        path,
		Connections: make(map[string]Connection),
		Triggers:    make(map[string]Trigger),
		Deliveries:  make(map[string]Delivery),
	}
	if path != "" {
		if raw, err := os.ReadFile(path); err == nil {
			_ = json.Unmarshal(raw, s)
			if s.Connections == nil {
				s.Connections = make(map[string]Connection)
			}
			if s.Triggers == nil {
				s.Triggers = make(map[string]Trigger)
			}
			if s.Deliveries == nil {
				s.Deliveries = make(map[string]Delivery)
			}
		}
	}
	return s, nil
}

func (s *Store) saveLocked() {
	if s.path == "" {
		return
	}
	_ = os.MkdirAll(filepath.Dir(s.path), 0o700)
	raw, err := json.MarshalIndent(s, "", "  ")
	if err != nil {
		return
	}
	tmp := s.path + ".tmp"
	if os.WriteFile(tmp, raw, 0o600) == nil {
		_ = os.Rename(tmp, s.path)
	}
}

func randID(prefix string) string {
	b := make([]byte, 8)
	_, _ = rand.Read(b)
	return prefix + "_" + hex.EncodeToString(b)
}

// CreateConnection creates a new disabled-by-default connection and returns it plus a one-time generated webhook secret.
func (s *Store) CreateConnection(c Connection) (Connection, string) {
	s.mu.Lock()
	defer s.mu.Unlock()
	now := time.Now().Unix()
	if c.ID == "" {
		c.ID = randID("ent")
	}
	c.Enabled = false // Always disabled on creation per security rule
	if c.RunsPerHour <= 0 {
		c.RunsPerHour = 20
	}
	rawSecret := "reins_ek_" + randID("sec")[4:]
	c.SecretHash = HashSecret(rawSecret)
	c.HasSecret = true
	c.CreatedAt = now
	c.UpdatedAt = now
	s.Connections[c.ID] = c
	s.saveLocked()
	return c, rawSecret
}

// UpdateConnection updates mutable fields of a connection owned by userID.
func (s *Store) UpdateConnection(id, userID string, fn func(*Connection)) (Connection, bool) {
	s.mu.Lock()
	defer s.mu.Unlock()
	c, ok := s.Connections[id]
	if !ok || (userID != "" && c.UserID != userID) {
		return Connection{}, false
	}
	fn(&c)
	c.UpdatedAt = time.Now().Unix()
	s.Connections[id] = c
	s.saveLocked()
	return c, true
}

// RotateSecret generates a new bearer secret and invalidates the old hash.
func (s *Store) RotateSecret(id, userID string) (string, bool) {
	s.mu.Lock()
	defer s.mu.Unlock()
	c, ok := s.Connections[id]
	if !ok || (userID != "" && c.UserID != userID) {
		return "", false
	}
	rawSecret := "reins_ek_" + randID("sec")[4:]
	c.SecretHash = HashSecret(rawSecret)
	c.HasSecret = true
	c.UpdatedAt = time.Now().Unix()
	s.Connections[id] = c
	s.saveLocked()
	return rawSecret, true
}

func (s *Store) ListConnections(userID string) []Connection {
	s.mu.RLock()
	defer s.mu.RUnlock()
	var out []Connection
	for _, c := range s.Connections {
		if userID == "" || c.UserID == userID {
			out = append(out, c)
		}
	}
	sort.Slice(out, func(i, j int) bool { return out[i].CreatedAt > out[j].CreatedAt })
	return out
}

func (s *Store) GetConnection(id, userID string) (Connection, bool) {
	s.mu.RLock()
	defer s.mu.RUnlock()
	c, ok := s.Connections[id]
	if !ok || (userID != "" && c.UserID != userID) {
		return Connection{}, false
	}
	return c, true
}

func (s *Store) DeleteConnection(id, userID string) bool {
	s.mu.Lock()
	defer s.mu.Unlock()
	c, ok := s.Connections[id]
	if !ok || (userID != "" && c.UserID != userID) {
		return false
	}
	delete(s.Connections, id)
	s.saveLocked()
	return true
}

// EnqueueTrigger inserts a trigger idempotently by (ConnectionID, DedupKey) and enforces hourly rate limits.
func (s *Store) EnqueueTrigger(conn Connection, t Trigger) (Trigger, bool, error) {
	s.mu.Lock()
	defer s.mu.Unlock()

	for _, existing := range s.Triggers {
		if existing.ConnectionID == conn.ID && existing.DedupKey == t.DedupKey {
			return existing, false, nil // Deduplicated
		}
	}

	// Hourly rate limit check
	cutoff := time.Now().Unix() - 3600
	recentCount := 0
	for _, existing := range s.Triggers {
		if existing.ConnectionID == conn.ID && existing.CreatedAt >= cutoff && existing.State != "refused" {
			recentCount++
		}
	}
	limit := conn.RunsPerHour
	if limit <= 0 {
		limit = 20
	}
	if recentCount >= limit {
		t.ID = randID("trg")
		t.State = "refused"
		t.Reason = "hourly rate limit exceeded"
		t.CreatedAt = time.Now().Unix()
		t.UpdatedAt = t.CreatedAt
		s.Triggers[t.ID] = t
		s.saveLocked()
		return t, true, errors.New(t.Reason)
	}

	if t.ID == "" {
		t.ID = randID("trg")
	}
	if t.CreatedAt == 0 {
		t.CreatedAt = time.Now().Unix()
	}
	t.UpdatedAt = t.CreatedAt
	s.Triggers[t.ID] = t
	s.saveLocked()
	return t, true, nil
}

func (s *Store) UpdateTrigger(id string, fn func(*Trigger)) {
	s.mu.Lock()
	defer s.mu.Unlock()
	if t, ok := s.Triggers[id]; ok {
		fn(&t)
		t.UpdatedAt = time.Now().Unix()
		s.Triggers[id] = t
		s.saveLocked()
	}
}

func (s *Store) ListTriggers(connectionID, userID string, limit int) []Trigger {
	s.mu.RLock()
	defer s.mu.RUnlock()
	var out []Trigger
	for _, t := range s.Triggers {
		if t.ConnectionID == connectionID && (userID == "" || t.UserID == userID) {
			out = append(out, t)
		}
	}
	sort.Slice(out, func(i, j int) bool { return out[i].CreatedAt > out[j].CreatedAt })
	if limit > 0 && len(out) > limit {
		out = out[:limit]
	}
	return out
}

func (s *Store) SaveDelivery(d Delivery) Delivery {
	s.mu.Lock()
	defer s.mu.Unlock()
	if d.ID == "" {
		d.ID = randID("dlv")
	}
	now := time.Now().Unix()
	if d.CreatedAt == 0 {
		d.CreatedAt = now
	}
	d.UpdatedAt = now
	s.Deliveries[d.ID] = d
	s.saveLocked()
	return d
}

func (s *Store) ListDeliveries(connectionID string, limit int) []Delivery {
	s.mu.RLock()
	defer s.mu.RUnlock()
	var out []Delivery
	for _, d := range s.Deliveries {
		if d.ConnectionID == connectionID {
			out = append(out, d)
		}
	}
	sort.Slice(out, func(i, j int) bool { return out[i].CreatedAt > out[j].CreatedAt })
	if limit > 0 && len(out) > limit {
		out = out[:limit]
	}
	return out
}

func (s *Store) GetDelivery(id string) (Delivery, bool) {
	s.mu.RLock()
	defer s.mu.RUnlock()
	d, ok := s.Deliveries[id]
	return d, ok
}
