// Usage: node scripts/shoot.mjs <out dir> <widths> <path...>   Needs `npm run preview` running.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const [out, widths, ...paths] = process.argv.slice(2);
const base = process.env.BASE ?? 'http://localhost:4321';
const browser = await chromium.launch();
await Promise.all(widths.split(',').map(async (w) => {
  const page = await browser.newPage({ viewport: { width: +w, height: +w < 700 ? 844 : 900 }, deviceScaleFactor: +(process.env.DPR ?? 1) });
  for (const p of paths) {
    await page.goto(base + p);
    await page.evaluate(() => document.fonts.ready);
    const name = `${p.replaceAll('/', '') || 'home'}-${w}`;
    await page.screenshot({ path: `${out}/${name}-fold.png` });
    await page.screenshot({ path: `${out}/${name}.png`, fullPage: true });
  }
}));
await browser.close();
