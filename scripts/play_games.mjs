import { chromium } from 'playwright';
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 1000 } });
await p.goto('http://127.0.0.1:4321/', { waitUntil: 'networkidle' });
const h0 = await p.evaluate(() => document.documentElement.scrollHeight);

// ---- Flaky or Real? ----
await p.evaluate(() => document.getElementById('flaky-or-real').scrollIntoView({ block: 'center' }));
await p.click('[data-fr-start]');
await p.waitForTimeout(300);
console.log('flaky first case:', (await p.textContent('[data-fr-case]')).slice(0, 60));
await p.click('[data-fr-answer="flake"]');
await p.waitForTimeout(200);
console.log('flaky verdict:', (await p.textContent('[data-fr-verdict]')).slice(0, 70), '| score', await p.textContent('[data-fr-score]'));
await (await p.$('#flaky-or-real')).screenshot({ path: '/downloads/game-flaky.png' });

// ---- Boundary Breaker ----
await p.evaluate(() => document.getElementById('boundary-breaker').scrollIntoView({ block: 'center' }));
for (const v of ['0', '101', '1.5']) await p.click(`.bb-chip[data-value="${v}"]`);
await p.click('[data-bb-check]');
await p.waitForTimeout(200);
console.log('boundary result:', await p.textContent('[data-bb-result]'));
await (await p.$('#boundary-breaker')).screenshot({ path: '/downloads/game-boundary.png' });

// ---- Assert It ----
await p.evaluate(() => document.getElementById('assert-it').scrollIntoView({ block: 'center' }));
await p.click('[data-as-start]');
await p.waitForTimeout(300);
const opts = await p.$$('.as-option');
console.log('assert options rendered:', opts.length);
await opts[1].click();
await p.waitForTimeout(250);
console.log('assert verdict:', (await p.textContent('[data-as-verdict]')).slice(0, 70), '| score', await p.textContent('[data-as-score]'));
await (await p.$('#assert-it')).screenshot({ path: '/downloads/game-assert.png' });

const h1 = await p.evaluate(() => document.documentElement.scrollHeight);
console.log('scrollHeight before/after playing all games:', h0, h1);
await b.close();
