#!/bin/bash
set -uo pipefail
TOKEN="$(cat /home/sandbox/.vault/github-personal-access-token-235203/password)"
OWNER="MohamedRaslan"; REPO="MohamedRaslan.github.io"
H=(-H "Authorization: Bearer ${TOKEN}" -H "Accept: application/vnd.github+json")
SHA="${1:-acdd6a9}"

RUN=$(curl -s "${H[@]}" "https://api.github.com/repos/$OWNER/$REPO/actions/runs?per_page=20" | jq -r --arg sha "$SHA" '.workflow_runs[] | select(.head_sha|startswith($sha)) | "\(.id) \(.status) \(.conclusion)"' | head -1)
echo "run for $SHA: $RUN"
ID=$(echo "$RUN" | awk '{print $1}')
curl -s -X POST "${H[@]}" "https://api.github.com/repos/$OWNER/$REPO/actions/runs/$ID/rerun" | head -c 200; echo

for i in $(seq 1 30); do
  line=$(curl -s "${H[@]}" "https://api.github.com/repos/$OWNER/$REPO/actions/runs/$ID" | jq -r '"\(.status) \(.conclusion // "-")"')
  echo "[$i] $line"
  case "$line" in
    "completed success") break ;;
    "completed "*) break ;;
  esac
  sleep 10
done

echo "== live markers:"
curl -s https://mohamedraslan.github.io/ | grep -o "Run the suite\|Simulate Bug Catch" | head -2
for p in / /projects/ /cv/; do echo "$p -> $(curl -s -o /dev/null -w '%{http_code}' https://mohamedraslan.github.io$p)"; done
