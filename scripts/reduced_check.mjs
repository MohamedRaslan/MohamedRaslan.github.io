import { chromium } from 'playwright';

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto('http://127.0.0.1:4321/', { waitUntil: 'networkidle' });
await page.waitForTimeout(1200);

const read = () =>
  page.evaluate(() => {
    const el = document.querySelector('.sprite-happy.layer-drone');
    return el ? getComputedStyle(el).transform : 'missing';
  });

const before1 = await read();
await page.waitForTimeout(400);
const before2 = await read();

await page.click('[data-reduce-toggle]');
await page.waitForTimeout(200);
const after1 = await read();
await page.waitForTimeout(400);
const after2 = await read();
await page.waitForTimeout(400);
const after3 = await read();

// also check the arm + humanoid and the beam
const others = await page.evaluate(() => {
  const arm = document.querySelector('.layer-arm');
  const human = document.querySelector('.sprite-happy.layer-humanoid');
  const beam = document.querySelector('[data-beam]');
  return {
    arm: arm ? getComputedStyle(arm).transform : 'missing',
    human: human ? getComputedStyle(human).transform : 'missing',
    beam: beam ? getComputedStyle(beam).transform : 'missing',
  };
});

console.log(JSON.stringify({ before1, before2, after1, after2, after3, others }, null, 2));
await browser.close();
