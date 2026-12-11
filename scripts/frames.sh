#!/bin/bash
set -e
mkdir -p /tmp/frames
ffmpeg -y -i /tmp/site-walkthrough.mp4 -vf fps=1/3,scale=360:-1,tile=5x6 -frames:v 1 /tmp/sheet.png >/tmp/ff1.log 2>&1
ffmpeg -y -ss 0.2 -i /tmp/site-walkthrough.mp4 -frames:v 1 /tmp/f0.png >/tmp/ff2.log 2>&1
for t in 4 9 13 17 24 31 38 45 52 59 66 73 80 86; do
  ffmpeg -y -ss "$t" -i /tmp/site-walkthrough.mp4 -frames:v 1 "/tmp/frames/t$t.png" >/dev/null 2>&1
done
ls -la /tmp/sheet.png /tmp/f0.png
ls /tmp/frames
