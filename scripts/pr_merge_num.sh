#!/bin/bash
set -uo pipefail
TOKEN="$(cat /home/sandbox/.vault/github-personal-access-token-235203/password)"
OWNER="MohamedRaslan"; REPO="MohamedRaslan.github.io"
H=(-H "Authorization: Bearer ${TOKEN}" -H "Accept: application/vnd.github+json")
NUM="${1:-8}"

echo "== PR $NUM state:"
curl -s "${H[@]}" "https://api.github.com/repos/$OWNER/$REPO/pulls/$NUM" | jq -c '{state, mergeable, mergeable_state}'
echo "== checks:"
HEAD=$(curl -s "${H[@]}" "https://api.github.com/repos/$OWNER/$REPO/pulls/$NUM" | jq -r '.head.sha')
for i in $(seq 1 20); do
  out=$(curl -s "${H[@]}" "https://api.github.com/repos/$OWNER/$REPO/commits/$HEAD/check-runs" | jq -r '.check_runs[] | "\(.name)=\(.status)/\(.conclusion // "-")"' | tr '\n' ' ')
  echo "[$i] $out"
  case "$out" in
    *"=completed/success"*) break ;;
  esac
  sleep 10
done
echo "== merge:"
curl -s -X PUT "${H[@]}" "https://api.github.com/repos/$OWNER/$REPO/pulls/$NUM/merge" -d '{"merge_method":"squash","commit_title":"The arm is the tester: reach, inspect, mark, return"}' | jq -c '{merged, message}'
SHA=$(curl -s "${H[@]}" "https://api.github.com/repos/$OWNER/$REPO/commits/main" | jq -r '.sha[0:7]')
echo "main head $SHA"
for i in $(seq 1 25); do
  line=$(curl -s "${H[@]}" "https://api.github.com/repos/$OWNER/$REPO/actions/runs?per_page=6" | jq -r --arg sha "$SHA" '.workflow_runs[] | select(.head_sha|startswith($sha)) | "\(.id) \(.status) \(.conclusion // "-")"' | head -1)
  echo "[$i] ${line:-no run yet}"
  case "$line" in
    *"completed success"*) break ;;
    *"completed cancelled"*) curl -s -X POST "${H[@]}" "https://api.github.com/repos/$OWNER/$REPO/actions/runs/$(echo $line | awk '{print $1}')/rerun" >/dev/null; echo "re-ran" ;;
    *"completed failure"*) break ;;
  esac
  sleep 10
done
echo "== live:"
curl -s -o /dev/null -w 'home %{http_code}\n' https://mohamedraslan.github.io/
