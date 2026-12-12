import { chromium } from 'playwright';

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto('https://mohamedraslan.github.io/cv/', { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(600);
await page.emulateMedia({ media: 'print' });
await page.pdf({ path: '/tmp/cv-live.pdf', format: 'A4', printBackground: false });
console.log('pdf written');
await browser.close();
