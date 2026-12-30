import { chromium } from 'playwright';
import fs from 'node:fs/promises';

const url = process.argv[2] ?? 'http://localhost:4321/';
const name = process.argv[3] ?? 'home';
const width = Number(process.argv[4] ?? 1440);

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width, height: 900 }, deviceScaleFactor: 1 });
await page.goto(url, { waitUntil: 'networkidle' });
await page.evaluate(async () => {
  window.scrollTo(0, document.body.scrollHeight);
  await new Promise((r) => setTimeout(r, 1200));
  window.scrollTo(0, 0);
  await new Promise((r) => setTimeout(r, 500));
});
await page.waitForTimeout(500);

await fs.mkdir('shots', { recursive: true });

// Whole viewport shots while scrolling — good for judging composition.
const total = await page.evaluate(() => document.body.scrollHeight);
let i = 0;
for (let y = 0; y < total; y += 900) {
  await page.evaluate((yy) => window.scrollTo(0, yy), y);
  await page.waitForTimeout(450);
  await page.screenshot({ path: `shots/${name}-${width}-${String(i).padStart(2, '0')}.png` });
  i++;
  if (i > 14) break;
}
console.log(JSON.stringify({ total, frames: i }));
await browser.close();
