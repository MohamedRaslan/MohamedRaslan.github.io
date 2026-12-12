#!/bin/bash
set -uo pipefail
TOKEN="$(cat /home/sandbox/.vault/github-personal-access-token-235203/password)"
OWNER="MohamedRaslan"; REPO="MohamedRaslan.github.io"
H=(-H "Authorization: Bearer ${TOKEN}" -H "Accept: application/vnd.github+json")

echo "== live nav links (home)"
curl -s https://mohamedraslan.github.io/ | grep -o 'href="/[a-z/]*"' | sort | uniq -c | sort -rn | head -12

echo "== live home: any blog/lab mention"
curl -s https://mohamedraslan.github.io/ | grep -ci 'blog\|/lab' || true

echo "== live /projects/ project titles"
curl -s https://mohamedraslan.github.io/projects/ | grep -o '<h3[^>]*>[^<]*' | sed 's/<[^>]*>//' | head -8
echo "-- project card count:"
curl -s https://mohamedraslan.github.io/projects/ | grep -c 'data-project-item'

echo "== live /blog/ body"
curl -s https://mohamedraslan.github.io/blog/ | grep -o '<title>[^<]*</title>'

echo "== branches"
curl -s "${H[@]}" "https://api.github.com/repos/$OWNER/$REPO/branches" | jq -r '.[] | "\(.name) \(.commit.sha[0:7])"'
echo "== default branch"
curl -s "${H[@]}" "https://api.github.com/repos/$OWNER/$REPO" | jq -r '.default_branch'
echo "== pages config"
curl -s "${H[@]}" "https://api.github.com/repos/$OWNER/$REPO/pages" | jq -c '{status, html_url, build_type, source}'
echo "== recent workflow runs"
curl -s "${H[@]}" "https://api.github.com/repos/$OWNER/$REPO/actions/runs?per_page=5" | jq -r '.workflow_runs[] | "\(.created_at) \(.name) \(.status) \(.conclusion) \(.head_sha[0:7])"'
echo "== cv page images"
ls -la /tmp/cvpage-*.png /tmp/cv-print.pdf 2>&1
