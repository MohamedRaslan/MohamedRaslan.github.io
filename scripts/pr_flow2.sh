#!/bin/bash
set -uo pipefail
export GIT_TERMINAL_PROMPT=0
TOKEN="$(cat /home/sandbox/.vault/github-personal-access-token-235203/password)"
OWNER="MohamedRaslan"; REPO="MohamedRaslan.github.io"
CLEAN="https://github.com/$OWNER/$REPO.git"
WITHTOK="https://x-access-token:${TOKEN}@github.com/$OWNER/$REPO.git"
H=(-H "Authorization: Bearer ${TOKEN}" -H "Accept: application/vnd.github+json")
BRANCH="one-page-nav-cv-section"
TITLE="One-page nav, home CV section, arm contact, reduce-motion toggle removed"
BODY="Nav is Home and CV only; the projects tab is gone and /projects/ stays alive unlinked. Home carries a CV section. The Reduce Motion toggle is removed and the site honours prefers-reduced-motion on its own. The arm now travels to the card and the result lands on contact."

cd /downloads/portfolio
git stash -q -u
git fetch origin -q
git checkout -q main
git reset -q --hard origin/main
git checkout -q -B "$BRANCH"
git stash pop -q || true
git add -A
git -c user.name="Mohamed Raslan" -c user.email="mohamedraslang@gmail.com" commit -q -m "$TITLE"
git remote set-url origin "$WITHTOK"
git push -u origin "$BRANCH" 2>&1 | tail -2
git remote set-url origin "$CLEAN"

PR=$(curl -s -X POST "${H[@]}" "https://api.github.com/repos/$OWNER/$REPO/pulls" -d "{\"title\":\"$TITLE\",\"head\":\"$BRANCH\",\"base\":\"main\",\"body\":\"$BODY\"}")
NUM=$(echo "$PR" | jq -r '.number')
echo "PR #$NUM $(echo "$PR" | jq -r '.html_url')"

HEAD_SHA=$(echo "$PR" | jq -r '.head.sha')
for i in $(seq 1 25); do
  out=$(curl -s "${H[@]}" "https://api.github.com/repos/$OWNER/$REPO/commits/$HEAD_SHA/check-runs" | jq -r '.check_runs[] | "\(.name)=\(.status)/\(.conclusion // "-")"' | tr '\n' ' ')
  echo "[$i] $out"
  case "$out" in *"build=completed/success"*) break ;; esac
  sleep 10
done
echo "merge: $(curl -s -X PUT "${H[@]}" "https://api.github.com/repos/$OWNER/$REPO/pulls/$NUM/merge" -d '{"merge_method":"squash","commit_title":"'"$TITLE"'"}' | jq -c '{merged, message}')"

SHA=$(curl -s "${H[@]}" "https://api.github.com/repos/$OWNER/$REPO/commits/main" | jq -r '.sha[0:7]')
echo "main head $SHA"
for i in $(seq 1 25); do
  line=$(curl -s "${H[@]}" "https://api.github.com/repos/$OWNER/$REPO/actions/runs?per_page=8" | jq -r --arg sha "$SHA" '.workflow_runs[] | select(.name=="Deploy to GitHub Pages") | select(.head_sha|startswith($sha)) | "\(.id) \(.status) \(.conclusion // "-")"' | head -1)
  echo "[$i] ${line:-no run yet}"
  case "$line" in
    *"completed success"*) break ;;
    *"completed cancelled"*) curl -s -X POST "${H[@]}" "https://api.github.com/repos/$OWNER/$REPO/actions/runs/$(echo $line | awk '{print $1}')/rerun" >/dev/null; echo rerun ;;
    *"completed failure"*) break ;;
  esac
  sleep 10
done
echo "live: home $(curl -s -o /dev/null -w '%{http_code}' https://mohamedraslan.github.io/) projects $(curl -s -o /dev/null -w '%{http_code}' https://mohamedraslan.github.io/projects/) cv $(curl -s -o /dev/null -w '%{http_code}' https://mohamedraslan.github.io/cv/)"
