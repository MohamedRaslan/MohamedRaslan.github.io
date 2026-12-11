import { chromium } from 'playwright';

const browser = await chromium.launch();

// --- print stylesheet
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto('http://127.0.0.1:4321/cv/', { waitUntil: 'networkidle' });
await page.emulateMedia({ media: 'print' });
await page.pdf({ path: '/tmp/cv-print.pdf', format: 'A4', printBackground: true });
await page.emulateMedia({ media: 'screen' });

// --- mobile
const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
await mobile.goto('http://127.0.0.1:4321/', { waitUntil: 'networkidle' });
await mobile.waitForTimeout(1400);
await mobile.screenshot({ path: '/tmp/mobile-home.png' });
await mobile.click('[data-menu-toggle]');
await mobile.waitForTimeout(400);
await mobile.screenshot({ path: '/tmp/mobile-drawer.png' });

console.log('print + mobile done');
await browser.close();
