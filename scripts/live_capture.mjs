import { chromium } from 'playwright';

const LIVE = 'https://mohamedraslan.github.io/';
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 950 } });
await page.goto(LIVE, { waitUntil: 'networkidle' });
await page.waitForTimeout(1500);

const label = await page.textContent('[data-simulate-bug]');
console.log('button label on the live page:', JSON.stringify(label.trim()));
console.log('caption on the live page:', JSON.stringify((await page.textContent('[data-caption-text]')).trim()));

const hint = await page.$('.stage-hint');
await hint.screenshot({ path: '/downloads/live-stage-hint.png' });

// one run, capture the inspect beat
await page.click('[data-simulate-bug]');
await page.waitForFunction(() => document.getElementById('companion-stage')?.dataset.state === 'bug', null, { timeout: 6000 });
await page.waitForTimeout(450);
await (await page.$('#companion-stage')).screenshot({ path: '/downloads/live-stage-arm-inspect.png' });
console.log('rotor during the inspect beat:', await page.evaluate(() => getComputedStyle(document.querySelector('[data-arm-rotor]')).transform));

// and confirm the page does not move while it runs
const before = await page.evaluate(() => document.documentElement.scrollHeight);
await page.waitForTimeout(2500);
const after = await page.evaluate(() => document.documentElement.scrollHeight);
console.log('scrollHeight before/after a full run:', before, after);
await browser.close();
