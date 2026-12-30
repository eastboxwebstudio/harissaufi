import { chromium } from 'playwright';

const url = process.argv[2] ?? 'http://localhost:4321/';
const name = process.argv[3] ?? 'home';
const full = process.argv[4] !== 'viewport';

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
const errors = [];
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
page.on('pageerror', (e) => errors.push(String(e)));
await page.goto(url, { waitUntil: 'networkidle' });
await page.evaluate(async () => {
  await new Promise((r) => setTimeout(r, 400));
  window.scrollTo(0, document.body.scrollHeight);
  await new Promise((r) => setTimeout(r, 900));
  window.scrollTo(0, 0);
  await new Promise((r) => setTimeout(r, 400));
});
await page.waitForTimeout(600);
await page.screenshot({ path: `shots/${name}-desktop.png`, fullPage: full });

const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
await mobile.goto(url, { waitUntil: 'networkidle' });
await mobile.evaluate(async () => {
  await new Promise((r) => setTimeout(r, 300));
  window.scrollTo(0, document.body.scrollHeight);
  await new Promise((r) => setTimeout(r, 800));
  window.scrollTo(0, 0);
  await new Promise((r) => setTimeout(r, 300));
});
await mobile.screenshot({ path: `shots/${name}-mobile.png`, fullPage: full });

const h = await page.evaluate(() => document.body.scrollHeight);
console.log(JSON.stringify({ pageHeight: h, errors }, null, 2));
await browser.close();
