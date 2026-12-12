import { chromium } from 'playwright';
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 950 } });
await page.goto('http://127.0.0.1:4321/', { waitUntil: 'networkidle' });
await page.waitForTimeout(800);
const res = await page.evaluate(async () => {
  const stage = document.getElementById('companion-stage');
  const hh = stage.querySelector('.layer-humanoid.sprite-happy');
  const ha = stage.querySelector('.layer-humanoid.sprite-alt');
  const dh = stage.querySelector('.layer-drone.sprite-happy');
  const da = stage.querySelector('.layer-drone.sprite-alt');
  const op = (el) => Number(getComputedStyle(el).opacity);
  const frames = [];
  // force a bug catch, then sample every animation frame
  document.querySelector('[data-simulate-bug]').click();
  const t0 = performance.now();
  await new Promise((resolve) => {
    function tick() {
      frames.push({
        t: Math.round(performance.now() - t0),
        state: stage.dataset.state,
        humanoid: [op(hh), op(ha)],
        drone: [op(dh), op(da)],
      });
      if (performance.now() - t0 < 900) requestAnimationFrame(tick); else resolve();
    }
    requestAnimationFrame(tick);
  });
  const bothVisible = frames.filter((f) => (f.humanoid[0] > 0.02 && f.humanoid[1] > 0.02) || (f.drone[0] > 0.02 && f.drone[1] > 0.02));
  const anyVisible = frames.filter((f) => f.humanoid[0] + f.humanoid[1] > 0.02 && f.drone[0] + f.drone[1] > 0.02);
  return { frames: frames.length, bothVisible: bothVisible.length, sample: frames.slice(0, 30), bothSamples: bothVisible.slice(0, 6) };
});
console.log('frames sampled', res.frames, '| frames where BOTH sprites of a pair are visible:', res.bothVisible);
for (const f of res.sample) console.log(`t=${String(f.t).padStart(4)}ms ${f.state.padEnd(5)} humanoid happy=${f.humanoid[0].toFixed(2)} alert=${f.humanoid[1].toFixed(2)} | drone happy=${f.drone[0].toFixed(2)} alert=${f.drone[1].toFixed(2)}`);
if (res.bothSamples.length) { console.log('VIOLATIONS:'); for (const f of res.bothSamples) console.log(JSON.stringify(f)); }
await browser.close();
