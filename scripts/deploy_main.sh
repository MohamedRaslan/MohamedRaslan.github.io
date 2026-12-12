#!/bin/bash
set -euo pipefail
export GIT_TERMINAL_PROMPT=0
TOKEN="$(cat /home/sandbox/.vault/github-personal-access-token-235203/password)"
OWNER="MohamedRaslan"
REPO="MohamedRaslan.github.io"
CLEAN="https://github.com/$OWNER/$REPO.git"
WITHTOK="https://x-access-token:${TOKEN}@github.com/$OWNER/$REPO.git"

cd /downloads/portfolio
git add -A
git -c user.name="Mohamed Raslan" -c user.email="mohamedraslang@gmail.com" \
  commit -q -m "Hide Blog and Lab, complete the printed CV, refine the lab layout

- Header nav, mobile drawer, footer and in-page links now point only at Home,
  Projects and CV; the Blog and Lab routes are parked under src/pages/_parked
  and are no longer built.
- Home drops the latest-writing strip, 404 offers CV instead of Blog.
- rss.xml now feeds the project case studies; sitemap lists only live pages.
- Print stylesheet renders the CV as one readable column, header first, with
  sections reordered for a recruiter-ready PDF.
- Lab snippets scroll horizontally and the boundary explorer no longer cramps.
- Hero stage: every sprite lives in a fixed-size slot from the rigging table and
  both sprites of a pair are always in the DOM, absolutely positioned and
  object-fit contain, so the swap is opacity plus a y settle only. The cards sit
  in fixed cells with a fixed height and a no-wrap pill, and the arm swings on an
  inner rotor inside a fixed slot. Nothing in the stage can change size.
- Stage composition: cards sit inside the rounded bounds at every width and the
  arm can no longer cover card text; a compact layout takes over under 720px.
- CV: contact strip is email, LinkedIn and GitHub (phone removed), headline is
  the role alone with the ISTQB credentials on their own line."
SHA="$(git rev-parse --short HEAD)"
echo "== pushed sha $SHA"

git remote set-url origin "$WITHTOK"
git push origin main 2>&1 | tail -2
git remote set-url origin "$CLEAN"

echo "== workflow runs"
for i in $(seq 1 40); do
  curl -s -H "Authorization: Bearer ${TOKEN}" -H "Accept: application/vnd.github+json" \
    "https://api.github.com/repos/$OWNER/$REPO/actions/runs?per_page=3" > /tmp/runs.json
  line=$(jq -r --arg sha "$SHA" '.workflow_runs[] | select(.head_sha|startswith($sha)) | "\(.name) \(.status) \(.conclusion // "-") \(.head_sha[0:7])"' /tmp/runs.json | head -1)
  echo "[$i] ${line:-no run yet}"
  case "$line" in
    *" completed success"*) break ;;
    *" completed "*) echo "!! deploy did not succeed"; break ;;
  esac
  sleep 10
done

echo "== live checks"
for p in / /projects/ /cv/ /blog/ /lab/ /rss.xml /sitemap.xml; do
  code=$(curl -s -o /dev/null -w '%{http_code}' "https://mohamedraslan.github.io$p")
  echo "$p -> $code"
done
echo "== live nav"
curl -s https://mohamedraslan.github.io/ | rg -o 'class="nav-link"[^>]*>[A-Za-z]+' | head -6
echo "== live home blog refs"
curl -s https://mohamedraslan.github.io/ | rg -c -i 'href="/(blog|lab)' || echo "none"
