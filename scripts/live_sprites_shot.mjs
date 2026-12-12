import { chromium } from 'playwright';

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });

await page.goto('https://mohamedraslan.github.io/', { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(1800);

// confirm the live sprites are the real ones, not the placeholders
const sprites = await page.evaluate(() =>
  Array.from(document.querySelectorAll('.stage img')).map((img) => ({
    src: img.getAttribute('src'),
    natural: `${img.naturalWidth}x${img.naturalHeight}`,
    loaded: img.complete && img.naturalWidth > 0,
  })),
);

await page.screenshot({ path: '/downloads/live-home.png' });

await page.click('[data-simulate-bug]');
await page.waitForTimeout(700);
await page.screenshot({ path: '/downloads/live-home-bug.png' });

const pill = await page.locator('[data-pill]').innerText();
const state = await page.locator('#companion-stage').getAttribute('data-state');

console.log(JSON.stringify({ sprites, pill, state, errors }, null, 2));
await browser.close();
