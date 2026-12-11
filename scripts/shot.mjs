import { chromium } from 'playwright';

const [, , url = 'http://127.0.0.1:4321/', out = '/tmp/shot.png', mode = 'viewport', w = '1440', h = '900'] = process.argv;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: Number(w), height: Number(h) }, deviceScaleFactor: 1 });
const errors = [];
page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()); });
page.on('pageerror', (err) => errors.push(String(err)));
await page.goto(url, { waitUntil: 'networkidle' });
await page.waitForTimeout(900);

if (mode === 'full') {
  // walk down the page so scroll reveals fire, then return to the top
  const height = await page.evaluate(() => document.body.scrollHeight);
  const step = Number(h) * 0.7;
  for (let y = 0; y < height; y += step) {
    await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y);
    await page.waitForTimeout(220);
  }
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.waitForTimeout(900);
}

await page.screenshot({ path: out, fullPage: mode === 'full' });
console.log('shot', out, 'errors:', errors.length ? errors : 'none');
await browser.close();
