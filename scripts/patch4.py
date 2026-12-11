p = 'src/styles/global.css'
s = open(p).read()

s = s.replace("--glass-strong: rgba(15, 23, 42, 0.86);", "--glass-strong: rgba(10, 14, 24, 0.94);")
s = s.replace("--glass-strong: rgba(255, 255, 255, 0.92);", "--glass-strong: rgba(255, 255, 255, 0.96);")

old = """.timeline-item ul {
  margin: 8px 0 0;
  padding-left: 18px;
  font-size: 14px;
  color: var(--color-body);
}"""
new = """.timeline-item ul {
  margin: 8px 0 0;
  padding-left: 1.15em;
  font-size: 14px;
  color: var(--color-body);
  list-style: disc;
}

.timeline-item li::marker {
  color: rgba(56, 189, 248, 0.65);
}"""
assert old in s
s = s.replace(old, new)
open(p, 'w').write(s)
print('patched')
