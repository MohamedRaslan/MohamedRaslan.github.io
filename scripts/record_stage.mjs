import { chromium } from 'playwright';
import fs from 'node:fs';

const VIDEO_DIR = '/tmp/rec-stage';
fs.rmSync(VIDEO_DIR, { recursive: true, force: true });
fs.mkdirSync(VIDEO_DIR, { recursive: true });

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 1,
  recordVideo: { dir: VIDEO_DIR, size: { width: 1440, height: 900 } },
});
const page = await context.newPage();
await page.goto('http://127.0.0.1:4321/', { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(700);

const box = await page.locator('#companion-stage').boundingBox();
await page.mouse.move(box.x + box.width * 0.62, box.y + box.height * 0.45, { steps: 8 });

// ~14.5s: idle -> scan -> defect -> verified -> idle -> scan -> defect
await page.waitForTimeout(14500);

console.log(JSON.stringify({ box }, null, 2));
await context.close();
await browser.close();
console.log(fs.readdirSync(VIDEO_DIR));
