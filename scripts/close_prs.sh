#!/bin/bash
set -uo pipefail
export GIT_TERMINAL_PROMPT=0
TOKEN="$(cat /home/sandbox/.vault/github-personal-access-token-235203/password)"
OWNER="MohamedRaslan"; REPO="MohamedRaslan.github.io"
CLEAN="https://github.com/$OWNER/$REPO.git"
WITHTOK="https://x-access-token:${TOKEN}@github.com/$OWNER/$REPO.git"
H=(-H "Authorization: Bearer ${TOKEN}" -H "Accept: application/vnd.github+json")

echo "== open PRs:"
curl -s "${H[@]}" "https://api.github.com/repos/$OWNER/$REPO/pulls?state=open&per_page=50" | jq -r '.[] | "\(.number) \(.title) [\(.head.ref)]"'

for n in $(curl -s "${H[@]}" "https://api.github.com/repos/$OWNER/$REPO/pulls?state=open&per_page=50" | jq -r '.[].number'); do
  out=$(curl -s -X PATCH "${H[@]}" "https://api.github.com/repos/$OWNER/$REPO/pulls/$n" -d '{"state":"closed"}')
  echo "closed #$n -> $(echo "$out" | jq -r '.state')"
done

echo "== open PRs after:"
curl -s "${H[@]}" "https://api.github.com/repos/$OWNER/$REPO/pulls?state=open&per_page=50" | jq -r 'if length == 0 then "none" else .[] | "\(.number) \(.title)" end'

cd /downloads/portfolio
git fetch origin -q
git checkout -q main
git reset -q --hard origin/main
git checkout -q -B portfolio-next
git remote set-url origin "$WITHTOK"
git push -u origin portfolio-next 2>&1 | tail -2
git remote set-url origin "$CLEAN"
echo "== single working branch: portfolio-next at $(git rev-parse --short HEAD)"
