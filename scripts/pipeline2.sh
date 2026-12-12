#!/bin/bash
set -euo pipefail
TOKEN="$(cat /home/sandbox/.vault/github-personal-access-token-235203/password)"
OWNER="MohamedRaslan"
REPO="MohamedRaslan.github.io"
API="https://api.github.com"
H=(-H "Authorization: Bearer ${TOKEN}" -H "Accept: application/vnd.github+json")

echo "== deploy workflow runs"
curl -s "${H[@]}" "$API/repos/$OWNER/$REPO/actions/workflows/deploy.yml/runs?per_page=3" -o /tmp/druns.json
jq -r '.workflow_runs[] | "\(.run_number) \(.status) \(.conclusion) \(.head_sha[0:7]) \(.created_at)"' /tmp/druns.json

first=$(jq -r '.workflow_runs[0].id' /tmp/druns.json)
echo "== jobs of run $first"
curl -s "${H[@]}" "$API/repos/$OWNER/$REPO/actions/runs/$first/jobs" | jq -r '.jobs[] | "\(.name): \(.status) \(.conclusion)"'

echo "== pages state"
curl -s "${H[@]}" "$API/repos/$OWNER/$REPO/pages" | jq -c '{status, build_type, html_url, source}'
