p = 'src/styles/global.css'
s = open(p).read()

old = """.prose ul,
.prose ol {
  padding-left: 1.3em;
}"""
new = """.prose ul,
.prose ol {
  padding-left: 1.4em;
}

.prose ul {
  list-style: disc;
}

.prose ol {
  list-style: decimal;
}

.prose li::marker {
  color: rgba(56, 189, 248, 0.75);
}"""
assert old in s
s = s.replace(old, new)

old2 = """/* filters */"""
new2 = """[data-project-item],
[data-post-item] {
  display: flex;
}

[data-project-item] > .project-card,
[data-post-item] > .post-card {
  flex: 1;
}

/* filters */"""
assert old2 in s
s = s.replace(old2, new2, 1)
open(p, 'w').write(s)
print('css patched')
