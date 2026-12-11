#!/bin/bash
set -e
cd /downloads/portfolio
python3 scripts/patch4.py
npm run build 2>&1 | tail -2
python3 -m http.server 4321 --directory /downloads/portfolio/dist >/tmp/server.log 2>&1 &
SPID=$!
sleep 1
node scripts/record.mjs
kill "$SPID" 2>/dev/null || true
wait "$SPID" 2>/dev/null || true
ls -la /tmp/rec/
