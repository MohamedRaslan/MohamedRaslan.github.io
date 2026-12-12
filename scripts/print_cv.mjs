import { chromium } from 'playwright';

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto('http://127.0.0.1:4321/cv/', { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(600);
await page.emulateMedia({ media: 'print' });
await page.pdf({ path: '/tmp/cv-print.pdf', format: 'A4', printBackground: false });
console.log('pdf written');
await browser.close();
