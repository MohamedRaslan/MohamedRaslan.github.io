#!/bin/bash
set -euo pipefail
export GIT_TERMINAL_PROMPT=0
TOKEN="$(cat /home/sandbox/.vault/github-personal-access-token-235203/password)"
OWNER="MohamedRaslan"
REPO="MohamedRaslan.github.io"
CLEAN="https://github.com/$OWNER/$REPO.git"
WITHTOK="https://x-access-token:${TOKEN}@github.com/$OWNER/$REPO.git"

cd /tmp/site-branch
git remote set-url origin "$WITHTOK"
git push -f origin site 2>&1 | tail -2
git remote set-url origin "$CLEAN"

echo "== branches"
curl -s -H "Authorization: Bearer ${TOKEN}" -H "Accept: application/vnd.github+json" \
  "https://api.github.com/repos/$OWNER/$REPO/branches" \
  | jq -r '.[] | "\(.name) \(.commit.sha)"'
