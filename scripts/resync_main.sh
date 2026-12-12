#!/bin/bash
set -uo pipefail
export GIT_TERMINAL_PROMPT=0
TOKEN="$(cat /home/sandbox/.vault/github-personal-access-token-235203/password)"
OWNER="MohamedRaslan"; REPO="MohamedRaslan.github.io"
CLEAN="https://github.com/$OWNER/$REPO.git"
WITHTOK="https://x-access-token:${TOKEN}@github.com/$OWNER/$REPO.git"

cd /downloads/portfolio
git remote set-url origin "$WITHTOK"
git fetch origin main -q
echo "== remote commits we do not have:"
git log --oneline HEAD..origin/main | head -10
echo "== local commits remote does not have:"
git log --oneline origin/main..HEAD | head -10
git -c user.name="Mohamed Raslan" -c user.email="mohamedraslang@gmail.com" rebase origin/main 2>&1 | tail -6
echo "== after rebase:"
git log --oneline -3
git push origin main 2>&1 | tail -3
git remote set-url origin "$CLEAN"
echo "== worktree:"
git status --short | head -5
