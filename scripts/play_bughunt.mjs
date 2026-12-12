import { chromium } from 'playwright';
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 1000 } });
await p.goto('http://127.0.0.1:4321/', { waitUntil: 'networkidle' });
await p.evaluate(() => document.getElementById('bug-hunt').scrollIntoView({ block: 'center' }));
await p.waitForTimeout(600);
const card = await p.$('#bug-hunt');
await card.screenshot({ path: '/downloads/bughunt-idle.png' });
const h0 = await p.evaluate(() => document.documentElement.scrollHeight);
await p.click('[data-bh-start]');
await p.waitForTimeout(700);
for (const sel of ['[data-bug="impossible-date"]', '[data-bug="typo-option"]', '[data-bug="decoy-time"]']) {
  await p.click(sel);
  await p.waitForTimeout(220);
}
await card.screenshot({ path: '/downloads/bughunt-running.png' });
console.log('found:', await p.textContent('[data-bh-found]'), '| time:', await p.textContent('[data-bh-time]'));
console.log('result:', (await p.textContent('[data-bh-result]')).trim());
for (const sel of ['[data-bug="no-assignee"]', '[data-bug="duplicate-save"]', '[data-bug="label-mismatch"]', '[data-bug="zero-total"]']) {
  await p.click(sel);
  await p.waitForTimeout(180);
}
await p.waitForTimeout(400);
await card.screenshot({ path: '/downloads/bughunt-cleared.png' });
console.log('after clearing:', (await p.textContent('[data-bh-result]')).trim(), '| score', await p.textContent('[data-bh-found]'));
const h1 = await p.evaluate(() => document.documentElement.scrollHeight);
console.log('scrollHeight before/after playing:', h0, h1);
await b.close();
