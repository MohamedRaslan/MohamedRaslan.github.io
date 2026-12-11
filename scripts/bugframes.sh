#!/bin/bash
set -e
for t in 6.6 7.0 7.4 7.8 8.2 8.6 9.0; do
  ffmpeg -y -ss "$t" -i /tmp/site-walkthrough.mp4 -frames:v 1 "/tmp/frames/b$t.png" >/dev/null 2>&1
done
ffmpeg -y -i /tmp/site-walkthrough.mp4 -vf "select='between(t,6.4,9.4)',fps=2,scale=480:-1,tile=3x2" -frames:v 1 /tmp/bugseq.png >/tmp/ff3.log 2>&1
ls -la /tmp/bugseq.png
