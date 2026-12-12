import { chromium } from 'playwright';

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });

await page.goto('https://mohamedraslan.github.io/', { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(1600);
await page.screenshot({ path: '/downloads/live-home.png' });
const url = page.url();
const title = await page.title();
const h1 = await page.locator('h1').innerText();
const stageState = await page.locator('#companion-stage').getAttribute('data-state');

await page.click('.nav-desktop a[href="/cv"]');
await page.waitForLoadState('networkidle');
await page.waitForTimeout(900);
await page.screenshot({ path: '/downloads/live-cv.png' });
const cvUrl = page.url();
const cvH1 = await page.locator('h1').innerText();
const cvDates = await page.locator('.role-meta').first().innerText();

console.log(JSON.stringify({ url, title, h1, stageState, cvUrl, cvH1, cvDates, errors }, null, 2));
await browser.close();
