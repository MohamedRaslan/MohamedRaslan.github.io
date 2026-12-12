#!/bin/bash
TOKEN="$(cat /home/sandbox/.vault/github-personal-access-token-235203/password)"
OWNER="MohamedRaslan"
REPO="MohamedRaslan.github.io"
echo "== pages settings"
curl -s -H "Authorization: Bearer ${TOKEN}" -H "Accept: application/vnd.github+json" \
  "https://api.github.com/repos/$OWNER/$REPO/pages" | jq -c '{html_url, status, source, build_type, protected_domain_state, https_certificate}'
echo "== latest build"
curl -s -H "Authorization: Bearer ${TOKEN}" -H "Accept: application/vnd.github+json" \
  "https://api.github.com/repos/$OWNER/$REPO/pages/builds/latest" | jq -c '{status, error, updated_at}'
echo "== poll live"
for i in $(seq 1 20); do
  code=$(curl -s -o /tmp/live.html -w '%{http_code}' "https://mohamedraslan.github.io/")
  echo "attempt $i -> $code"
  if [ "$code" = "200" ]; then break; fi
  sleep 6
done
head -c 300 /tmp/live.html
