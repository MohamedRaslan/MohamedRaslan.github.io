#!/bin/bash
set -e
SRC=$(ls -t /tmp/rec-stage/*.webm | head -1)
# stage box is 724,130 552x500 -> crop that, trim the ~1s before the cycle starts
ffmpeg -y -ss 1.0 -i "$SRC" -vf "fps=30,crop=552:500:724:130" \
  -c:v libx264 -crf 21 -preset veryfast -pix_fmt yuv420p -movflags +faststart -an \
  /downloads/stage-choreography.mp4 >/tmp/stage-enc.log 2>&1
ffprobe -v error -show_entries format=duration,size -of default=nw=1 /downloads/stage-choreography.mp4
ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate -of default=nw=1 /downloads/stage-choreography.mp4
ffmpeg -y -i /downloads/stage-choreography.mp4 -vf "fps=2,scale=360:-1,tile=5x6" -frames:v 1 /tmp/stage-sheet.png >/dev/null 2>&1
ls -la /downloads/stage-choreography.mp4 /tmp/stage-sheet.png
