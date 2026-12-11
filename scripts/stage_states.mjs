import { chromium } from 'playwright';

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
const errors = [];
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', (e) => errors.push(String(e)));

await page.goto('http://127.0.0.1:4321/', { waitUntil: 'networkidle' });
await page.waitForTimeout(700);

const stage = page.locator('#companion-stage');
const box = await stage.boundingBox();

// pointer parallax: move across the stage
await page.mouse.move(box.x + 40, box.y + 40);
await page.waitForTimeout(200);
await page.mouse.move(box.x + box.width - 40, box.y + box.height - 40, { steps: 12 });
await page.waitForTimeout(400);
await stage.screenshot({ path: '/tmp/stage-parallax.png' });

// force the bug state
await page.click('[data-simulate-bug]');
await page.waitForTimeout(650);
await stage.screenshot({ path: '/tmp/stage-bug.png' });
const bugPill = await page.locator('[data-pill]').innerText();
const bugState = await stage.getAttribute('data-state');

// let it resolve to verified pass
await page.waitForTimeout(2400);
await stage.screenshot({ path: '/tmp/stage-pass.png' });
const passPill = await page.locator('[data-pill]').innerText();
const passState = await stage.getAttribute('data-state');

// reduced motion: toggle, then check the loops are off and states still work
await page.click('[data-reduce-toggle]');
await page.waitForTimeout(300);
const reducedAttr = await page.evaluate(() => document.documentElement.getAttribute('data-reduced'));
const droneTransform = await page.evaluate(() => {
  const el = document.querySelector('.sprite-happy.layer-drone');
  return el ? getComputedStyle(el).transform : 'missing';
});
await page.click('[data-simulate-bug]');
await page.waitForTimeout(250);
const reducedBugState = await stage.getAttribute('data-state');
await stage.screenshot({ path: '/tmp/stage-reduced-bug.png' });

console.log(JSON.stringify({
  bugPill, bugState, passPill, passState,
  reducedAttr, droneTransform, reducedBugState, errors,
}, null, 2));

await browser.close();
