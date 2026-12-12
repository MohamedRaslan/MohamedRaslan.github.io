#!/bin/bash
set -e
# trim to 14.6s and keep it small
ffmpeg -y -i /downloads/stage-choreography.mp4 -t 14.6 -c:v libx264 -crf 21 -preset veryfast \
  -pix_fmt yuv420p -movflags +faststart -an /tmp/stage-final.mp4 >/tmp/stage-trim.log 2>&1
mv /tmp/stage-final.mp4 /downloads/stage-choreography.mp4
ffprobe -v error -show_entries format=duration,size -of default=nw=1 /downloads/stage-choreography.mp4
ffmpeg -y -ss 5.9 -i /downloads/stage-choreography.mp4 -frames:v 1 /tmp/tr1.png >/dev/null 2>&1
ffmpeg -y -ss 6.35 -i /downloads/stage-choreography.mp4 -frames:v 1 /tmp/tr2.png >/dev/null 2>&1
ffmpeg -y -ss 6.8 -i /downloads/stage-choreography.mp4 -frames:v 1 /tmp/tr3.png >/dev/null 2>&1
ffmpeg -y -i /downloads/stage-choreography.mp4 -vf "select='between(t,5.6,7.4)',fps=5,scale=420:-1,tile=3x3" -frames:v 1 /tmp/transition.png >/dev/null 2>&1
ls -la /downloads/stage-choreography.mp4 /tmp/transition.png
