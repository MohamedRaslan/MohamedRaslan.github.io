import { chromium } from 'playwright';
import fs from 'node:fs';

const BASE = 'http://127.0.0.1:4321';
const VIDEO_DIR = '/tmp/rec';
fs.rmSync(VIDEO_DIR, { recursive: true, force: true });
fs.mkdirSync(VIDEO_DIR, { recursive: true });

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 1,
  recordVideo: { dir: VIDEO_DIR, size: { width: 1440, height: 900 } },
});

// a visible cursor so the video reads as someone using the site
await context.addInitScript(() => {
  const mount = () => {
    if (document.getElementById('__cursor')) return;
    const el = document.createElement('div');
    el.id = '__cursor';
    el.style.cssText = [
      'position:fixed', 'left:-60px', 'top:-60px', 'width:15px', 'height:15px',
      'border-radius:50%', 'border:2px solid rgba(56,189,248,0.95)',
      'background:rgba(56,189,248,0.16)', 'box-shadow:0 0 14px rgba(56,189,248,0.55)',
      'pointer-events:none', 'z-index:2147483647', 'transform:translate(-50%,-50%)',
      'transition:width .12s ease,height .12s ease,background .12s ease',
    ].join(';');
    document.body.appendChild(el);
    const move = (e) => {
      el.style.left = `${e.clientX}px`;
      el.style.top = `${e.clientY}px`;
    };
    window.addEventListener('pointermove', move, true);
    window.addEventListener('pointerdown', () => {
      el.style.width = '26px';
      el.style.height = '26px';
      el.style.background = 'rgba(56,189,248,0.34)';
    }, true);
    window.addEventListener('pointerup', () => {
      el.style.width = '15px';
      el.style.height = '15px';
      el.style.background = 'rgba(56,189,248,0.16)';
    }, true);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
});

const page = await context.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });

async function settle() {
  await page.waitForLoadState('networkidle');
  await page.evaluate(() => document.fonts.ready);
  await wait(600);
}

async function glideTo(x, y, steps = 22) {
  await page.mouse.move(x, y, { steps });
  await wait(120);
}

async function scrollBy(total, steps = 16, delay = 45) {
  const step = total / steps;
  for (let i = 0; i < steps; i += 1) {
    await page.mouse.wheel(0, step);
    await wait(delay);
  }
}

/* ------------------------------------------------------------------ 01 home */
await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
await settle();
await wait(900);

// pointer parallax across the companion stage
await glideTo(980, 300, 26);
await wait(500);
await glideTo(1120, 210, 14);
await wait(500);
await glideTo(900, 420, 18);
await wait(600);
await glideTo(700, 330, 16);
await wait(700);

// catch a bug by hand
await page.click('[data-simulate-bug]');
await wait(900);
await glideTo(800, 300, 12);
await wait(2200); // defect resolves into verified pass
await wait(2600); // and the loop carries on
await glideTo(1050, 470, 16);

/* -------------------------------------------------------- 02 featured grid */
await scrollBy(560, 14, 50);
await wait(700);
await glideTo(560, 620, 18);
await wait(900);
await glideTo(830, 620, 14);
await wait(800);
await scrollBy(420, 12, 50);
await wait(1400);

/* ------------------------------------------------------------- 03 projects */
await page.click('.nav-desktop a[href="/projects"]');
await settle();
await wait(500);
await glideTo(420, 430, 18);
await wait(700);
await glideTo(980, 430, 20);
await wait(900);
await page.click('[data-filter="ci-cd"]');
await wait(1400);
await glideTo(760, 500, 14);
await wait(900);
await page.click('[data-filter="all"]');
await wait(1100);

/* ----------------------------------------------------------- 04 case study */
await page.click('a.project-card[href="/projects/pytest-qatouch/"]');
await settle();
await wait(400);
await scrollBy(420, 14, 50);
await wait(1000);
await glideTo(700, 700, 18);
await wait(1200);

/* ----------------------------------------------------------------- 05 blog */
await page.click('.nav-desktop a[href="/blog"]');
await settle();
await wait(400);
await page.click('[data-search]');
await wait(300);
await page.type('[data-search]', 'boundary', { delay: 90 });
await wait(1500);
await page.fill('[data-search]', '');
await wait(500);
await page.click('[data-tag="Testing"]');
await wait(1400);
await page.click('[data-tag="all"]');
await wait(600);

/* ------------------------------------------------------------- 06 the post */
await page.click('a.post-card[href="/blog/boundary-values-by-example/"]');
await settle();
await wait(400);
await scrollBy(430, 14, 50);
await wait(800);
const pre = page.locator('.prose pre').first();
if (await pre.count()) {
  const box = await pre.boundingBox();
  if (box) await glideTo(box.x + box.width - 60, box.y + 24, 16);
}
await wait(1600);

/* ------------------------------------------------------------------- 07 cv */
await page.click('.nav-desktop a[href="/cv"]');
await settle();
await wait(400);
await scrollBy(520, 16, 50);
await wait(900);
await glideTo(500, 620, 16);
await wait(600);
await scrollBy(560, 16, 50);
await wait(1200);
await glideTo(820, 600, 16);
await wait(900);

/* ------------------------------------------------------------------ 08 lab */
await page.click('.nav-desktop a[href="/lab"]');
await settle();
await wait(400);
await glideTo(560, 470, 18);
await wait(300);
// a wrong line, then the right one
await page.click('.snippet:nth-of-type(1) li:nth-child(2)');
await wait(900);
await page.click('.snippet:nth-of-type(1) li:nth-child(4)');
await wait(1200);
// boundary slider past the top of the range
const slider = page.locator('[data-bv-slider]');
const sbox = await slider.boundingBox();
if (sbox) {
  await glideTo(sbox.x + sbox.width * 0.5, sbox.y + sbox.height / 2, 16);
  await page.mouse.down();
  await page.mouse.move(sbox.x + sbox.width * 0.97, sbox.y + sbox.height / 2, { steps: 18 });
  await page.mouse.up();
}
await wait(1400);

/* --------------------------------------------- 09 reduce motion, then home */
await page.click('.nav-desktop a[href="/"]');
await settle();
await wait(500);
await page.click('[data-reduce-toggle]');
await wait(700);
await page.click('[data-simulate-bug]');
await wait(1400);
await page.click('[data-reduce-toggle]');
await wait(900);
await glideTo(820, 300, 18);
await wait(2200);

await context.close();
await browser.close();

const files = fs.readdirSync(VIDEO_DIR).filter((f) => f.endsWith('.webm'));
console.log(JSON.stringify({ video: files.map((f) => `${VIDEO_DIR}/${f}`), errors }, null, 2));
