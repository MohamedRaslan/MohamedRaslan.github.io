import { chromium } from 'playwright';

const url = process.argv[2] ?? 'http://127.0.0.1:4321/';
const width = Number(process.argv[3] ?? 1440);

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width, height: 950 } });
await page.goto(url, { waitUntil: 'networkidle' });
await page.waitForTimeout(400);

const data = await page.evaluate(async () => {
  const stage = document.getElementById('companion-stage');
  const targets = [
    ['stage', stage],
    ['parallax-humanoid', stage.querySelector('.parallax-humanoid')],
    ['parallax-drone', stage.querySelector('.parallax-drone')],
    ['parallax-arm', stage.querySelector('.parallax-arm')],
    ['humanoid-happy', stage.querySelector('.layer-humanoid.sprite-happy')],
    ['humanoid-alert', stage.querySelector('.layer-humanoid.sprite-alt')],
    ['drone-happy', stage.querySelector('.layer-drone.sprite-happy')],
    ['drone-alert', stage.querySelector('.layer-drone.sprite-alt')],
    ['arm-state', stage.querySelector('[data-arm-state]')],
    ['arm-img', stage.querySelector('.layer-arm')],
    ['card-top', stage.querySelector('[data-card-top]')],
    ['card-bottom', stage.querySelector('.card-bottom')],
    ['pill', stage.querySelector('[data-pill]')],
  ].filter(([, el]) => el);

  const frames = [];
  const states = [];
  const t0 = performance.now();
  let lastState = stage.dataset.state;

  await new Promise((resolve) => {
    function tick() {
      const state = stage.dataset.state;
      if (state !== lastState) {
        states.push({ t: Math.round(performance.now() - t0), state });
        lastState = state;
      }
      const row = { t: Math.round(performance.now() - t0), state };
      for (const [name, el] of targets) {
        const r = el.getBoundingClientRect();
        row[name] = [Math.round(r.x * 10) / 10, Math.round(r.y * 10) / 10, Math.round(r.width * 10) / 10, Math.round(r.height * 10) / 10];
      }
      frames.push(row);
      if (performance.now() - t0 < 9000) requestAnimationFrame(tick);
      else resolve();
    }
    requestAnimationFrame(tick);
  });

  // summarise per element: distinct boxes seen
  const summary = {};
  for (const [name] of targets) {
    const seen = new Map();
    for (const row of frames) {
      const key = row[name].join(',');
      if (!seen.has(key)) seen.set(key, { count: 0, first: row.t, state: row.state });
      seen.get(key).count += 1;
    }
    summary[name] = [...seen.entries()].map(([box, v]) => ({ box, frames: v.count, firstMs: v.first, state: v.state }));
  }
  return { frames: frames.length, states, summary };
});

console.log('width', width, 'frames', data.frames, 'state changes', JSON.stringify(data.states));
for (const [name, boxes] of Object.entries(data.summary)) {
  console.log(`\n${name}: ${boxes.length} distinct box(es)`);
  for (const b of boxes) console.log(`   [${b.box}] frames=${b.frames} first=${b.firstMs}ms state=${b.state}`);
}

await browser.close();
