#!/bin/bash
set -e
cd /downloads/portfolio
python3 -m http.server 4321 --directory dist >/tmp/server.log 2>&1 &
SPID=$!
sleep 1
node scripts/shot.mjs http://127.0.0.1:4321/lab/ /downloads/lab-1440.png full 1440 900
node scripts/shot.mjs http://127.0.0.1:4321/lab/ /downloads/lab-390.png full 390 844
kill "$SPID" 2>/dev/null || true
wait "$SPID" 2>/dev/null || true
ls -la /downloads/lab-*.png
