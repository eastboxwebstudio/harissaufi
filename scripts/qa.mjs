import { chromium } from 'playwright';
import fs from 'node:fs/promises';
import path from 'node:path';

const base = 'http://localhost:4321';
const routes = [
  '/',
  '/about-us/',
  '/legal-services/',
  '/estate-planning/',
  '/consultation/',
  '/contact/',
  '/privacy-policy/',
  '/en/',
  '/en/about-us/',
  '/en/legal-services/',
  '/en/estate-planning/',
  '/en/consultation/',
  '/en/contact/',
  '/en/privacy-policy/',
];

const widths = [390, 768, 1440];
const browser = await chromium.launch();
const report = [];

for (const route of routes) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(String(e)));
  const res = await page.goto(base + route, { waitUntil: 'networkidle' });

  const overflow = {};
  for (const w of widths) {
    await page.setViewportSize({ width: w, height: 900 });
    await page.waitForTimeout(250);
    overflow[w] = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
  }

  const meta = await page.evaluate(() => ({
    title: document.title,
    desc: document.querySelector('meta[name="description"]')?.getAttribute('content') ?? '',
    h1: [...document.querySelectorAll('h1')].map((h) => h.textContent.trim()),
    canonical: document.querySelector('link[rel="canonical"]')?.getAttribute('href') ?? '',
    alts: [...document.querySelectorAll('link[rel="alternate"]')].map((l) => l.getAttribute('hreflang')),
    imgsNoAlt: [...document.querySelectorAll('img')].filter((i) => !i.hasAttribute('alt')).length,
    ldjson: document.querySelectorAll('script[type="application/ld+json"]').length,
  }));

  report.push({ route, status: res.status(), overflow, ...meta, errors });
  await page.close();
}

await browser.close();
console.log(JSON.stringify(report, null, 1));
