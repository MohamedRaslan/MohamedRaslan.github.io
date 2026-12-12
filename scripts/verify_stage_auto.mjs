import { chromium } from 'playwright';
const b = await chromium.launch();

// 1. page stability while the stage cycles on its own
for (const w of [1280, 1440, 1920]) {
  const p = await b.newPage({ viewport: { width: w, height: 1000 } });
  await p.goto('http://127.0.0.1:4321/', { waitUntil: 'networkidle' });
  await p.waitForTimeout(1200);
  const rows = await p.evaluate(async () => {
    const stage = document.getElementById('companion-stage');
    const label = document.querySelector('.section-label');
    const out = new Map();
    const t0 = performance.now();
    await new Promise((res) => {
      function tick() {
        const s = stage.dataset.state;
        if (!out.has(s)) {
          const r = stage.getBoundingClientRect();
          out.set(s, {
            state: s,
            scrollHeight: document.documentElement.scrollHeight,
            stageH: +r.height.toFixed(2),
            stageTop: +(r.top + scrollY).toFixed(2),
            firstLabelTop: +(label.getBoundingClientRect().top + scrollY).toFixed(2),
          });
        }
        if (performance.now() - t0 < 13000) requestAnimationFrame(tick); else res();
      }
      requestAnimationFrame(tick);
    });
    return [...out.values()];
  });
  const uniq = (k) => new Set(rows.map((r) => r[k])).size;
  console.log(`viewport ${w}: states ${rows.map((r) => r.state).join(',')} | distinct scrollHeight ${uniq('scrollHeight')} stageH ${uniq('stageH')} stageTop ${uniq('stageTop')} labelTop ${uniq('firstLabelTop')}`);
  await p.close();
}

// 2. reduced motion stops the cycle and the gaze
const p2 = await b.newPage({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' });
await p2.goto('http://127.0.0.1:4321/', { waitUntil: 'networkidle' });
const seen = new Set();
for (let i = 0; i < 40; i++) { seen.add(await p2.evaluate(() => document.getElementById('companion-stage').dataset.state)); await p2.waitForTimeout(150); }
console.log('reduced motion states over 6s:', [...seen].join(','));
await p2.mouse.move(1200, 400);
await p2.waitForTimeout(600);
console.log('reduced motion layer transform:', await p2.evaluate(() => getComputedStyle(document.querySelector('.parallax-drone')).transform));
await p2.close();

// 3. gaze moves the layers, and never the layout
const p3 = await b.newPage({ viewport: { width: 1440, height: 1000 } });
await p3.goto('http://127.0.0.1:4321/', { waitUntil: 'networkidle' });
await p3.waitForTimeout(800);
const before = await p3.evaluate(() => ({
  h: document.documentElement.scrollHeight,
  box: document.getElementById('companion-stage').getBoundingClientRect().width,
  t: getComputedStyle(document.querySelector('.parallax-drone')).transform,
}));
await p3.mouse.move(1250, 200);
await p3.waitForTimeout(700);
const mid = await p3.evaluate(() => ({
  h: document.documentElement.scrollHeight,
  box: document.getElementById('companion-stage').getBoundingClientRect().width,
  t: getComputedStyle(document.querySelector('.parallax-drone')).transform,
}));
await p3.mouse.move(760, 700);
await p3.waitForTimeout(700);
const after = await p3.evaluate(() => ({
  h: document.documentElement.scrollHeight,
  box: document.getElementById('companion-stage').getBoundingClientRect().width,
  t: getComputedStyle(document.querySelector('.parallax-drone')).transform,
}));
console.log('gaze: before', JSON.stringify(before));
console.log('gaze: cursor top-right', JSON.stringify(mid));
console.log('gaze: cursor bottom-left', JSON.stringify(after));
await b.close();
