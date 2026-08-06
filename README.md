# rankers.so

One-page marketing site for Rankers, a local SEO agency. A single self-contained `index.html` with vanilla HTML, inline CSS, and one small vanilla JS block. No framework, no build step, no dependencies.

## Files

| File | Purpose |
|---|---|
| `index.html` | The entire site: markup, styles, and script in one file |
| `fonts/` | Self-hosted woff2 fonts (Overpass, Public Sans, IBM Plex Mono, latin subset) |
| `og-default.png` | 1200x630 Open Graph image |
| `favicon.svg`, `favicon.ico`, `apple-touch-icon.png` | Icon set built from the pin mark |
| `robots.txt`, `sitemap.xml` | Crawl files, single URL |
| `_headers` | Cloudflare Pages security headers and cache rules |

## Editing

Everything lives in `index.html`. Design tokens are CSS custom properties in `:root` at the top of the `<style>` block. Reuse those tokens and the existing classes rather than adding new colors.

Things to know:

- The `_headers` CSP allows inline scripts and styles from this origin only. If you add a third-party script (analytics, embeds), add its origin to `script-src` and `connect-src` in `_headers` or it will be blocked.
- Fonts are latin-subset variable woff2 files. Overpass covers weights 700 to 900, Public Sans 400 to 500, IBM Plex Mono is 400 only. If you use a new weight outside those ranges, download a new subset from Google Fonts and update the `@font-face` rules.
- The map pack animation respects `prefers-reduced-motion` and shows the final state without motion.
- If you change the page meaningfully, update `lastmod` in `sitemap.xml`.

## Deploying

The site deploys to Cloudflare Pages, connected to this GitHub repo. Every push to the production branch deploys automatically. There is no build step: the build command is empty and the output directory is the repo root.

To redeploy, commit and push:

```sh
git add -A
git commit -m "Describe the change"
git push
```

Preview locally with any static server, for example:

```sh
npx http-server . -p 8080
```
