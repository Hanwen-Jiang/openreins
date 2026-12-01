package hub

import (
	"crypto/hmac"
	"crypto/sha256"
	"crypto/subtle"
	"encoding/base64"
	"encoding/json"
	"errors"
	"net/http"
	"strings"
	"time"
)

// UserClaims holds authenticated session details.
type UserClaims struct {
	UserID   string `json:"user_id"`
	Name     string `json:"name"`
	Provider string `json:"provider"`
	Exp      int64  `json:"exp"`
}

const sessionCookieName = "reins_session"

// Auth manages access-key / JWT authentication or automatic local loopback login.
type Auth struct {
	LocalMode bool
	AccessKey string
	JWTSecret []byte
}

func NewAuth(localMode bool, accessKey, jwtSecret string) *Auth {
	if jwtSecret == "" {
		jwtSecret = randomHex(32)
	}
	return &Auth{
		LocalMode: localMode,
		AccessKey: accessKey,
		JWTSecret: []byte(jwtSecret),
	}
}

func (a *Auth) VerifyAccessKey(candidate string) bool {
	if a.AccessKey == "" {
		return false
	}
	h1 := sha256.Sum256([]byte(a.AccessKey))
	h2 := sha256.Sum256([]byte(candidate))
	return subtle.ConstantTimeCompare(h1[:], h2[:]) == 1
}

func (a *Auth) IssueToken(claims UserClaims) (string, error) {
	if claims.Exp == 0 {
		claims.Exp = time.Now().Add(7 * 24 * time.Hour).Unix()
	}
	hdr := base64.RawURLEncoding.EncodeToString([]byte(`{"alg":"HS256","typ":"JWT"}`))
	payloadBytes, err := json.Marshal(claims)
	if err != nil {
		return "", err
	}
	body := base64.RawURLEncoding.EncodeToString(payloadBytes)
	signing := hdr + "." + body
	mac := hmac.New(sha256.New, a.JWTSecret)
	mac.Write([]byte(signing))
	sig := base64.RawURLEncoding.EncodeToString(mac.Sum(nil))
	return signing + "." + sig, nil
}

func (a *Auth) VerifyToken(tok string) (UserClaims, error) {
	parts := strings.Split(tok, ".")
	if len(parts) != 3 {
		return UserClaims{}, errors.New("malformed token")
	}
	signing := parts[0] + "." + parts[1]
	mac := hmac.New(sha256.New, a.JWTSecret)
	mac.Write([]byte(signing))
	expectedSig := mac.Sum(nil)
	gotSig, err := base64.RawURLEncoding.DecodeString(parts[2])
	if err != nil {
		return UserClaims{}, err
	}
	if subtle.ConstantTimeCompare(expectedSig, gotSig) != 1 {
		return UserClaims{}, errors.New("invalid signature")
	}
	payloadBytes, err := base64.RawURLEncoding.DecodeString(parts[1])
	if err != nil {
		return UserClaims{}, err
	}
	var claims UserClaims
	if err := json.Unmarshal(payloadBytes, &claims); err != nil {
		return UserClaims{}, err
	}
	if time.Now().Unix() > claims.Exp {
		return UserClaims{}, errors.New("token expired")
	}
	return claims, nil
}

func (a *Auth) AuthenticateRequest(r *http.Request) (UserClaims, bool) {
	if a.LocalMode && a.AccessKey == "" {
		return UserClaims{UserID: "local-owner", Name: "Local Owner", Provider: "local"}, true
	}
	if authz := r.Header.Get("Authorization"); strings.HasPrefix(authz, "Bearer ") {
		tok := strings.TrimSpace(strings.TrimPrefix(authz, "Bearer "))
		if c, err := a.VerifyToken(tok); err == nil {
			return c, true
		}
	}
	if q := r.URL.Query().Get("token"); q != "" {
		if c, err := a.VerifyToken(q); err == nil {
			return c, true
		}
	}
	if ck, err := r.Cookie(sessionCookieName); err == nil && ck.Value != "" {
		if c, err := a.VerifyToken(ck.Value); err == nil {
			return c, true
		}
	}
	return UserClaims{}, false
}
