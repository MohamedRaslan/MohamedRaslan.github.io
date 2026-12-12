#!/bin/bash
set -euo pipefail
export GIT_TERMINAL_PROMPT=0
TOKEN="$(cat /home/sandbox/.vault/github-personal-access-token-235203/password)"
OWNER="MohamedRaslan"
REPO="MohamedRaslan.github.io"
CLEAN="https://github.com/$OWNER/$REPO.git"
WITHTOK="https://x-access-token:${TOKEN}@github.com/$OWNER/$REPO.git"

cd /downloads/portfolio
git config user.name "Mohamed Raslan"
git config user.email "mohamedraslang@gmail.com"
git add -A
git commit -q -m "Use the real cel-shaded companion sprites (transparent, contained in their display boxes)" || echo "nothing to commit"
MAIN_SHA=$(git rev-parse HEAD)
echo "main commit: $MAIN_SHA"
git remote set-url origin "$WITHTOK"
git push origin main 2>&1 | tail -1
git remote set-url origin "$CLEAN"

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
git commit -q -m "Static build: real companion sprites"
SITE_SHA=$(git rev-parse HEAD)
echo "site commit: $SITE_SHA"
git remote add origin "$WITHTOK"
git push -u origin site 2>&1 | tail -1
git remote set-url origin "$CLEAN"

echo "== branches"
curl -s -H "Authorization: Bearer ${TOKEN}" -H "Accept: application/vnd.github+json" \
  "https://api.github.com/repos/$OWNER/$REPO/branches" \
  | jq -r '.[] | "\(.name) \(.commit.sha)"'
