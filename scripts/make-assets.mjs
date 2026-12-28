// Redraws the share images and PNG icons. Run it after changing a page headline.
// Needs Playwright with Chromium installed.
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const { chromium } = createRequire(import.meta.url)('playwright');

const font = (name) =>
  readFileSync(`node_modules/@fontsource-variable/${name}/files/${name}-latin-wght-normal.woff2`).toString('base64');
const css = `
  @font-face { font-family: Besley; font-weight: 400 900; src: url(data:font/woff2;base64,${font('besley')}); }
  @font-face { font-family: Franklin; font-weight: 100 900; src: url(data:font/woff2;base64,${font('libre-franklin')}); }
  body { margin: 0; width: 1200px; height: 630px; box-sizing: border-box; padding: 72px 80px; background: #12372A; color: #fff; display: flex; flex-direction: column; justify-content: space-between; }
  b { font: 600 40px/1 Besley; letter-spacing: -0.02em; }
  h1 { margin: 0; font: 500 84px/1.08 Besley; letter-spacing: -0.02em; text-wrap: balance; }
  p { margin: 0; font: 400 28px/1.4 Franklin; color: #DCE7DF; }`;

const local = 'Local service businesses';
const cards = {
  home: ['Get found when your customers are ready to buy.', 'SEO for local service businesses and SaaS companies'],
  'local-seo': ['Local SEO that gets your phone ringing', local],
  'saas-seo': ['Get on the shortlist before the demo', 'SEO for B2B SaaS companies'],
  pricing: ['Know the price before you call', 'Local SEO $1,200 a month. Growth SEO $2,000 a month.'],
  about: ['I’m Anthony. I do the work myself.', 'Independent SEO consultant in Providence, Rhode Island'],
  'free-seo-review': ['Get a free SEO review', 'Where you show up, who’s ahead and what to fix first'],
  privacy: ['Privacy', 'What the form collects and where it goes'],
};

mkdirSync('public/og', { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [name, [title, line]] of Object.entries(cards)) {
  await page.setContent(`<style>${css}</style><b>Rankers.so</b><h1>${title}</h1><p>${line}</p>`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `public/og/${name}.png` });
}

const svg = readFileSync('public/favicon.svg', 'utf8');
const icon = async (size) => {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<style>body{margin:0}svg{display:block;width:${size}px;height:${size}px}</style>${svg}`);
  return page.screenshot();
};
writeFileSync('public/apple-touch-icon.png', await icon(180));
writeFileSync('public/icon-512.png', await icon(512));
// An .ico file is a 22-byte header followed by the PNG itself.
const png = await icon(32);
const head = Buffer.alloc(22);
head.writeUInt16LE(1, 2); head.writeUInt16LE(1, 4);
head.writeUInt8(32, 6); head.writeUInt8(32, 7);
head.writeUInt16LE(1, 10); head.writeUInt16LE(32, 12);
head.writeUInt32LE(png.length, 14); head.writeUInt32LE(22, 18);
writeFileSync('public/favicon.ico', Buffer.concat([head, png]));
await browser.close();
