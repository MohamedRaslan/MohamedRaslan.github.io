#!/bin/bash
set -euo pipefail
export GIT_TERMINAL_PROMPT=0
TOKEN="$(cat /home/sandbox/.vault/github-personal-access-token-235203/password)"
OWNER="MohamedRaslan"
REPO="MohamedRaslan.github.io"
CLEAN="https://github.com/$OWNER/$REPO.git"
WITHTOK="https://x-access-token:${TOKEN}@github.com/$OWNER/$REPO.git"

echo "== push main"
cd /downloads/portfolio
git remote set-url origin "$WITHTOK"
git push -u origin main 2>&1 | tail -2
git remote set-url origin "$CLEAN"

echo "== push site"
cd /tmp/site-branch
git remote set-url origin "$WITHTOK" 2>/dev/null || git remote add origin "$WITHTOK"
git push -u origin site 2>&1 | tail -2
git remote set-url origin "$CLEAN"

echo "== branches"
curl -s -H "Authorization: Bearer ${TOKEN}" -H "Accept: application/vnd.github+json" \
  "https://api.github.com/repos/$OWNER/$REPO/branches" | jq -r '.[].name'

echo "== pages config"
code=$(curl -s -o /tmp/pages.json -w '%{http_code}' -X POST \
  -H "Authorization: Bearer ${TOKEN}" -H "Accept: application/vnd.github+json" \
  "https://api.github.com/repos/$OWNER/$REPO/pages" \
  -d '{"source":{"branch":"site","path":"/"}}')
echo "POST pages -> $code"
if [ "$code" != "201" ]; then
  code2=$(curl -s -o /tmp/pages.json -w '%{http_code}' -X PUT \
    -H "Authorization: Bearer ${TOKEN}" -H "Accept: application/vnd.github+json" \
    "https://api.github.com/repos/$OWNER/$REPO/pages" \
    -d '{"source":{"branch":"site","path":"/"}}')
  echo "PUT pages -> $code2"
fi
jq -c '{html_url, status, source, build_type}' /tmp/pages.json 2>/dev/null || cat /tmp/pages.json
