#!/bin/bash
set -uo pipefail
export GIT_TERMINAL_PROMPT=0
TOKEN="$(cat /home/sandbox/.vault/github-personal-access-token-235203/password)"
OWNER="MohamedRaslan"; REPO="MohamedRaslan.github.io"
CLEAN="https://github.com/$OWNER/$REPO.git"
WITHTOK="https://x-access-token:${TOKEN}@github.com/$OWNER/$REPO.git"
H=(-H "Authorization: Bearer ${TOKEN}" -H "Accept: application/vnd.github+json")
BRANCH="${1:-arm-tester-choreography}"
TITLE="${2:-The arm is the tester: reach, inspect, mark, return}"
BODY="${3:-Nothing loops while idle. One press runs the suite once and the arm does the work: it reaches the card, inspects it, stamps the result and returns to rest. The drone and the humanoid react to what the arm found.}"

cd /downloads/portfolio
git checkout -q main 2>/dev/null || true
git branch -f "$BRANCH" HEAD
git checkout -q "$BRANCH"
git add -A
git -c user.name="Mohamed Raslan" -c user.email="mohamedraslang@gmail.com" commit -q -m "$TITLE"
git remote set-url origin "$WITHTOK"
git push -u origin "$BRANCH" 2>&1 | tail -2
git remote set-url origin "$CLEAN"

PR=$(curl -s -X POST "${H[@]}" "https://api.github.com/repos/$OWNER/$REPO/pulls" -d "{\"title\":\"$TITLE\",\"head\":\"$BRANCH\",\"base\":\"main\",\"body\":\"$BODY\"}")
NUM=$(echo "$PR" | jq -r '.number')
echo "PR #$NUM $(echo "$PR" | jq -r '.html_url')"
sleep 3
echo "merge: $(curl -s -X PUT "${H[@]}" "https://api.github.com/repos/$OWNER/$REPO/pulls/$NUM/merge" -d '{"merge_method":"squash","commit_title":"'"$TITLE"'"}' | jq -c '{merged, message}')"

SHA=$(curl -s "${H[@]}" "https://api.github.com/repos/$OWNER/$REPO/commits/main" | jq -r '.sha[0:7]')
echo "main head $SHA"
for i in $(seq 1 25); do
  line=$(curl -s "${H[@]}" "https://api.github.com/repos/$OWNER/$REPO/actions/runs?per_page=6" | jq -r --arg sha "$SHA" '.workflow_runs[] | select(.head_sha|startswith($sha)) | "\(.id) \(.status) \(.conclusion // "-")"' | head -1)
  echo "[$i] ${line:-no run yet}"
  case "$line" in
    *"completed success"*) break ;;
    *"completed cancelled"*) echo "rerunning"; curl -s -X POST "${H[@]}" "https://api.github.com/repos/$OWNER/$REPO/actions/runs/$(echo $line | awk '{print $1}')/rerun" >/dev/null ;;
    *"completed failure"*) break ;;
  esac
  sleep 10
done
echo "live: $(curl -s -o /dev/null -w '%{http_code}' https://mohamedraslan.github.io/)"
