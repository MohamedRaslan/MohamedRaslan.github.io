#!/bin/bash
BASE="https://mohamedraslan.github.io"
echo "== local hashes"
for f in mr-logo humanoid-happy drone-alert; do
  echo "$f $(sha256sum /downloads/portfolio/public/assets/$f.png | cut -d' ' -f1) $(stat -c%s /downloads/portfolio/public/assets/$f.png)"
done
echo "== waiting for the new build to serve"
for i in $(seq 1 24); do
  code=$(curl -s -o /tmp/live-logo.png -w '%{http_code}' "$BASE/assets/mr-logo.png")
  size=$(stat -c%s /tmp/live-logo.png)
  echo "attempt $i: $code size=$size"
  if [ "$code" = "200" ] && [ "$size" = "184929" ]; then echo "MATCH"; break; fi
  sleep 5
done
echo "== asset checks"
for p in /assets/mr-logo.png /assets/humanoid-happy.png /assets/drone-alert.png /assets/robotic-arm-cute.png; do
  curl -s -o /tmp/asset.bin -w "$p -> %{http_code} %{content_type} %{size_download}\n" "$BASE$p"
done
echo "== live hash vs local"
curl -s "$BASE/assets/mr-logo.png" -o /tmp/live-mr.png
sha256sum /tmp/live-mr.png /downloads/portfolio/public/assets/mr-logo.png
echo "== page still fine"
curl -s -o /dev/null -w "/ -> %{http_code}\n" "$BASE/"
curl -s -o /dev/null -w "/cv/ -> %{http_code}\n" "$BASE/cv/"
