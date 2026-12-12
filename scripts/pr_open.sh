#!/bin/bash
set -uo pipefail
export GIT_TERMINAL_PROMPT=0
TOKEN="$(cat /home/sandbox/.vault/github-personal-access-token-235203/password)"
OWNER="MohamedRaslan"; REPO="MohamedRaslan.github.io"
CLEAN="https://github.com/$OWNER/$REPO.git"
WITHTOK="https://x-access-token:${TOKEN}@github.com/$OWNER/$REPO.git"
H=(-H "Authorization: Bearer ${TOKEN}" -H "Accept: application/vnd.github+json")
BRANCH="stage-stillness-and-cv"

cd /downloads/portfolio
echo "== protection on main:"
curl -s "${H[@]}" "https://api.github.com/repos/$OWNER/$REPO/branches/main/protection" | jq -c '{checks: .required_status_checks.contexts, reviews: .required_pull_request_reviews.required_approving_review_count, strict: .required_status_checks.strict, force: .allow_force_pushes.enabled, deletions: .allow_deletions.enabled}'
echo "== rulesets:"
curl -s "${H[@]}" "https://api.github.com/repos/$OWNER/$REPO/rulesets" | jq -c '.[] | {name, enforcement, target}'

git branch -f "$BRANCH" HEAD
git checkout -q "$BRANCH"
git remote set-url origin "$WITHTOK"
git push -u origin "$BRANCH" 2>&1 | tail -2
git remote set-url origin "$CLEAN"

echo "== open PR:"
curl -s -X POST "${H[@]}" "https://api.github.com/repos/$OWNER/$REPO/pulls" \
  -d "{\"title\":\"Stage stillness, one-shot run, CV contact strip\",\"head\":\"$BRANCH\",\"base\":\"main\",\"body\":\"No auto-cycle: the stage holds still until the control is pressed, one press runs the suite once and stops on the result. Page height is identical across states at 1280/1440/1920. CV contact strip is email, LinkedIn and GitHub with the phone removed, headline is the role alone.\"}" \
  | jq -c '{number, html_url, state, mergeable}'
