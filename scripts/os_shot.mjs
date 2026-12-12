import { chromium } from 'playwright';
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 1100 } });
await p.goto('http://127.0.0.1:4321/', { waitUntil: 'networkidle' });
await p.evaluate(() => document.getElementById('open-source').scrollIntoView({ block: 'center' }));
await p.waitForTimeout(700);
await (await p.$('#open-source')).screenshot({ path: '/downloads/opensource-section.png' });
console.log('os shot');
await b.close();
