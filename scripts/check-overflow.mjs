// Checks every page for horizontal overflow. Needs `npm run preview` running.
import { createRequire } from 'node:module';
import { readdirSync } from 'node:fs';
const { chromium } = createRequire(import.meta.url)('playwright');
const base = process.env.BASE ?? 'http://localhost:4321';
const paths = readdirSync('.vercel/output/static', { recursive: true }).filter((f) => f.endsWith('.html')).map((p) => '/' + p.replace(/index\.html$/, '')).concat('/pricing/', '/pricing/?service=saas', '/free-seo-review/?plan=local-growth&addon=profile&qty-profile=2', '/free-seo-review/?plan=saas-scale&addon=digital-pr');
const browser = await chromium.launch();
let bad = 0;
await Promise.all([320, 375, 390, 430, 768, 1024, 1280, 1440, 1920].map(async (width) => {
  const page = await browser.newPage({ viewport: { width, height: 800 } });
  for (const path of paths) {
    await page.goto(base + path);
    await page.evaluate(() => { document.querySelectorAll('details').forEach((d) => (d.open = true)); return document.fonts.ready; });
    const found = await page.evaluate(() => {
      const w = document.documentElement.clientWidth;
      const over = [...document.querySelectorAll('body *')].filter((e) => !e.closest('.trap, .skip, .visually-hidden, svg *') && e.getBoundingClientRect().right > w + 0.5);
      return { scroll: document.documentElement.scrollWidth > w, over: over.slice(0, 3).map((e) => e.outerHTML.slice(0, 90)) };
    });
    if (found.scroll || found.over.length) { bad++; console.error(width, path, found); }
  }
}));
await browser.close();
console.log(`${paths.length} pages at 9 widths, ${bad} with overflow`);
process.exit(bad ? 1 : 0);
