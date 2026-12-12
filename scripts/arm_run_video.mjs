import { chromium } from 'playwright';
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 900, height: 620 }, recordVideo: { dir: '/tmp/armvid', size: { width: 900, height: 620 } } });
const page = await ctx.newPage();
await page.goto('http://127.0.0.1:4321/', { waitUntil: 'networkidle' });
await page.evaluate(() => document.getElementById('companion-stage').scrollIntoView({ block: 'center' }));
await page.waitForTimeout(1500);
// confirm the arm is at rest and nothing moves while idle
const rotorIdle = [];
for (let i = 0; i < 10; i++) {
  rotorIdle.push(await page.evaluate(() => getComputedStyle(document.querySelector('[data-arm-rotor]')).transform));
  await page.waitForTimeout(120);
}
console.log('idle rotor transforms unique:', new Set(rotorIdle).size);
await page.click('[data-simulate-bug]');
const beats = [];
const t0 = Date.now();
while (Date.now() - t0 < 3400) {
  const info = await page.evaluate(() => ({ s: document.getElementById('companion-stage').dataset.state, t: getComputedStyle(document.querySelector('[data-arm-rotor]')).transform }));
  if (!beats.length || beats[beats.length - 1].s !== info.s) beats.push({ ...info, ms: Date.now() - t0 });
  await page.waitForTimeout(80);
}
for (const b of beats) console.log(b.ms + 'ms state=' + b.s + ' rotor=' + b.t);
await page.waitForTimeout(1200);
await ctx.close();
await browser.close();
