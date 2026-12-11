#!/bin/bash
set -e
for t in 1.5 2.5 45 48 56 66; do
  ffmpeg -y -ss "$t" -i /tmp/site-walkthrough.mp4 -frames:v 1 "/tmp/frames/x$t.png" >/dev/null 2>&1
done
ffmpeg -y -i /tmp/site-walkthrough.mp4 -vf "select='between(t,0,4)',fps=1,scale=480:-1,tile=2x2" -frames:v 1 /tmp/start.png >/dev/null 2>&1
ffmpeg -y -i /tmp/site-walkthrough.mp4 -vf "select='between(t,43,49)',fps=1.5,scale=480:-1,tile=3x2" -frames:v 1 /tmp/blogseq.png >/dev/null 2>&1
ls -la /tmp/start.png /tmp/blogseq.png
