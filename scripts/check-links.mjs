// Checks every internal link, anchor and asset in the production build, plus basic page rules.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { render } from './serve.mjs';
const root = '.vercel/output/static';
const pages = readdirSync(root, { recursive: true }).filter((f) => f.endsWith('.html'));
const html = Object.fromEntries(pages.map((p) => ['/' + p.replace(/index\.html$/, ''), readFileSync(join(root, p), 'utf8')]));
for (const path of ['/pricing/', '/free-seo-review/']) html[path] = await (await render(path)).text();
const { redirects } = JSON.parse(readFileSync('vercel.json', 'utf8'));
const errors = [];
const titles = new Map(), descriptions = new Map();
let links = 0;
for (const [path, source] of Object.entries(html)) {
  for (const [, url] of source.matchAll(/(?:href|src|content)="((?!#[0-9A-F]{6}")(?:\/|#|https:\/\/rankers\.so)[^"]*)"/g)) {
    links++;
    const u = new URL(url, `https://rankers.so${path}`);
    const target = u.pathname.endsWith('/') ? html[u.pathname] : existsSync(join(root, u.pathname)) && statSync(join(root, u.pathname)).isFile();
    if (!target && !redirects.some((r) => r.source === u.pathname) && u.pathname !== '/404/') errors.push(`${path}: broken ${url}`);
    if (u.hash && typeof target === 'string' && !target.includes(`id="${u.hash.slice(1)}"`)) errors.push(`${path}: missing anchor ${url}`);
  }
  const count = (source.match(/<h1[ >]/g) ?? []).length;
  if (count !== 1) errors.push(`${path}: ${count} h1 elements`);
  for (const [map, re] of [[titles, /<title>([^<]*)/], [descriptions, /name="description" content="([^"]*)/]]) {
    const value = source.match(re)?.[1];
    if (!value) errors.push(`${path}: missing ${re}`);
    if (map.has(value)) errors.push(`${path}: same title or description as ${map.get(value)}`);
    map.set(value, path);
  }
  const article = /^\/blog\/[^/]+\/$/.test(path);
  const noindex = source.includes('name="robots" content="noindex');
  // An article can point its canonical at another website or be hidden from search engines.
  if (!noindex && !(article && /rel="canonical" href="https:/.test(source)) && !source.includes(`rel="canonical" href="https://rankers.so${path}"`)) errors.push(`${path}: wrong canonical`);
  // Site copy avoids dashes. Articles are the author's own writing.
  if (!path.startsWith('/blog/') && /[—–]/.test(source.replace(/<section[^>]*id="articles"[\s\S]*?<\/section>/, ''))) errors.push(`${path}: contains a dash character`);
}
console.log(`${Object.keys(html).length} pages, ${links} internal links and assets, ${errors.length} problems`);
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
