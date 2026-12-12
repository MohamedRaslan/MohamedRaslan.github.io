#!/bin/bash
set -e
cd /downloads/portfolio
python3 -m http.server 4321 --directory /downloads/portfolio/dist >/tmp/server.log 2>&1 &
SPID=$!
sleep 1
for w in 1440 1024 768 390; do
  node scripts/shot.mjs http://127.0.0.1:4321/lab/ "/tmp/lab-$w.png" full "$w" 900
done
kill "$SPID" 2>/dev/null || true
wait "$SPID" 2>/dev/null || true
ls -la /tmp/lab-*.png
