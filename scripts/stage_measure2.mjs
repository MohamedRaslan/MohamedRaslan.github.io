import { chromium } from 'playwright';

const url = process.argv[2] ?? 'http://127.0.0.1:4321/';
const widths = (process.argv[3] ?? '1440,390').split(',').map(Number);
const ms = Number(process.argv[4] ?? 9000);

const browser = await chromium.launch();
for (const width of widths) {
  const page = await browser.newPage({ viewport: { width, height: 950 } });
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForTimeout(400);
  const data = await page.evaluate(async (ms) => {
    const stage = document.getElementById('companion-stage');
    const targets = [
      ['stage', stage],
      ['slot-humanoid', stage.querySelector('.parallax-humanoid')],
      ['slot-drone', stage.querySelector('.parallax-drone')],
      ['slot-arm', stage.querySelector('.parallax-arm')],
      ['img-humanoid-happy', stage.querySelector('.layer-humanoid.sprite-happy')],
      ['img-humanoid-alert', stage.querySelector('.layer-humanoid.sprite-alt')],
      ['img-drone-happy', stage.querySelector('.layer-drone.sprite-happy')],
      ['img-drone-alert', stage.querySelector('.layer-drone.sprite-alt')],
      ['arm-box', stage.querySelector('[data-arm-state]')],
      ['img-arm', stage.querySelector('.layer-arm')],
      ['cell-top', stage.querySelector('.card-cell-top')],
      ['cell-bottom', stage.querySelector('.card-cell-bottom')],
      ['card-top', stage.querySelector('[data-card-top]')],
      ['card-bottom', stage.querySelector('.card-bottom')],
      ['pill', stage.querySelector('[data-pill]')],
    ].filter(([, el]) => el);
    const acc = {};
    for (const [name] of targets) acc[name] = { w: [1e9, -1e9], h: [1e9, -1e9], x: [1e9, -1e9], y: [1e9, -1e9] };
    const states = [];
    const t0 = performance.now();
    let last = stage.dataset.state;
    await new Promise((resolve) => {
      function tick() {
        if (stage.dataset.state !== last) { states.push(stage.dataset.state); last = stage.dataset.state; }
        for (const [name, el] of targets) {
          const r = el.getBoundingClientRect();
          const a = acc[name];
          for (const [k, v] of [['w', r.width], ['h', r.height], ['x', r.x], ['y', r.y]]) {
            if (v < a[k][0]) a[k][0] = v;
            if (v > a[k][1]) a[k][1] = v;
          }
        }
        if (performance.now() - t0 < ms) requestAnimationFrame(tick); else resolve();
      }
      requestAnimationFrame(tick);
    });
    const stageRect = stage.getBoundingClientRect();
    const out = {};
    for (const [name] of targets) {
      const a = acc[name];
      out[name] = {
        w: [+a.w[0].toFixed(1), +a.w[1].toFixed(1)],
        h: [+a.h[0].toFixed(1), +a.h[1].toFixed(1)],
        x: [+a.x[0].toFixed(1), +a.x[1].toFixed(1)],
        y: [+a.y[0].toFixed(1), +a.y[1].toFixed(1)],
      };
    }
    return { stage: { w: stageRect.width, h: stageRect.height, x: stageRect.x, y: stageRect.y }, states, out };
  }, ms);
  console.log(`\n===== viewport ${width} | stage ${data.stage.w}x${data.stage.h} | states seen: ${data.states.join('>')}`);
  for (const [name, v] of Object.entries(data.out)) {
    const dw = +(v.w[1] - v.w[0]).toFixed(1);
    const dh = +(v.h[1] - v.h[0]).toFixed(1);
    const dx = +(v.x[1] - v.x[0]).toFixed(1);
    const dy = +(v.y[1] - v.y[0]).toFixed(1);
    const flag = Math.abs(dw) > 0.5 || Math.abs(dh) > 0.5 ? '  <-- SIZE CHANGES' : '';
    console.log(`${name.padEnd(20)} w ${String(v.w[0]).padStart(7)}..${String(v.w[1]).padEnd(7)} h ${String(v.h[0]).padStart(7)}..${String(v.h[1]).padEnd(7)} x ${String(v.x[0]).padStart(7)}..${String(v.x[1]).padEnd(7)} y ${String(v.y[0]).padStart(7)}..${String(v.y[1]).padEnd(7)} d(w,h)=(${dw},${dh}) d(x,y)=(${dx},${dy})${flag}`);
  }
  // overflow check: anything extending past the stage box
  const over = Object.entries(data.out).filter(([, v]) => v.x[1] > data.stage.x + data.stage.w - 0.5 || v.y[1] > data.stage.y + data.stage.h - 0.5);
  if (over.length) console.log('OVERFLOWS STAGE:', over.map(([n, v]) => `${n} right=${v.x[1]} bottom=${v.y[1]}`).join(' | '));
  await page.close();
}
await browser.close();
