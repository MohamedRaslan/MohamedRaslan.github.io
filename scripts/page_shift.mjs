import { chromium } from 'playwright';
const browser = await chromium.launch();
for (const width of [1280, 1440, 1920]) {
  const page = await browser.newPage({ viewport: { width, height: 1000 } });
  await page.goto("http://127.0.0.1:4321/", { waitUntil: "networkidle" }); await page.waitForTimeout(1600);
  const rows = await page.evaluate(async () => {
    const stage = document.getElementById('companion-stage');
    const projects = document.querySelector('.section-label');
    const out = [];
    const seen = new Set();
    const t0 = performance.now();
    await new Promise((resolve) => {
      function tick() {
        const state = stage.dataset.state;
        if (!seen.has(state)) {
          seen.add(state);
          const r = stage.getBoundingClientRect();
          const p = projects.getBoundingClientRect();
          out.push({
            state,
            scrollHeight: document.documentElement.scrollHeight,
            stageHeight: +r.height.toFixed(2),
            stageTop: +(r.top + window.scrollY).toFixed(2),
            projectsTop: +(p.top + window.scrollY).toFixed(2),
          });
        }
        if (performance.now() - t0 < 11000) requestAnimationFrame(tick); else resolve();
      }
      requestAnimationFrame(tick);
    });
    return out;
  });
  console.log(`\n== viewport ${width}`);
  for (const r of rows) console.log(`  ${r.state.padEnd(5)} scrollHeight=${r.scrollHeight} stageHeight=${r.stageHeight} stageTop=${r.stageTop} projectsTop=${r.projectsTop}`);
  const uniq = (k) => new Set(rows.map((r) => r[k])).size;
  console.log(`  distinct values -> scrollHeight:${uniq('scrollHeight')} stageHeight:${uniq('stageHeight')} stageTop:${uniq('stageTop')} projectsTop:${uniq('projectsTop')}`);
  await page.close();
}
await browser.close();
