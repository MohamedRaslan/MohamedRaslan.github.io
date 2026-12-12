import { chromium } from 'playwright';

const widths = [1440, 1024, 768, 390];
const browser = await chromium.launch();
for (const w of widths) {
  const page = await browser.newPage({ viewport: { width: w, height: 900 } });
  await page.goto('http://127.0.0.1:4321/lab/', { waitUntil: 'networkidle' });
  const info = await page.evaluate(() => {
    const vw = window.innerWidth;
    const doc = document.documentElement;
    const offenders = [];
    document.querySelectorAll('body *').forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return;
      if (r.right > vw + 1 || r.left < -1) {
        offenders.push({
          tag: el.tagName.toLowerCase(),
          cls: (el.className || '').toString().slice(0, 60),
          left: Math.round(r.left),
          right: Math.round(r.right),
        });
      }
    });
    const snips = [...document.querySelectorAll('.snippet')].map((el) => ({
      scrollW: el.scrollWidth,
      clientW: el.clientWidth,
      overflowX: getComputedStyle(el).overflowX,
      lines: [...el.querySelectorAll('li')].map((li) => ({
        scrollW: li.scrollWidth,
        clientW: li.clientWidth,
      })).slice(0, 2),
    }));
    return { vw, docScrollW: doc.scrollWidth, bodyScrollW: document.body.scrollWidth, offenders: offenders.slice(0, 12), snips };
  });
  console.log(w, JSON.stringify(info, null, 1));
  await page.close();
}
await browser.close();
