"""Key out the flat dark plate baked into the six companion sprites.

The delivered PNGs have a #1E293B panel behind each character: alpha is 0 only
outside that panel. Flood-filling from the borders removes the connected panel
and leaves the character (and any dark shape inside it) untouched, because only
pixels connected to the border are removed. Edges get a short alpha ramp so the
silhouette does not look cut with scissors.
"""

import collections
import struct
import subprocess
import zlib
import sys

SPRITES = [
    ('mr-logo', '/downloads/mr-logo-859c34f6.png'),
    ('humanoid-happy', '/downloads/humanoid-happy-90fdf119.png'),
    ('humanoid-alert', '/downloads/humanoid-alert-f32679bf.png'),
    ('drone-happy', '/downloads/drone-happy-cc5652db.png'),
    ('drone-alert', '/downloads/drone-alert-89c0bfb7.png'),
    ('robotic-arm-cute', '/downloads/robotic-arm-cute-717ecf70.png'),
]

PLATE = (30, 41, 59)
TOL = 14
FEATHER = 26


def load_rgba(path):
    probe = subprocess.run(
        ['ffprobe', '-v', 'error', '-select_streams', 'v:0',
         '-show_entries', 'stream=width,height', '-of', 'csv=p=0', path],
        capture_output=True, text=True, check=True,
    )
    w, h = [int(v) for v in probe.stdout.strip().split(',')]
    raw = subprocess.run(
        ['ffmpeg', '-v', 'error', '-i', path, '-f', 'rawvideo', '-pix_fmt', 'rgba', '-'],
        capture_output=True, check=True,
    ).stdout
    return w, h, bytearray(raw)


def write_png(path, w, h, buf):
    rows = b''.join(b'\x00' + bytes(buf[y * w * 4:(y + 1) * w * 4]) for y in range(h))

    def chunk(tag, data):
        return (struct.pack('>I', len(data)) + tag + data
                + struct.pack('>I', zlib.crc32(tag + data) & 0xffffffff))

    png = (b'\x89PNG\r\n\x1a\n'
           + chunk(b'IHDR', struct.pack('>IIBBBBB', w, h, 8, 6, 0, 0, 0))
           + chunk(b'IDAT', zlib.compress(rows, 9))
           + chunk(b'IEND', b''))
    open(path, 'wb').write(png)


def key_out(w, h, buf):
    def plate_dist(i):
        return max(abs(buf[i] - PLATE[0]), abs(buf[i + 1] - PLATE[1]), abs(buf[i + 2] - PLATE[2]))

    seen = bytearray(w * h)
    queue = collections.deque()

    def push(x, y):
        idx = y * w + x
        if seen[idx]:
            return
        seen[idx] = 1
        i = idx * 4
        if buf[i + 3] < 8 or plate_dist(i) <= TOL:
            queue.append((x, y))

    for x in range(w):
        push(x, 0)
        push(x, h - 1)
    for y in range(h):
        push(0, y)
        push(w - 1, y)

    removed = 0
    while queue:
        x, y = queue.popleft()
        idx = y * w + x
        i = idx * 4
        buf[i + 3] = 0
        removed += 1
        for nx, ny in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)):
            if 0 <= nx < w and 0 <= ny < h:
                push(nx, ny)

    # soften the silhouette: partial alpha where a kept pixel is close to the plate colour
    for y in range(h):
        for x in range(w):
            idx = y * w + x
            i = idx * 4
            if buf[i + 3] == 0:
                continue
            near_empty = False
            for nx, ny in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)):
                if 0 <= nx < w and 0 <= ny < h and buf[(ny * w + nx) * 4 + 3] == 0:
                    near_empty = True
                    break
            if not near_empty:
                continue
            d = plate_dist(i)
            if d < FEATHER:
                buf[i + 3] = max(0, min(255, int(255 * d / FEATHER)))
    return removed


def main():
    for name, src in SPRITES:
        w, h, buf = load_rgba(src)
        removed = key_out(w, h, buf)
        out = '/downloads/portfolio/public/assets/%s.png' % name
        write_png(out, w, h, buf)
        print('%s %dx%d  keyed %d px (%.1f%%)' % (name, w, h, removed, 100 * removed / (w * h)))


main()
