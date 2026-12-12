#!/bin/bash
set -uo pipefail
TOKEN="$(cat /home/sandbox/.vault/github-personal-access-token-235203/password)"
OWNER="MohamedRaslan"; REPO="MohamedRaslan.github.io"
H=(-H "Authorization: Bearer ${TOKEN}" -H "Accept: application/vnd.github+json")

echo "== PR 5 checks:"
curl -s "${H[@]}" "https://api.github.com/repos/$OWNER/$REPO/pulls/5" | jq -c '{state, mergeable, mergeable_state}'

echo "== merge:"
curl -s -X PUT "${H[@]}" "https://api.github.com/repos/$OWNER/$REPO/pulls/5/merge" \
  -d '{"merge_method":"squash","commit_title":"Stage stillness, one-shot run, CV contact strip"}' \
  | jq -c '{merged, message, sha}'

echo "== main head:"
curl -s "${H[@]}" "https://api.github.com/repos/$OWNER/$REPO/commits/main" | jq -r '.sha[0:7] + " " + .commit.message' | head -2

SHA=$(curl -s "${H[@]}" "https://api.github.com/repos/$OWNER/$REPO/commits/main" | jq -r '.sha[0:7]')
echo "== waiting for the deploy run of $SHA"
for i in $(seq 1 30); do
  line=$(curl -s "${H[@]}" "https://api.github.com/repos/$OWNER/$REPO/actions/runs?per_page=5" | jq -r --arg sha "$SHA" '.workflow_runs[] | select(.head_sha|startswith($sha)) | "\(.name) \(.status) \(.conclusion // "-")"' | head -1)
  echo "[$i] ${line:-no run yet}"
  case "$line" in
    *"completed success"*) break ;;
    *"completed "*) break ;;
  esac
  sleep 10
done

echo "== live checks:"
for p in / /projects/ /cv/ /blog/; do
  code=$(curl -s -o /dev/null -w '%{http_code}' "https://mohamedraslan.github.io$p")
  echo "$p -> $code"
done
echo "== live stage script has no auto-cycle:"
curl -s https://mohamedraslan.github.io/ | grep -o "Run the suite" | head -2
curl -s https://mohamedraslan.github.io/_astro/*.js 2>/dev/null | grep -c "setTimeout(() => advance" || true
