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
| `vercel.json` | Headers, cache rules, clean URLs, and the www to apex redirect |
| `.vercelignore` | Files that should not be served on the deployment |

## Editing

Everything lives in `index.html`. Design tokens are CSS custom properties in `:root` at the top of the `<style>` block. Reuse those tokens and the existing classes rather than adding new colors.

Things to know:

- Fonts are latin-subset variable woff2 files. Overpass covers weights 700 to 900, Public Sans 400 to 500, IBM Plex Mono is 400 only. If you use a new weight outside those ranges, download a new subset from Google Fonts and update the `@font-face` rules.
- The map pack animation respects `prefers-reduced-motion` and shows the final state without motion.
- If you change the page meaningfully, update `lastmod` in `sitemap.xml`.

### The CSP allows same-origin scripts only

The Content-Security-Policy in `vercel.json` blocks every third-party origin. Adding Plausible, Fathom, or a Cal.com inline embed later means editing this line in `vercel.json`:

```
"value": "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests"
```

Examples:

- Plausible: append `https://plausible.io` to both `script-src` and `connect-src`.
- Fathom: append `https://cdn.usefathom.com` to `script-src`.
- Cal.com inline embed: append `https://app.cal.com` to `script-src` and add a new `frame-src https://app.cal.com https://cal.com;` directive, because `default-src 'self'` currently blocks third-party iframes.

## Deploying

The site deploys on Vercel, connected to this GitHub repo. Production is the `main` branch: every push to `main` goes live. There is no build step; Vercel serves the repo root as static files.

```sh
git add -A
git commit -m "Describe the change"
git push
```

Preview deploys: push any other branch (or open a PR) and Vercel builds a unique preview URL for it, visible on the PR and in the Vercel dashboard. From a local checkout you can also run `npx vercel` for a preview and `npx vercel --prod` for production, after `npx vercel login`.

Preview locally with any static server, for example:

```sh
npx http-server . -p 8080
```

Note that a plain static server will not apply the headers or redirects from `vercel.json`; those come from Vercel itself.
