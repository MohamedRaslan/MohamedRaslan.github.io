import { chromium } from 'playwright';
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 900, height: 620 }, recordVideo: { dir: '/tmp/stillvid', size: { width: 900, height: 620 } } });
const page = await ctx.newPage();
await page.goto('http://127.0.0.1:4321/', { waitUntil: 'networkidle' });
await page.evaluate(() => document.getElementById('companion-stage').scrollIntoView({ block: 'center' }));
// 8s of nothing pressed
const idleStates = new Set();
const t0 = Date.now();
while (Date.now() - t0 < 8000) {
  idleStates.add(await page.evaluate(() => document.getElementById('companion-stage').dataset.state));
  await page.waitForTimeout(200);
}
console.log('states seen with nothing pressed for 8s:', [...idleStates].join(','));
await page.click('[data-simulate-bug]');
const runStates = [];
const t1 = Date.now();
while (Date.now() - t1 < 4200) {
  const st = await page.evaluate(() => document.getElementById('companion-stage').dataset.state);
  if (runStates[runStates.length - 1] !== st) runStates.push(st);
  await page.waitForTimeout(100);
}
console.log('states during the pressed run:', runStates.join(' > '));
const after = new Set();
const t2 = Date.now();
while (Date.now() - t2 < 8000) {
  after.add(await page.evaluate(() => document.getElementById('companion-stage').dataset.state));
  await page.waitForTimeout(200);
}
console.log('states seen in the 8s after the run:', [...after].join(','));
await ctx.close();
await browser.close();
