#!/bin/bash
set -e
cd /downloads
for f in mr-logo-593fe99c.png humanoid-happy-a0add5bc.png humanoid-alert-c0d5c94b.png drone-happy-2401b604.png drone-alert-7e507060.png robotic-arm-cute-94054156.png; do
  w=$(python3 -c "import struct;d=open('$f','rb').read();print(struct.unpack('>II',d[16:24])[0])")
  h=$(python3 -c "import struct;d=open('$f','rb').read();print(struct.unpack('>II',d[16:24])[1])")
  ffmpeg -y -v error -i "$f" -f rawvideo -pix_fmt rgba "/tmp/n-$f.raw"
  python3 - "$f" "$w" "$h" <<'PY'
import sys
f, w, h = sys.argv[1], int(sys.argv[2]), int(sys.argv[3])
d = open('/tmp/n-%s.raw' % f, 'rb').read()
alphas = d[3::4]
print(f, w, 'x', h, 'transparent %.1f%%' % (100 * sum(1 for a in alphas if a < 8) / len(alphas)),
      'corner', tuple(d[0:4]))
PY
done
