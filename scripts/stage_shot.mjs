import { chromium } from 'playwright';
const browser = await chromium.launch();
for (const [w, name] of [[1440, 'stage-fixed-1440.png'], [390, 'stage-fixed-390.png']]) {
  const page = await browser.newPage({ viewport: { width: w, height: 950 } });
  await page.goto('http://127.0.0.1:4321/', { waitUntil: 'networkidle' });
  await page.click('[data-simulate-bug]');
  await page.waitForTimeout(900);
  const el = await page.$('#companion-stage');
  await el.screenshot({ path: '/downloads/' + name });
  await page.close();
}
await browser.close();
console.log('shots ok');
