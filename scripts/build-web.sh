#!/usr/bin/env bash
set -euo pipefail

export PATH="/usr/local/bin:$HOME/.local/bin:$HOME/.local/npm-global/bin:$PATH"
export NPM_CONFIG_REGISTRY="${NPM_CONFIG_REGISTRY:-https://registry.npmmirror.com}"

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SRC_WEB="${REPO_ROOT}/web"
CACHE_WEB="${HOME}/.cache/openreins-build/web"
DEST_DIST="${REPO_ROOT}/internal/webui/dist"

mkdir -p "${CACHE_WEB}" "${DEST_DIST}"

# Sync source cleanly into native ext4 build dir (NEVER create node_modules on /mnt/e/)
rsync -a --delete --exclude node_modules --exclude dist "${SRC_WEB}/" "${CACHE_WEB}/"

cd "${CACHE_WEB}"
if [ ! -d node_modules ] || [ package.json -nt node_modules/.package-lock.json ] 2>/dev/null; then
  npm install --no-audit --no-fund
fi

./node_modules/.bin/tsc --noEmit
./node_modules/.bin/vite build

# Sync compiled dist back to Go embed directory
rsync -a --delete "${CACHE_WEB}/dist/" "${DEST_DIST}/"
echo "[build-web] built & synced $(ls -1 "${DEST_DIST}/assets" | wc -l) asset files to internal/webui/dist"
