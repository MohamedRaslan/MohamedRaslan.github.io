#!/bin/bash
set -euo pipefail
export GIT_TERMINAL_PROMPT=0
TOKEN="$(cat /home/sandbox/.vault/github-personal-access-token-235203/password)"
OWNER="MohamedRaslan"
REPO="MohamedRaslan.github.io"
CLEAN="https://github.com/$OWNER/$REPO.git"
WITHTOK="https://x-access-token:${TOKEN}@github.com/$OWNER/$REPO.git"
API="https://api.github.com"
H=(-H "Authorization: Bearer ${TOKEN}" -H "Accept: application/vnd.github+json")

echo "== live check after the switch"
curl -s -o /tmp/live2.html -w "GET / -> %{http_code}\n" https://mohamedraslan.github.io/
grep -o '<title>[^<]*</title>' /tmp/live2.html | head -1
curl -s -o /dev/null -w "GET /cv/ -> %{http_code}\n" https://mohamedraslan.github.io/cv/

echo "== delete the site branch"
curl -s -X DELETE "${H[@]}" "$API/repos/$OWNER/$REPO/git/refs/heads/site" -o /tmp/del.json -w "DELETE site -> %{http_code}\n"
curl -s "${H[@]}" "$API/repos/$OWNER/$REPO/branches" | jq -r '.[].name'

echo "== fresh push to main"
cd /downloads/portfolio
python3 - <<'PY'
p = 'README.md'
s = open(p).read()
if 'Deployed by GitHub Actions' not in s:
    s = s.replace('## Deployment (not done)', '## Deployment')
    s = s.replace("""`.github/workflows/deploy.yml` deploys `dist/` to GitHub Pages with `withastro/action` and
`actions/deploy-pages` on push to `main`. The site is configured with
`site: 'https://mohamedraslan.github.io'`, so a user site at that URL works as-is.""",
"""Deployed by GitHub Actions: `.github/workflows/deploy.yml` builds the site with `withastro/action` and
publishes it with `actions/deploy-pages` on every push to `main`. Pages serves from the Actions
workflow, not from a branch, so the built output is not stored in the repository. The site is
configured with `site: 'https://mohamedraslan.github.io'`.""")
    open(p, 'w').write(s)
    print('README updated')
else:
    print('README already updated')
PY
git add -A
git commit -q -m "Document the Actions deployment" || echo "nothing to commit"
SHA=$(git rev-parse HEAD)
echo "commit: $SHA"
git remote set-url origin "$WITHTOK"
git push origin main 2>&1 | tail -1
git remote set-url origin "$CLEAN"

echo "== wait for the redeploy"
sleep 10
for i in $(seq 1 12); do
  curl -s "${H[@]}" "$API/repos/$OWNER/$REPO/actions/workflows/deploy.yml/runs?per_page=1" -o /tmp/dr.json
  st=$(jq -r '.workflow_runs[0].status' /tmp/dr.json)
  cc=$(jq -r '.workflow_runs[0].conclusion' /tmp/dr.json)
  hs=$(jq -r '.workflow_runs[0].head_sha[0:7]' /tmp/dr.json)
  echo "run for $hs: $st / $cc"
  if [ "$cc" != "null" ]; then break; fi
  sleep 6
done
echo "expected sha: ${SHA:0:7}"
