#!/usr/bin/env bash
set -euo pipefail

export PATH="/usr/local/bin:$HOME/.local/bin:$HOME/.local/npm-global/bin:$PATH"
export NPM_CONFIG_REGISTRY="${NPM_CONFIG_REGISTRY:-https://registry.npmmirror.com}"

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SRC_HUB="${REPO_ROOT}/hub-cloudflare"
SRC_DIST="${REPO_ROOT}/internal/webui/dist"
CACHE_HUB="${HOME}/.cache/openreins-build/hub-cloudflare"
HO_ENV="${HOME}/.config/ho-pulse/.env"
REINS_SECRETS="${HOME}/.config/openreins/cloud-secrets.env"

if [[ -f "${HO_ENV}" ]]; then
  set -a
  # shellcheck disable=SC1090
  source "${HO_ENV}"
  set +a
fi

: "${CLOUDFLARE_API_TOKEN:?CLOUDFLARE_API_TOKEN missing}"
: "${CLOUDFLARE_ACCOUNT_ID:?CLOUDFLARE_ACCOUNT_ID missing}"

if [[ -z "${CLOUDFLARE_DNS_TOKEN:-}" ]] && command -v powershell.exe >/dev/null 2>&1; then
  CLOUDFLARE_DNS_TOKEN="$(powershell.exe -NoProfile -Command "[Environment]::GetEnvironmentVariable('CLOUDFLARE_DNS_TOKEN','User')" < /dev/null | tr -d '\r\n')"
fi

# Create or load cloud-secrets.env (0600, never printed)
mkdir -p "${HOME}/.config/openreins"
chmod 700 "${HOME}/.config/openreins"
if [[ ! -f "${REINS_SECRETS}" ]]; then
  python3 - <<'PY' > "${REINS_SECRETS}"
import secrets
print(f"REINS_ACCESS_KEY=reins_ak_{secrets.token_hex(24)}")
print(f"REINS_JWT_SECRET=reins_jwt_{secrets.token_hex(32)}")
PY
  chmod 600 "${REINS_SECRETS}"
fi
set -a
# shellcheck disable=SC1090
source "${REINS_SECRETS}"
set +a

# Sync hub-cloudflare + built webui assets into native ext4 cache
mkdir -p "${CACHE_HUB}"
rsync -a --delete --exclude node_modules --exclude .wrangler --exclude public --exclude worker-configuration.d.ts "${SRC_HUB}/" "${CACHE_HUB}/"
mkdir -p "${CACHE_HUB}/public"
rsync -a --delete "${SRC_DIST}/" "${CACHE_HUB}/public/"

cd "${CACHE_HUB}"
if [[ ! -d node_modules ]] || [[ package.json -nt node_modules/.package-lock.json ]] 2>/dev/null; then
  npm install --no-audit --no-fund
fi

# Ensure D1 database openreins-db exists and apply migration
DB_ID="$(python3 - <<'PY'
import json, os, urllib.request, urllib.error

tok = os.environ["CLOUDFLARE_API_TOKEN"]
acc = os.environ["CLOUDFLARE_ACCOUNT_ID"]

def cf(method, path, body=None):
    data = json.dumps(body).encode() if body is not None else None
    req = urllib.request.Request(
        f"https://api.cloudflare.com/client/v4{path}",
        data=data,
        headers={
            "Authorization": f"Bearer {tok}",
            "Content-Type": "application/json",
            "User-Agent": "OpenReins-Deploy/1.0",
        },
        method=method,
    )
    with urllib.request.urlopen(req, timeout=20) as r:
        return json.loads(r.read().decode())

dbs = cf("GET", f"/accounts/{acc}/d1/database?name=openreins-db").get("result") or []
found = next((d["uuid"] for d in dbs if d.get("name") == "openreins-db"), "")
if not found:
    created = cf("POST", f"/accounts/{acc}/d1/database", {"name": "openreins-db"})
    found = created["result"]["uuid"]
print(found)
PY
)"

if [[ -z "${DB_ID}" ]]; then
  echo "Failed to resolve D1 openreins-db UUID" >&2
  exit 1
fi

python3 - <<PY
from pathlib import Path
p = Path("wrangler.jsonc")
p.write_text(p.read_text().replace("__OPENREINS_DB_ID__", "${DB_ID}"))
PY

./node_modules/.bin/wrangler d1 execute openreins-db --remote --file=migrations/0001_init.sql --yes
./node_modules/.bin/wrangler types
./node_modules/.bin/tsc --noEmit

SECRETS_TMP="$(mktemp)"
trap 'rm -f "${SECRETS_TMP}"' EXIT
python3 - <<'PY' > "${SECRETS_TMP}"
import json, os
print(json.dumps({
    "REINS_ACCESS_KEY": os.environ["REINS_ACCESS_KEY"],
    "REINS_JWT_SECRET": os.environ["REINS_JWT_SECRET"],
}))
PY

./node_modules/.bin/wrangler deploy
./node_modules/.bin/wrangler secret bulk "${SECRETS_TMP}"

# Deploy Cloudflare Pages gateway with Service Binding HUB -> openreins-hub and bind reins.nsnzd.com
PAGES_DIR="${CACHE_HUB}/pages-gw"
rm -rf "${PAGES_DIR}"
mkdir -p "${PAGES_DIR}"
cat > "${PAGES_DIR}/_worker.js" <<'EOF'
export default {
  fetch(request, env) {
    return env.HUB.fetch(request);
  },
};
EOF
cp "${CACHE_HUB}/public/index.html" "${PAGES_DIR}/index.html"

PAGES_SUBDOMAIN="$(python3 - <<'PY'
import json, os, urllib.request, urllib.error

tok = os.environ["CLOUDFLARE_API_TOKEN"]
acc = os.environ["CLOUDFLARE_ACCOUNT_ID"]

def cf(method, path, body=None):
    data = json.dumps(body).encode() if body is not None else None
    req = urllib.request.Request(
        f"https://api.cloudflare.com/client/v4{path}",
        data=data,
        headers={
            "Authorization": f"Bearer {tok}",
            "Content-Type": "application/json",
            "User-Agent": "OpenReins-Deploy/1.0",
        },
        method=method,
    )
    try:
        with urllib.request.urlopen(req, timeout=20) as r:
            return r.status, json.loads(r.read().decode())
    except urllib.error.HTTPError as e:
        raw = e.read().decode("utf-8", "replace")
        try:
            return e.code, json.loads(raw)
        except Exception:
            return e.code, {"errors": [raw[:200]]}

binding_cfg = {
    "production": {"services": {"HUB": {"service": "openreins-hub", "environment": "production"}}},
    "preview": {"services": {"HUB": {"service": "openreins-hub", "environment": "production"}}},
}

st, proj = cf("GET", f"/accounts/{acc}/pages/projects/openreins")
if st == 404:
    st, proj = cf("POST", f"/accounts/{acc}/pages/projects", {
        "name": "openreins",
        "production_branch": "main",
        "deployment_configs": binding_cfg,
    })
else:
    cur_svc = (
        ((proj.get("result") or {}).get("deployment_configs") or {})
        .get("production", {})
        .get("services", {})
        .get("HUB", {})
        .get("service")
    )
    if cur_svc != "openreins-hub":
        st, proj = cf("PATCH", f"/accounts/{acc}/pages/projects/openreins", {
            "deployment_configs": binding_cfg,
        })
if st >= 400:
    raise SystemExit(f"Pages project setup failed ({st}): {proj.get('errors')}")
print(proj["result"]["subdomain"])
PY
)"

./node_modules/.bin/wrangler pages deploy "${PAGES_DIR}" --project-name openreins --branch main --commit-dirty=true

if [[ -n "${CLOUDFLARE_DNS_TOKEN:-}" ]]; then
  export PAGES_SUBDOMAIN
  export CLOUDFLARE_DNS_TOKEN
  python3 - <<'PY'
import json, os, time, urllib.request, urllib.error

acc = os.environ["CLOUDFLARE_ACCOUNT_ID"]
tok_main = os.environ["CLOUDFLARE_API_TOKEN"]
tok_dns = os.environ["CLOUDFLARE_DNS_TOKEN"]
sub = os.environ["PAGES_SUBDOMAIN"]
zone_id = "33f8f2a822103b48931e23bbfb20f809"
hostname = "reins.nsnzd.com"

def cf(tok, method, path, body=None):
    data = json.dumps(body).encode() if body is not None else None
    req = urllib.request.Request(
        f"https://api.cloudflare.com/client/v4{path}",
        data=data,
        headers={
            "Authorization": f"Bearer {tok}",
            "Content-Type": "application/json",
            "User-Agent": "OpenReins-Deploy/1.0",
        },
        method=method,
    )
    try:
        with urllib.request.urlopen(req, timeout=20) as r:
            return r.status, json.loads(r.read().decode())
    except urllib.error.HTTPError as e:
        raw = e.read().decode("utf-8", "replace")
        try:
            return e.code, json.loads(raw)
        except Exception:
            return e.code, {"errors": [raw[:200]]}

# 1. Upsert CNAME reins.nsnzd.com -> <pages_subdomain> (proxied=False for cross-account SSL validation)
st, recs = cf(tok_dns, "GET", f"/zones/{zone_id}/dns_records?name={hostname}")
existing = (recs.get("result") or []) if st == 200 else []
payload = {"type": "CNAME", "name": hostname, "content": sub, "ttl": 60, "proxied": False}
if existing:
    rid = existing[0]["id"]
    if existing[0].get("type") != "CNAME" or existing[0].get("content") != sub or existing[0].get("proxied") is not False:
        st_u, res_u = cf(tok_dns, "PUT", f"/zones/{zone_id}/dns_records/{rid}", payload)
        print("DNS updated:", st_u, sub)
    else:
        print("DNS already points to", sub)
else:
    st_c, res_c = cf(tok_dns, "POST", f"/zones/{zone_id}/dns_records", payload)
    print("DNS created:", st_c, sub)

# 2. Attach custom domain to Pages project openreins
st_d, doms = cf(tok_main, "GET", f"/accounts/{acc}/pages/projects/openreins/domains")
has_dom = any(d.get("name") == hostname for d in (doms.get("result") or []))
if not has_dom:
    st_add, res_add = cf(tok_main, "POST", f"/accounts/{acc}/pages/projects/openreins/domains", {"name": hostname})
    print("Pages domain added:", st_add)

# 3. Poll validation until active
for i in range(18):
    st_chk, d_res = cf(tok_main, "GET", f"/accounts/{acc}/pages/projects/openreins/domains/{hostname}")
    info = d_res.get("result") or {}
    status = info.get("status")
    val_status = (info.get("validation_data") or {}).get("status")
    print(f"domain check [{i+1}]: status={status} validation={val_status}")
    if status == "active":
        break
    cf(tok_main, "PATCH", f"/accounts/{acc}/pages/projects/openreins/domains/{hostname}", {})
    time.sleep(5)
PY
fi

echo "[deploy-cloud] verifying endpoints..."
curl -fsS "https://openreins-hub.root-60a.workers.dev/api/health" && echo ""
if curl -fsS "https://reins.nsnzd.com/api/health"; then
  echo ""
else
  echo "[deploy-cloud] custom domain TLS still propagating; check https://reins.nsnzd.com/api/health shortly."
fi
