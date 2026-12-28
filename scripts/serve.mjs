// Serves the production build at http://localhost:4321 with the headers and redirects from vercel.json.
// Static pages come from the build. /pricing/ and /free-seo-review/ run through the same function Vercel uses.
import http from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { extname, resolve } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { brotliCompressSync } from 'node:zlib';

const root = resolve('.vercel/output/static');
const { routes } = JSON.parse(readFileSync('.vercel/output/config.json', 'utf8'));
const rules = JSON.parse(readFileSync('vercel.json', 'utf8'));
const { default: app } = await import(pathToFileURL(resolve('.vercel/output/functions/_render.func/.vercel/output/server/entry.mjs')).href);
const types = { html: 'text/html; charset=utf-8', js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml', png: 'image/png', woff2: 'font/woff2', webp: 'image/webp', jpg: 'image/jpeg', jpeg: 'image/jpeg', xml: 'application/xml', txt: 'text/plain', ico: 'image/x-icon' };

export const render = (path) => app.fetch(new Request(`https://rankers.so${path}`));

const server = http.createServer(async (req, res) => {
  const { pathname, search } = new URL(req.url, 'http://localhost');
  const redirect = rules.redirects.find((r) => !r.has && r.source === pathname);
  if (redirect || !/\/$|\.\w+$/.test(pathname)) {
    res.writeHead(308, { location: redirect?.destination ?? `${pathname}/${search}` });
    return res.end();
  }
  for (const rule of rules.headers) {
    if (new RegExp(`^${rule.source}$`).test(pathname)) {
      for (const { key, value } of rule.headers) res.setHeader(key, value.replace('; upgrade-insecure-requests', ''));
    }
  }
  res.removeHeader('Strict-Transport-Security');
  let status = 200;
  let type = 'html';
  let body;
  const file = resolve(root, `.${pathname}${pathname.endsWith('/') ? 'index.html' : ''}`);
  if (file.startsWith(root) && existsSync(file) && statSync(file).isFile()) {
    body = readFileSync(file);
    type = extname(file).slice(1);
  } else if (routes.some((r) => r.dest === '_render' && new RegExp(r.src).test(pathname))) {
    const response = await render(pathname + search);
    status = response.status;
    body = Buffer.from(await response.arrayBuffer());
  } else {
    status = 404;
    body = readFileSync(`${root}/404.html`);
  }
  res.setHeader('Content-Type', types[type] ?? 'application/octet-stream');
  if (/html|js|css|svg|xml|txt/.test(type)) {
    body = brotliCompressSync(body);
    res.setHeader('Content-Encoding', 'br');
  }
  res.writeHead(status);
  res.end(body);
});

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT ?? 4321);
  server.listen(port, () => console.log(`http://localhost:${port}`));
}
