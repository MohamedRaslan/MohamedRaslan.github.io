#!/bin/bash
set -e
ffmpeg -y -i /downloads/site-walkthrough.mp4 -vf "fps=1/6,scale=400:-1,tile=5x3" -frames:v 1 /tmp/final-sheet.png >/dev/null 2>&1
for t in 0.1 62 70 78 86; do
  ffmpeg -y -ss "$t" -i /downloads/site-walkthrough.mp4 -frames:v 1 "/tmp/final-$t.png" >/dev/null 2>&1
done
ls -la /tmp/final-sheet.png /tmp/final-*.png
