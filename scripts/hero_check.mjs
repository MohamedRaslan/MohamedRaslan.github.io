import { chromium } from 'playwright';
const b = await chromium.launch();
for (const w of [1024, 1152, 1280, 1366, 1440]) {
  const p = await b.newPage({ viewport: { width: w, height: 950 } });
  await p.goto('http://127.0.0.1:4321/', { waitUntil: 'networkidle' });
  await p.waitForTimeout(900);
  const info = await p.evaluate(() => {
    const hero = document.querySelector('.hero');
    const copy = hero.children[0].getBoundingClientRect();
    const stage = document.getElementById('companion-stage').getBoundingClientRect();
    const cs = getComputedStyle(hero);
    return {
      cols: cs.gridTemplateColumns,
      sideBySide: Math.abs(copy.top - stage.top) < 40,
      copyW: Math.round(copy.width),
      stageW: Math.round(stage.width),
      stageH: Math.round(stage.height),
      docW: document.documentElement.scrollWidth,
      innerW: window.innerWidth,
    };
  });
  console.log(`${w}: cols=${info.cols} sideBySide=${info.sideBySide} copy=${info.copyW}px stage=${info.stageW}x${info.stageH} docScrollW=${info.docW} (viewport ${info.innerW})`);
  if ([1024, 1280, 1440].includes(w)) await p.screenshot({ path: `/downloads/hero-${w}.png`, clip: { x: 0, y: 0, width: w, height: 760 } });
  await p.close();
}
// page height stability while cycling, at the widths he is on
for (const w of [1024, 1280, 1440]) {
  const p = await b.newPage({ viewport: { width: w, height: 950 } });
  await p.goto('http://127.0.0.1:4321/', { waitUntil: 'networkidle' });
  await p.waitForTimeout(1000);
  const vals = await p.evaluate(async () => {
    const stage = document.getElementById('companion-stage');
    const set = new Set();
    const t0 = performance.now();
    await new Promise((res) => {
      function tick() {
        set.add(document.documentElement.scrollHeight + '|' + Math.round(stage.getBoundingClientRect().height));
        if (performance.now() - t0 < 12000) requestAnimationFrame(tick); else res();
      }
      requestAnimationFrame(tick);
    });
    return [...set];
  });
  console.log(`height stability ${w}: ${vals.length} distinct (scrollHeight|stageH) -> ${vals.join(', ')}`);
  await p.close();
}
await b.close();
