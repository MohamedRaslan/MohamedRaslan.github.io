import re

p = 'src/styles/global.css'
s = open(p).read()

start = s.index('@media print {')
# find the matching end of the print block: it is followed by ".print-only {"
end = s.index('.print-only {', start)
old_block = s[start:end]
assert 'break-inside: avoid' in old_block

new_block = """@media print {
  @page {
    size: A4;
    margin: 14mm 15mm;
  }

  html,
  body {
    background: #fff !important;
    color: #111 !important;
  }

  body {
    font-size: 10.5pt;
    line-height: 1.45;
  }

  /* the site chrome never prints */
  .site-header,
  .site-footer,
  .cv-actions,
  .no-print,
  .toc {
    display: none !important;
  }

  .container {
    max-width: none;
    padding: 0;
    margin: 0;
  }

  .page,
  .page-head {
    padding: 0 !important;
    margin: 0 !important;
  }

  /* nothing may stay hidden because a scroll reveal never fired */
  [data-reveal],
  html.js [data-reveal]:not(.is-in) {
    opacity: 1 !important;
    transform: none !important;
    transition: none !important;
  }

  /* one readable column: profile + experience first, then the rest */
  .cv-layout {
    display: flex !important;
    flex-direction: column;
    gap: 0 !important;
  }

  .cv-layout > div {
    display: block !important;
    width: auto !important;
  }

  .cv-layout > div:last-child {
    display: flex !important;
    flex-direction: column;
  }

  /* certifications, education, skills, languages, projects */
  .cv-layout > div:last-child > section:nth-child(1) { order: 3; }
  .cv-layout > div:last-child > section:nth-child(2) { order: 1; }
  .cv-layout > div:last-child > section:nth-child(3) { order: 2; }
  .cv-layout > div:last-child > section:nth-child(4) { order: 4; }
  .cv-layout > div:last-child > section:nth-child(5) { order: 5; }

  .cv-block {
    background: none !important;
    border: 0 !important;
    box-shadow: none !important;
    padding: 0 0 8pt !important;
    margin: 0 !important;
    break-inside: auto;
    page-break-inside: auto;
  }

  .cv-block h2 {
    color: #111 !important;
    font-size: 9pt;
    letter-spacing: 0.12em;
    margin: 12pt 0 6pt;
    padding-bottom: 2pt;
    border-bottom: 0.5pt solid #ccc;
    break-after: avoid;
    page-break-after: avoid;
  }

  .cv-block:first-child h2:first-child {
    margin-top: 0;
  }

  h1,
  h2,
  h3 {
    color: #000 !important;
    break-after: avoid;
    page-break-after: avoid;
  }

  h1 {
    font-size: 22pt;
    margin: 0 0 2pt;
  }

  /* a role never splits across a page boundary */
  .timeline-item {
    break-inside: avoid;
    page-break-inside: avoid;
    margin-bottom: 8pt;
  }

  .timeline::before,
  .timeline-item::before {
    display: none;
  }

  .timeline {
    padding-left: 0;
    gap: 0;
  }

  .timeline-item ul {
    margin-top: 2pt;
    padding-left: 1.1em;
  }

  .timeline-item li {
    font-size: 10pt;
  }

  .tag,
  .stack-pills .tag {
    border: 0.5pt solid #999 !important;
    background: none !important;
    color: #111 !important;
    padding: 1pt 4pt;
  }

  .stack-pills,
  .tag-row {
    display: flex;
    flex-wrap: wrap;
    gap: 3pt;
  }

  a {
    color: #0b3d91 !important;
    text-decoration: none;
    border: 0 !important;
  }

  .role-meta,
  .placeholder,
  .mono {
    color: #333 !important;
  }

  .cert-list .check {
    color: #111 !important;
  }

  .print-only {
    display: block;
  }
}

"""
s = s[:start] + new_block + s[end:]

# lab: code blocks scroll instead of clipping, and the readout keeps its breathing room
lab_fixes = """
/* ------------------------------------------------------------------
   Lab fixes: scrollable code, roomier boundary readout
   ------------------------------------------------------------------ */
.snippet {
  max-width: 100%;
}

.snippet ol {
  overflow-x: auto;
  overscroll-behavior-x: contain;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: thin;
}

.snippet li {
  min-width: max-content;
  padding-right: 18px;
}

.lab-card {
  min-width: 0;
}

.lab-grid > * {
  min-width: 0;
}

.bv-readout {
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}

.bv-cell dd {
  font-size: 13.5px;
}

@media (max-width: 560px) {
  .bv-readout {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 6px;
  }
  .bv-cell {
    padding: 8px 9px;
  }
  .bv-cell dt {
    font-size: 9px;
  }
  .snippet li {
    font-size: 12px;
  }
  .snippet ol {
    padding-right: 6px;
  }
}
"""
s = s + lab_fixes
open(p, 'w').write(s)
print('print block replaced and lab fixes appended')
