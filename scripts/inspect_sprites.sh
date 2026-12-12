#!/bin/bash
set -e
cd /downloads
for f in mr-logo-859c34f6.png humanoid-happy-90fdf119.png humanoid-alert-f32679bf.png drone-happy-cc5652db.png drone-alert-89c0bfb7.png robotic-arm-cute-717ecf70.png; do
  w=$(python3 -c "import struct;d=open('$f','rb').read();print(struct.unpack('>II',d[16:24])[0])")
  h=$(python3 -c "import struct;d=open('$f','rb').read();print(struct.unpack('>II',d[16:24])[1])")
  ffmpeg -y -v error -i "$f" -f rawvideo -pix_fmt rgba "/tmp/$f.raw"
  python3 - "$f" "$w" "$h" <<'PY'
import sys
f, w, h = sys.argv[1], int(sys.argv[2]), int(sys.argv[3])
d = open('/tmp/%s.raw' % f, 'rb').read()
px = lambda x, y: tuple(d[(y*w+x)*4:(y*w+x)*4+4])
corners = [px(0,0), px(w-1,0), px(0,h-1), px(w-1,h-1)]
alphas = d[3::4]
transparent = sum(1 for a in alphas if a < 8)
opaque = sum(1 for a in alphas if a > 247)
print(f, 'corners', corners, 'transparent_px %.1f%%' % (100*transparent/len(alphas)), 'opaque_px %.1f%%' % (100*opaque/len(alphas)))
PY
done
