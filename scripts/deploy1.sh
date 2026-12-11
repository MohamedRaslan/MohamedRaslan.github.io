#!/bin/bash
set -euo pipefail
export GIT_TERMINAL_PROMPT=0
TOKEN="$(cat /home/sandbox/.vault/github-personal-access-token-235203/password)"
OWNER="MohamedRaslan"
REPO="MohamedRaslan.github.io"
API="https://api.github.com"
AUTH=(-H "Authorization: Bearer ${TOKEN}" -H "Accept: application/vnd.github+json")

echo "== who am I"
curl -s "${AUTH[@]}" "$API/user" | jq -c '{login, name, email}'

echo "== does the repo exist"
code=$(curl -s -o /tmp/repo.json -w '%{http_code}' "${AUTH[@]}" "$API/repos/$OWNER/$REPO")
echo "GET repo -> $code"
if [ "$code" != "200" ]; then
  echo "== creating repo"
  curl -s -X POST "${AUTH[@]}" "$API/user/repos" \
    -d "{\"name\":\"$REPO\",\"description\":\"Personal site: test automation, projects, blog and CV\",\"homepage\":\"https://mohamedraslan.github.io/\",\"private\":false,\"has_issues\":true,\"has_wiki\":false}" \
    | jq -c '{full_name, private, html_url, default_branch}'
fi

cd /downloads/portfolio
if [ ! -d .git ]; then
  git init -q -b main
fi
cat > .gitignore <<'IGN'
node_modules/
dist/
.astro/
.DS_Store
IGN
git config user.name "Mohamed Raslan"
git config user.email "mohamedraslang@gmail.com"
git add -A
if git diff --cached --quiet; then echo "nothing to commit"; else
  git commit -q -m "Personal site: Astro build, projects, blog, CV and QA lab"
fi
git remote remove origin 2>/dev/null || true
git remote add origin "https://github.com/$OWNER/$REPO.git"
echo "== pushing main"
git -c http.extraHeader="AUTHORIZATION: bearer ${TOKEN}" push -u origin main 2>&1 | tail -3

echo "== building site branch payload"
rm -rf /tmp/site-branch
mkdir -p /tmp/site-branch
cp -a dist/. /tmp/site-branch/
touch /tmp/site-branch/.nojekyll
cd /tmp/site-branch
git init -q -b site
git config user.name "Mohamed Raslan"
git config user.email "mohamedraslang@gmail.com"
git add -A
git commit -q -m "Static build of the site (branch source for GitHub Pages)"
git remote add origin "https://github.com/$OWNER/$REPO.git"
echo "== pushing site"
git -c http.extraHeader="AUTHORIZATION: bearer ${TOKEN}" push -u origin site 2>&1 | tail -3

echo "== branches"
curl -s "${AUTH[@]}" "$API/repos/$OWNER/$REPO/branches" | jq -r '.[].name'
