#!/bin/bash
set -uo pipefail
export GIT_TERMINAL_PROMPT=0
TOKEN="$(cat /home/sandbox/.vault/github-personal-access-token-235203/password)"
OWNER="MohamedRaslan"; REPO="MohamedRaslan.github.io"
CLEAN="https://github.com/$OWNER/$REPO.git"
WITHTOK="https://x-access-token:${TOKEN}@github.com/$OWNER/$REPO.git"
MSG="${1:-Bug Hunt: a playable bug-hunting game on the home page}"

cd /downloads/portfolio
git add -A
git -c user.name="Mohamed Raslan" -c user.email="mohamedraslang@gmail.com" commit -q -m "$MSG" || echo "nothing to commit"
git remote set-url origin "$WITHTOK"
git push origin portfolio-next 2>&1 | tail -2
git remote set-url origin "$CLEAN"
echo "branch portfolio-next at $(git rev-parse --short HEAD)"
git log --oneline -3
