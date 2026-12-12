#!/bin/bash
set -euo pipefail
export GIT_TERMINAL_PROMPT=0
TOKEN="$(cat /home/sandbox/.vault/github-personal-access-token-235203/password)"
OWNER="MohamedRaslan"
REPO="MohamedRaslan.github.io"
CLEAN="https://github.com/$OWNER/$REPO.git"
WITHTOK="https://x-access-token:${TOKEN}@github.com/$OWNER/$REPO.git"

cd /downloads/portfolio
npm run build 2>&1 | tail -2

rm -rf /tmp/site-branch
mkdir -p /tmp/site-branch
cp -a dist/. /tmp/site-branch/
touch /tmp/site-branch/.nojekyll
cd /tmp/site-branch
git init -q -b site
git config user.name "Mohamed Raslan"
git config user.email "mohamedraslang@gmail.com"
git add -A
git commit -q -m "Static build of the site (branch source for GitHub Pages)"
git remote add origin "$WITHTOK"
echo "== push site"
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
jq -c '{html_url, status, source, build_type}' /tmp/pages.json 2>/dev/null || head -c 400 /tmp/pages.json
