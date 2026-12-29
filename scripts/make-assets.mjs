// Redraws the share images and the square logo. Run it after changing a page headline.
// Needs Playwright with Chromium installed.
import { createRequire } from 'node:module';
import { readFileSync, mkdirSync } from 'node:fs';
const { chromium } = createRequire(import.meta.url)('playwright');

const font = (name) => readFileSync(`src/assets/fonts/${name}.woff2`).toString('base64');
const css = `
  @font-face { font-family: Overpass; font-weight: 100 900; src: url(data:font/woff2;base64,${font('overpass-latin')}); }
  @font-face { font-family: 'Public Sans'; font-weight: 100 900; src: url(data:font/woff2;base64,${font('public-sans-latin')}); }
  body { margin: 0; width: 1200px; height: 630px; box-sizing: border-box; padding: 68px 80px 64px; background: #0D1A29; color: #fff; display: flex; flex-direction: column; justify-content: space-between; border-bottom: 14px solid #F0A33A; }
  div { display: flex; align-items: center; gap: 16px; font: 900 44px/1 Overpass; letter-spacing: -0.04em; }
  em { font-style: normal; color: #F0A33A; }
  h1 { margin: 0; font: 750 82px/1.06 Overpass; letter-spacing: -0.028em; text-wrap: balance; }
  p { margin: 0; font: 400 29px/1.4 'Public Sans'; color: #AEC1CE; }`;
const pin = '<svg width="37" height="44" viewBox="0 0 22 26"><path d="M11 1C6 1 2 5 2 10c0 6.5 9 15 9 15s9-8.5 9-15c0-5-4-9-9-9z" fill="#F0A33A"/><circle cx="11" cy="10" r="3.4" fill="#0D1A29"/></svg>';

const cards = {
  home: ['I help businesses get found when customers are <em>ready to buy.</em>', 'SEO for local businesses and SaaS companies'],
  'local-seo': ['Local SEO that gets your <em>phone ringing</em>', 'For roofers, plumbers, HVAC and other service businesses'],
  'saas-seo': ['Get on the shortlist <em>before the demo</em>', 'SEO for B2B SaaS companies'],
  results: ['<em>90K → 300K+</em> monthly organic visits', 'Growth at a SaaS company while I led content'],
  pricing: ['Straightforward <em>SEO pricing</em>', 'Compare monthly plans for local businesses and SaaS'],
  'local-seo-pricing': ['Local SEO <em>pricing</em>', 'Three monthly plans for businesses that depend on local customers'],
  'electrician-seo': ['Get more <em>electrical jobs</em> from Google.', 'SEO for electricians and electrical contractors'],
  'saas-seo-pricing': ['SaaS SEO <em>pricing</em>', 'Three monthly plans built around customer acquisition'],
  blog: ['The Rankers <em>blog</em>', 'Local and SaaS SEO, explained by Anthony'],
  about: ['I’m Anthony. I do the <em>work myself.</em>', 'Independent SEO consultant'],
  'free-seo-review': ['Get a <em>free SEO review</em>', 'Where you show up, who’s ahead and what to fix first'],
  privacy: ['Privacy', 'What the form collects and where it goes'],
};

mkdirSync('public/og', { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [name, [title, line]] of Object.entries(cards)) {
  await page.setContent(`<style>${css}</style><div>${pin}<span>Rankers<em>.so</em></span></div><h1>${title}</h1><p>${line}</p>`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `public/og/${name}.png` });
}

// Square logo for the schema. The favicon files are the original pin icons.
await page.setViewportSize({ width: 512, height: 512 });
await page.setContent(`<style>body{margin:0;height:512px;display:grid;place-items:center;background:#0D1A29}svg{width:270px;height:auto}</style>${pin}`);
await page.screenshot({ path: 'public/icon-512.png' });
await browser.close();
