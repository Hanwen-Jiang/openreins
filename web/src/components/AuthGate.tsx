import React, { useState } from "react";
import { KeyRound, ShieldCheck } from "lucide-react";
import { apiFetch } from "../lib/rpc";
import { Badge } from "./ui/badge-clean";
import { Button } from "./ui/button-clean";

interface Props {
  oauthProviders: string[];
  onAuthenticated: () => void;
}

export const AuthGate: React.FC<Props> = ({ oauthProviders, onAuthenticated }) => {
  const [accessKey, setAccessKey] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!accessKey.trim()) return;
    setLoading(true);
    setErr("");
    try {
      const res = await apiFetch<{ token: string }>("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ access_key: accessKey.trim() }),
      });
      if (res.token) {
        localStorage.setItem("reins_token", res.token);
      }
      onAuthenticated();
    } catch (ex: any) {
      setErr(ex.message || "Authentication failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: "grid", placeItems: "center", height: "100%", padding: 24 }}>
      <div className="card" style={{ width: "100%", maxWidth: 420, display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: 10,
              background: "var(--accent-soft)",
              color: "var(--accent)",
              display: "grid",
              placeItems: "center",
              flexShrink: 0,
            }}
          >
            <ShieldCheck size={20} />
          </div>
          <div>
            <div style={{ fontWeight: 650, fontSize: 16 }}>OpenReins Control Plane</div>
            <div style={{ fontSize: 12, color: "var(--muted)" }}>
              Zero-persistence encrypted relay for AI coding harnesses
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <label style={{ fontSize: 12, color: "var(--text-2)" }} htmlFor="reins-access-key">
            Access Key
          </label>
          <div style={{ display: "flex", gap: 8 }}>
            <input
              id="reins-access-key"
              className="input"
              type="password"
              autoFocus
              aria-label="Enter REINS_ACCESS_KEY"
              placeholder="Enter REINS_ACCESS_KEY"
              value={accessKey}
              onChange={(e) => setAccessKey(e.target.value)}
              style={{ flex: 1 }}
            />
            <Button
              variant="primary"
              type="submit"
              loading={loading}
              disabled={!accessKey.trim()}
              icon={<KeyRound size={14} />}
            >
              Sign in
            </Button>
          </div>
          {err && (
            <div>
              <Badge tone="danger">{err}</Badge>
            </div>
          )}
        </form>

        {oauthProviders.length > 0 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 8, paddingTop: 10, borderTop: "1px solid var(--line)" }}>
            <div style={{ fontSize: 11.5, color: "var(--muted)" }}>Or sign in with OAuth</div>
            <div style={{ display: "flex", gap: 8 }}>
              {oauthProviders.includes("github") && (
                <a className="btn" href="/api/auth/oauth/github/start" style={{ flex: 1, textDecoration: "none" }}>
                  GitHub
                </a>
              )}
              {oauthProviders.includes("google") && (
                <a className="btn" href="/api/auth/oauth/google/start" style={{ flex: 1, textDecoration: "none" }}>
                  Google
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
