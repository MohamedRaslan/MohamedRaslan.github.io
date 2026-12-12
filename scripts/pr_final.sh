#!/bin/bash
set -uo pipefail
TOKEN="$(cat /home/sandbox/.vault/github-personal-access-token-235203/password)"
OWNER="MohamedRaslan"; REPO="MohamedRaslan.github.io"
H=(-H "Authorization: Bearer ${TOKEN}" -H "Accept: application/vnd.github+json")
BRANCH="portfolio-next"
TITLE="One-page home with four games, CV section, and the automatic companion stage"

BODY=$(cat <<'EOF'
One branch, one PR, all of it together.

- Nav is Home and CV only; the Projects tab is gone and /projects/ still serves, unlinked.
- Home carries a CV section (role, ISTQB line, profile paragraph, three roles with dates, link to the full /cv/ page). /cv/ itself is unchanged.
- The Reduce Motion toggle is removed; the site honours prefers-reduced-motion on its own.
- Four playable games on the home page, one component each: Bug Hunt, Flaky or Real?, Boundary Breaker, Assert It. Each scores the visitor's own session and nothing else.
- The stage runs on its own again, with no control. The sprite swap never shows both sprites at once, the cards sit in fixed cells, and document height is identical in every state at 1280, 1440 and 1920.
- The companions lean toward the pointer with eased, capped translation. With prefers-reduced-motion set there is no cycling and no gaze.
EOF
)

PR=$(curl -s -X POST "${H[@]}" "https://api.github.com/repos/$OWNER/$REPO/pulls" -d "$(jq -nc --arg t "$TITLE" --arg h "$BRANCH" --arg b "$BODY" '{title:$t, head:$h, base:"main", body:$b}')")
NUM=$(echo "$PR" | jq -r '.number')
echo "PR #$NUM $(echo "$PR" | jq -r '.html_url')"
HEAD_SHA=$(echo "$PR" | jq -r '.head.sha')
for i in $(seq 1 25); do
  out=$(curl -s "${H[@]}" "https://api.github.com/repos/$OWNER/$REPO/commits/$HEAD_SHA/check-runs" | jq -r '.check_runs[] | "\(.name)=\(.status)/\(.conclusion // "-")"' | tr '\n' ' ')
  echo "[$i] $out"
  case "$out" in *"build=completed/success"*) break ;; esac
  sleep 10
done
echo "merge: $(curl -s -X PUT "${H[@]}" "https://api.github.com/repos/$OWNER/$REPO/pulls/$NUM/merge" -d "$(jq -nc --arg t "$TITLE" '{merge_method:"squash", commit_title:$t}')" | jq -c '{merged, message}')"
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
echo "live: home $(curl -s -o /dev/null -w '%{http_code}' https://mohamedraslan.github.io/) cv $(curl -s -o /dev/null -w '%{http_code}' https://mohamedraslan.github.io/cv/) projects $(curl -s -o /dev/null -w '%{http_code}' https://mohamedraslan.github.io/projects/)"
echo "open PRs: $(curl -s "${H[@]}" "https://api.github.com/repos/$OWNER/$REPO/pulls?state=open" | jq -r 'length')"
