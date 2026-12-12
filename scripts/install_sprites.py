import re

# 1. install the new kit
import shutil
pairs = [
    ('/downloads/mr-logo-593fe99c.png', 'public/assets/mr-logo.png'),
    ('/downloads/humanoid-happy-a0add5bc.png', 'public/assets/humanoid-happy.png'),
    ('/downloads/humanoid-alert-c0d5c94b.png', 'public/assets/humanoid-alert.png'),
    ('/downloads/drone-happy-2401b604.png', 'public/assets/drone-happy.png'),
    ('/downloads/drone-alert-7e507060.png', 'public/assets/drone-alert.png'),
    ('/downloads/robotic-arm-cute-94054156.png', 'public/assets/robotic-arm-cute.png'),
]
for src, dst in pairs:
    shutil.copyfile(src, dst)
print('copied', len(pairs), 'sprites')

# 2. CSS: keep the display boxes, never stretch the art inside them
p = 'src/styles/global.css'
s = open(p).read()

additions = [
    (".brand-logo {\n  width: 42px;\n  height: 42px;\n  object-fit: contain;",
     ".brand-logo {\n  width: 42px;\n  height: 42px;\n  object-fit: contain;"),
]
assert 'object-fit: contain' in s  # brand logo already had it

# add object-fit to the sprite layers and the footer mark if missing
s = s.replace(""".layer-humanoid {
  left: 6px;
  bottom: 2px;
  width: 245px;
  height: 305px;""", """.layer-humanoid {
  left: 6px;
  bottom: 2px;
  width: 245px;
  height: 305px;
  object-fit: contain;""")

s = s.replace(""".layer-drone {
  left: 224px;
  top: 16px;
  width: 205px;
  height: 170px;""", """.layer-drone {
  left: 224px;
  top: 16px;
  width: 205px;
  height: 170px;
  object-fit: contain;""")

s = s.replace(""".layer-arm {
  right: -4px;
  bottom: 6px;
  width: 250px;
  height: 250px;""", """.layer-arm {
  right: -4px;
  bottom: 6px;
  width: 250px;
  height: 250px;
  object-fit: contain;""")

s = s.replace(""".lab-drone {
  display: block;
  width: 205px;
  height: 170px;""", """.lab-drone {
  display: block;
  width: 205px;
  height: 170px;
  object-fit: contain;""")

s = s.replace(""".footer-brand img {
  width: 34px;
  height: 34px;
  object-fit: contain;""", """.footer-brand img {
  width: 34px;
  height: 34px;
  object-fit: contain;""")

open(p, 'w').write(s)
print('css patched:', s.count('object-fit: contain'), 'contain rules')

# 3. asset contract doc: real sizes now delivered
p2 = 'public/assets/README.md'
d = open(p2).read()
d = d.replace('| `mr-logo.png` | Interlocking MR robotic linkage monogram with emerald checkmark (header logo + favicon) | 512 × 512 | 42 × 42 (header) | `50% 50%` | placeholder |',
              '| `mr-logo.png` | Interlocking MR robotic linkage monogram with emerald checkmark (header logo + favicon) | 512 × 512 | 42 × 42 (header) | `50% 50%` | real |')
d = d.replace('| `humanoid-happy.png` | Chibi humanoid QA assistant waving (cyan eyes, emerald core) | 520 × 640 | 245 × 305 | `50% 92%` | placeholder |',
              '| `humanoid-happy.png` | Chibi humanoid QA assistant waving (cyan eyes, emerald core) | 640 × 640 | 245 × 305 (`contain`) | `50% 92%` | real |')
d = d.replace('| `humanoid-alert.png` | Same humanoid reacting to a caught defect (amber eyes, `!` core) | 520 × 640 | 245 × 305 | `50% 92%` | placeholder |',
              '| `humanoid-alert.png` | Same humanoid reacting to a caught defect (amber eyes, `!` core) | 640 × 640 | 245 × 305 (`contain`) | `50% 92%` | real |')
d = d.replace('| `drone-happy.png` | Round scanner micro-drone, happy crescent cyan eyes, twin rotors | 480 × 400 | 205 × 170 | `50% 50%` | placeholder |',
              '| `drone-happy.png` | Round scanner micro-drone, happy crescent cyan eyes, twin rotors | 560 × 560 | 205 × 170 (`contain`) | `50% 50%` | real |')
d = d.replace('| `drone-alert.png` | Same drone, wide amber eyes, `!` halo | 480 × 400 | 205 × 170 | `50% 50%` | placeholder |',
              '| `drone-alert.png` | Same drone, wide amber eyes, `!` halo | 560 × 560 | 205 × 170 (`contain`) | `50% 50%` | real |')
d = d.replace('| `robotic-arm-cute.png` | Cel-shaded robotic inspection arm with stamping gripper | 560 × 560 | 250 × 250 | `65% 90%` | placeholder |',
              '| `robotic-arm-cute.png` | Cel-shaded robotic inspection arm with stamping gripper | 640 × 640 | 250 × 250 (`contain`) | `65% 90%` | real |')
d = d.replace("""The placeholders are plain grey cards with a dashed border, carrying the filename and the pixel size
in small type. They are not characters, not a logo, and not an approximation of either. They exist
only so the layout, the choreography and the timing can be reviewed.""",
"""All six are the real cel-shaded sprites on transparent square canvases. The display boxes stay as the
rigging table sets them and each image is drawn with `object-fit: contain`, so the art keeps its own
aspect ratio inside its box and is never stretched.""")
open(p2, 'w').write(d)
print('asset README updated')
