import { chromium } from 'playwright';
const browser = await chromium.launch();
const states = ['idle', 'scan', 'bug', 'pass'];
for (const width of [1440, 390]) {
  for (const want of states) {
    const page = await browser.newPage({ viewport: { width, height: 1000 } });
    await page.goto('http://127.0.0.1:4321/', { waitUntil: 'networkidle' });
    const ok = await page.waitForFunction((s) => document.getElementById('companion-stage')?.dataset.state === s, want, { timeout: 9000 }).then(() => true).catch(() => false);
    if (!ok) { console.log('MISS', width, want); await page.close(); continue; }
    await page.waitForTimeout(650);
    const el = await page.$('#companion-stage');
    await el.screenshot({ path: `/downloads/stage-${width}-${want}.png` });
    await page.close();
  }
}
await browser.close();
console.log('stills done');
