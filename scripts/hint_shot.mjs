import { chromium } from 'playwright';
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 950 } });
await p.goto('http://127.0.0.1:4321/', { waitUntil: 'networkidle' });
await p.waitForTimeout(1200);
const el = await p.$('.stage-hint');
await el.screenshot({ path: '/downloads/stage-hint.png' });
await b.close();
console.log('hint shot');
