p = 'src/data/cv.ts'
s = open(p).read()

s = s.replace("""      // Dates per the resume PDF. LinkedIn says January 2022 - Present.
      start: 'April 2021',
      end: 'Present',""", """      // Dates settled: LinkedIn is current (resume PDF said April 2021).
      start: 'January 2022',
      end: 'Present',""")

s = s.replace("""      // Dates per the resume PDF. LinkedIn says January 2019 - Present.
      start: 'January 2019',
      end: 'December 2023',""", """      // Dates settled: LinkedIn is current (resume PDF said December 2023).
      start: 'January 2019',
      end: 'Present',""")

s = s.replace("""      // Dates per the resume PDF. LinkedIn says April 2020 - February 2022.
      start: 'April 2020',
      end: 'August 2021',""", """      // Dates settled: LinkedIn is current (resume PDF said August 2021).
      start: 'April 2020',
      end: 'February 2022',""")

open(p, 'w').write(s)
print('dates updated')

p2 = 'src/styles/global.css'
c = open(p2).read()
old = """@media (max-width: 768px) {
  body {
    font-size: 16px;
  }"""
new = """@media (max-width: 768px) {
  body {
    font-size: 16px;
  }
  .header-bar {
    gap: 8px;
    padding: 8px 12px 8px 14px;
  }
  .brand-sub {
    display: none;
  }
  .header-actions .icon-link {
    display: none;
  }
  .brand-logo {
    width: 36px;
    height: 36px;
  }"""
assert old in c
c = c.replace(old, new)
open(p2, 'w').write(c)
print('mobile header patched')
