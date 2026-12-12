#!/bin/bash
set -euo pipefail
export GIT_TERMINAL_PROMPT=0
TOKEN="$(cat /home/sandbox/.vault/github-personal-access-token-235203/password)"
OWNER="MohamedRaslan"
REPO="MohamedRaslan.github.io"
CLEAN="https://github.com/$OWNER/$REPO.git"
WITHTOK="https://x-access-token:${TOKEN}@github.com/$OWNER/$REPO.git"
API="https://api.github.com"
H=(-H "Authorization: Bearer ${TOKEN}" -H "Accept: application/vnd.github+json")

cd /downloads/portfolio
git config user.name "Mohamed Raslan"
git config user.email "mohamedraslang@gmail.com"
git add -A
git commit -q -m "Deploy to Pages from main with a GitHub Actions workflow" || echo "nothing to commit"
echo "commit: $(git rev-parse HEAD)"
git remote set-url origin "$WITHTOK"
git push origin main 2>&1 | tail -1
git remote set-url origin "$CLEAN"

echo "== switch Pages source to Actions"
curl -s -X PUT "${H[@]}" "$API/repos/$OWNER/$REPO/pages" -d '{"build_type":"workflow"}' -o /tmp/pages2.json -w 'PUT -> %{http_code}\n'
jq -c '{html_url, status, build_type, source}' /tmp/pages2.json || head -c 300 /tmp/pages2.json

echo "== waiting for the workflow run"
sleep 8
for i in $(seq 1 14); do
  curl -s "${H[@]}" "$API/repos/$OWNER/$REPO/actions/runs?per_page=1" -o /tmp/runs.json
  st=$(jq -r '.workflow_runs[0].status // "none"' /tmp/runs.json)
  cc=$(jq -r '.workflow_runs[0].conclusion // "-"' /tmp/runs.json)
  id=$(jq -r '.workflow_runs[0].id // "-"' /tmp/runs.json)
  echo "run $id: $st / $cc"
  if [ "$cc" != "-" ] && [ "$cc" != "null" ]; then break; fi
  sleep 6
done
jq -r '.workflow_runs[0] | "\(.name) #\(.run_number) \(.status) \(.conclusion) \(.html_url)"' /tmp/runs.json
