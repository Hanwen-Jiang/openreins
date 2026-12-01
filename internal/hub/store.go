package hub

import (
	"crypto/rand"
	"crypto/sha256"
	"crypto/subtle"
	"encoding/hex"
	"encoding/json"
	"errors"
	"math/big"
	"os"
	"path/filepath"
	"sync"
	"time"

	"github.com/Hanwen-Jiang/openreins/internal/protocol"
)

// PairRequest records a pending 6-digit device pairing session.
type PairRequest struct {
	ID            string               `json:"id"`
	Code          string               `json:"code"`
	PollTokenHash string               `json:"poll_token_hash"`
	Hostname      string               `json:"hostname"`
	OS            string               `json:"os"`
	Arch          string               `json:"arch"`
	Scopes        []protocol.ScopeInfo `json:"scopes"`
	Version       string               `json:"version"`
	Status        string               `json:"status"` // "pending" | "claimed"
	ClaimedBy     string               `json:"claimed_by,omitempty"`
	HostID        string               `json:"host_id,omitempty"`
	HostName      string               `json:"host_name,omitempty"`
	IssuedSecret  string               `json:"issued_secret,omitempty"`
	ExpiresAt     int64                `json:"expires_at"`
	CreatedAt     int64                `json:"created_at"`
}

// HostRecord stores persistent metadata and SHA-256 secret hash for a paired host.
type HostRecord struct {
	ID         string               `json:"id"`
	UserID     string               `json:"user_id"`
	Name       string               `json:"name"`
	Hostname   string               `json:"hostname"`
	OS         string               `json:"os"`
	Arch       string               `json:"arch"`
	Scopes     []protocol.ScopeInfo `json:"scopes"`
	SecretHash string               `json:"secret_hash"`
	LastSeenAt int64                `json:"last_seen_at"`
	CreatedAt  int64                `json:"created_at"`
}

// Store persists hub hosts and in-flight pairing requests.
type Store struct {
	mu    sync.RWMutex
	path  string
	Hosts map[string]HostRecord  `json:"hosts"`
	Pairs map[string]PairRequest `json:"pairs"`
}

// NewStore loads or creates a hub state store. If path is empty, operates in-memory.
func NewStore(path string) (*Store, error) {
	s := &Store{
		path:  path,
		Hosts: make(map[string]HostRecord),
		Pairs: make(map[string]PairRequest),
	}
	if path != "" {
		if raw, err := os.ReadFile(path); err == nil {
			_ = json.Unmarshal(raw, s)
			if s.Hosts == nil {
				s.Hosts = make(map[string]HostRecord)
			}
			if s.Pairs == nil {
				s.Pairs = make(map[string]PairRequest)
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
	data, err := json.MarshalIndent(s, "", "  ")
	if err != nil {
		return
	}
	tmp := s.path + ".tmp"
	if os.WriteFile(tmp, data, 0o600) == nil {
		_ = os.Rename(tmp, s.path)
	}
}

func sha256Hex(v string) string {
	sum := sha256.Sum256([]byte(v))
	return hex.EncodeToString(sum[:])
}

func randomHex(n int) string {
	b := make([]byte, n)
	_, _ = rand.Read(b)
	return hex.EncodeToString(b)
}

func randomSixDigits() string {
	n, err := rand.Int(rand.Reader, big.NewInt(900000))
	if err != nil {
		return "482910"
	}
	return string([]byte{
		byte('0' + (100000+n.Int64())/100000%10),
		byte('0' + (100000+n.Int64())/10000%10),
		byte('0' + (100000+n.Int64())/1000%10),
		byte('0' + (100000+n.Int64())/100%10),
		byte('0' + (100000+n.Int64())/10%10),
		byte('0' + (100000+n.Int64())%10),
	})
}

// CreatePairRequest creates a 10-minute 6-digit OTP pairing request.
func (s *Store) CreatePairRequest(hostname, osName, arch, version string, scopes []protocol.ScopeInfo) (PairRequest, string) {
	s.mu.Lock()
	defer s.mu.Unlock()
	now := time.Now().Unix()
	for id, pr := range s.Pairs {
		if pr.ExpiresAt < now {
			delete(s.Pairs, id)
		}
	}
	pollTok := randomHex(24)
	pr := PairRequest{
		ID:            "pair_" + randomHex(8),
		Code:          randomSixDigits(),
		PollTokenHash: sha256Hex(pollTok),
		Hostname:      hostname,
		OS:            osName,
		Arch:          arch,
		Scopes:        scopes,
		Version:       version,
		Status:        "pending",
		ExpiresAt:     now + 600,
		CreatedAt:     now,
	}
	s.Pairs[pr.ID] = pr
	s.saveLocked()
	return pr, pollTok
}

// ClaimPairRequest claims a pending 6-digit code and issues a persistent host_secret.
func (s *Store) ClaimPairRequest(code, userID, hostName string) (HostRecord, error) {
	s.mu.Lock()
	defer s.mu.Unlock()
	now := time.Now().Unix()
	var match *PairRequest
	for _, pr := range s.Pairs {
		if pr.Code == code && pr.Status == "pending" && pr.ExpiresAt >= now {
			cp := pr
			match = &cp
			break
		}
	}
	if match == nil {
		return HostRecord{}, errors.New("invalid or expired pairing code")
	}
	hostID := "host_" + randomHex(8)
	secret := "reins_hs_" + randomHex(24)
	if hostName == "" {
		hostName = match.Hostname
	}
	rec := HostRecord{
		ID:         hostID,
		UserID:     userID,
		Name:       hostName,
		Hostname:   match.Hostname,
		OS:         match.OS,
		Arch:       match.Arch,
		Scopes:     match.Scopes,
		SecretHash: sha256Hex(secret),
		LastSeenAt: now,
		CreatedAt:  now,
	}
	s.Hosts[hostID] = rec

	match.Status = "claimed"
	match.ClaimedBy = userID
	match.HostID = hostID
	match.HostName = hostName
	match.IssuedSecret = secret
	s.Pairs[match.ID] = *match
	s.saveLocked()
	return rec, nil
}

// PollPairRequest verifies pollToken and returns the claimed secret once.
func (s *Store) PollPairRequest(pairID, pollToken string) (PairRequest, int) {
	s.mu.Lock()
	defer s.mu.Unlock()
	pr, ok := s.Pairs[pairID]
	if !ok {
		return PairRequest{}, 404
	}
	if time.Now().Unix() > pr.ExpiresAt {
		delete(s.Pairs, pairID)
		s.saveLocked()
		return PairRequest{}, 410
	}
	if subtle.ConstantTimeCompare([]byte(sha256Hex(pollToken)), []byte(pr.PollTokenHash)) != 1 {
		return PairRequest{}, 403
	}
	out := pr
	if pr.Status == "claimed" && pr.IssuedSecret != "" {
		pr.IssuedSecret = ""
		s.Pairs[pairID] = pr
		s.saveLocked()
	}
	return out, 200
}

// UpsertLocalHost registers or refreshes a local in-process host record.
func (s *Store) UpsertLocalHost(hostID, userID, name, hostname, osName, arch, rawSecret string, scopes []protocol.ScopeInfo) HostRecord {
	s.mu.Lock()
	defer s.mu.Unlock()
	now := time.Now().Unix()
	rec := HostRecord{
		ID:         hostID,
		UserID:     userID,
		Name:       name,
		Hostname:   hostname,
		OS:         osName,
		Arch:       arch,
		Scopes:     scopes,
		SecretHash: sha256Hex(rawSecret),
		LastSeenAt: now,
		CreatedAt:  now,
	}
	s.Hosts[hostID] = rec
	s.saveLocked()
	return rec
}

// VerifyHostSecret checks a bearer host_secret in constant time.
func (s *Store) VerifyHostSecret(hostID, rawSecret string) (HostRecord, bool) {
	s.mu.RLock()
	defer s.mu.RUnlock()
	rec, ok := s.Hosts[hostID]
	if !ok {
		return HostRecord{}, false
	}
	if subtle.ConstantTimeCompare([]byte(sha256Hex(rawSecret)), []byte(rec.SecretHash)) != 1 {
		return HostRecord{}, false
	}
	return rec, true
}

// ListHosts returns hosts owned by userID.
func (s *Store) ListHosts(userID string) []HostRecord {
	s.mu.RLock()
	defer s.mu.RUnlock()
	out := make([]HostRecord, 0, len(s.Hosts))
	for _, h := range s.Hosts {
		if userID == "" || h.UserID == userID {
			out = append(out, h)
		}
	}
	return out
}

// GetHost returns a host if owned by userID.
func (s *Store) GetHost(hostID, userID string) (HostRecord, bool) {
	s.mu.RLock()
	defer s.mu.RUnlock()
	h, ok := s.Hosts[hostID]
	if !ok || (userID != "" && h.UserID != userID) {
		return HostRecord{}, false
	}
	return h, true
}

// RenameHost updates a host's display name.
func (s *Store) RenameHost(hostID, userID, name string) (HostRecord, bool) {
	s.mu.Lock()
	defer s.mu.Unlock()
	h, ok := s.Hosts[hostID]
	if !ok || (userID != "" && h.UserID != userID) {
		return HostRecord{}, false
	}
	h.Name = name
	s.Hosts[hostID] = h
	s.saveLocked()
	return h, true
}

// DeleteHost removes a host.
func (s *Store) DeleteHost(hostID, userID string) bool {
	s.mu.Lock()
	defer s.mu.Unlock()
	h, ok := s.Hosts[hostID]
	if !ok || (userID != "" && h.UserID != userID) {
		return false
	}
	delete(s.Hosts, hostID)
	s.saveLocked()
	return true
}

// TouchHost updates last_seen_at.
func (s *Store) TouchHost(hostID string) {
	s.mu.Lock()
	defer s.mu.Unlock()
	if h, ok := s.Hosts[hostID]; ok {
		h.LastSeenAt = time.Now().Unix()
		s.Hosts[hostID] = h
	}
}
