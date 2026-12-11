#!/bin/bash
set -e
# trim the first 0.9s (hero still assembling) and keep the rest as-is
ffmpeg -y -ss 0.9 -i /tmp/site-walkthrough.mp4 -c:v libx264 -crf 23 -preset medium -pix_fmt yuv420p -movflags +faststart -an /downloads/site-walkthrough.mp4 >/tmp/trim.log 2>&1
ffprobe -v error -show_entries format=duration,size -of default=nw=1 /downloads/site-walkthrough.mp4
ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate,codec_name -of default=nw=1 /downloads/site-walkthrough.mp4
ls -la /downloads/site-walkthrough.mp4
