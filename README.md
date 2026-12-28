# rankers.so

Website for Rankers.so, an independent SEO practice. Built with Astro and TypeScript as static pages, styled with plain CSS and hosted on Vercel.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Local development server |
| `npm run build` | Type check, then production build into `dist/` |
| `npm run preview` | Serve the last build at http://localhost:4321 |
| `npm run test:links` | Check internal links, anchors, titles, canonicals and dashes in `dist/` |
| `npm run test:overflow` | Check every page for horizontal overflow (needs `preview` running and Playwright) |
| `npm run assets` | Redraw the share images and square logo (needs Playwright) |

`scripts/shoot.mjs` takes full-page screenshots.

## Where things are

| File | Holds |
| --- | --- |
| `src/config/site.ts` | Owner facts, contact details and the form key |
| `src/config/navigation.ts` | Header and footer links |
| `src/config/offers.ts` | Prices, scope, guarantees and conditions. Every page reads from here. |
| `src/config/questions.ts` | Questions for each page |
| `src/styles/global.css` | Colors, type and shared styles |
| `src/components/Problems.astro` | The seven problems on the homepage. `Art.astro` holds their illustrations. |
| `src/components/MapCard.astro` | The local results widget. `src/scripts/map.ts` animates it. |
| `scripts/make-assets.mjs` | Wording on the share images. Rerun it when a headline or price changes. |

Prices also appear in the meta descriptions of `/local-seo/`, `/saas-seo/` and `/pricing/`, and in the `/pricing/` title.

## Adding owner facts

Fill in the blank values in `src/config/site.ts`. Put image files in `public/images/`.

- `result.evidence`: Screenshot, caption and reporting period, shown under the result wherever it appears
- `photo`: 4:5 photo on the homepage and `/about/`
- `linkedin`: Link in the footer and on `/about/`, plus `sameAs` in the schema
- `testimonials`: Quotes under the result on the homepage

## Articles and case studies

Add an `.mdx` file to `src/content/blog/` or `src/content/work/` and set `draft: false`. The first published case study creates `/work/` and its sitemap entries. Until then, the Results link in `src/config/navigation.ts` points to the result on the homepage, so change it to `/work/` at that point. The first published article creates `/blog/`, its navigation link and the sitemap entries. Entries are drafts by default. To view drafts, run `SHOW_DRAFTS=1 npm run dev`.

## Form

The form posts to Web3Forms. The access key is public by design. `botcheck` is the honeypot. With JavaScript, errors show inline and success appears only when Web3Forms returns `success: true`. Without JavaScript, the browser submits the form directly and Web3Forms shows its own confirmation page.

The CSP in `vercel.json` allows scripts from this domain only. `form-action` includes Web3Forms so the form works without JavaScript.

## Deploying

Vercel builds every push. `main` is production. Other branches get a preview URL with `noindex`.
