#!/bin/bash
set -e
SRC=$(ls -t /tmp/rec/*.webm | head -1)
echo "source: $SRC"
ffmpeg -y -i "$SRC" -vf fps=30 -c:v libx264 -crf 24 -preset medium -pix_fmt yuv420p -movflags +faststart /tmp/full2.mp4 >/tmp/enc2.log 2>&1
ffmpeg -y -ss 0.9 -i /tmp/full2.mp4 -c:v libx264 -crf 23 -preset medium -pix_fmt yuv420p -movflags +faststart -an /downloads/site-walkthrough.mp4 >/tmp/trim2.log 2>&1
ffprobe -v error -show_entries format=duration,size -of default=nw=1 /downloads/site-walkthrough.mp4
ffmpeg -y -ss 61 -i /downloads/site-walkthrough.mp4 -frames:v 1 /tmp/chk-cv.png >/dev/null 2>&1
ffmpeg -y -ss 72 -i /downloads/site-walkthrough.mp4 -frames:v 1 /tmp/chk-lab.png >/dev/null 2>&1
ffmpeg -y -ss 0.2 -i /downloads/site-walkthrough.mp4 -frames:v 1 /tmp/chk-open.png >/dev/null 2>&1
ls -la /downloads/site-walkthrough.mp4
