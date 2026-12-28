# rankers.so

Website for Rankers.so, an independent SEO practice. Built with Astro and TypeScript as static pages plus two server-rendered ones, styled with plain CSS and hosted on Vercel.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Local development server |
| `npm run build` | Type check, then production build into `.vercel/output/` |
| `npm run preview` | Serve the last build at http://localhost:4321 |
| `npm run test:links` | Check internal links, anchors, titles, canonicals and dashes in the build |
| `npm run test:overflow` | Check every page for horizontal overflow (needs `preview` running and Playwright) |
| `npm run assets` | Redraw the share images and square logo (needs Playwright) |

`scripts/shoot.mjs` takes full-page screenshots.

## Where things are

| File | Holds |
| --- | --- |
| `src/config/site.ts` | Owner facts, contact details and the form key |
| `src/config/navigation.ts` | Header and footer links |
| `src/data/pricing.ts` | Plans, prices, quantities and the comparison tables |
| `src/data/addons.ts` | Add-ons and the website rebuild |
| `src/data/guarantees.ts` | Guarantees, conditions and terms |
| `src/data/pricing-faqs.ts` | Pricing questions |
| `src/lib/quote.ts` | Add-on rules and totals |
| `src/config/questions.ts` | Questions for each page |
| `src/styles/global.css` | Colors, type and shared styles |
| `src/components/Problems.astro` | The seven problems on the homepage. `Art.astro` holds their illustrations. |
| `src/components/MapCard.astro` | The local results widget. `src/scripts/map.ts` animates it. |
| `scripts/make-assets.mjs` | Wording on the share images. Rerun it when a headline changes. |

## Changing prices

Edit the number in `src/data/pricing.ts` or `src/data/addons.ts`. Cards, tables, questions, meta descriptions, schema, the estimate and the form all read from there.

`/pricing/` and `/free-seo-review/` render on the server because they read the URL (`?service=saas`, `?plan=local-growth&addon=location&qty-location=2`). Unknown IDs are ignored and prices are never read from the URL. Vercel caches each URL until the next deployment.

The form posts from the browser to Web3Forms, so treat the totals in an email as an estimate and confirm them before you invoice.

## Adding owner facts

Fill in the blank values in `src/config/site.ts`. Put image files in `public/images/`.

- `result.evidence`: Screenshot, caption and reporting period, shown under the result wherever it appears
- `photo`: 4:5 photo on the homepage and `/about/`
- `linkedin`: Link in the footer and on `/about/`, plus `sameAs` in the schema
- `testimonials`: Quotes under the result on the homepage

## Articles and case studies

Write articles in Pages CMS. [docs/blog-editor.md](docs/blog-editor.md) covers connecting it, publishing and scheduling. The editor is configured in `.pages.yml`, and its field names must match the schema in `src/content.config.ts`.

Articles are `.md` files in `src/content/blog/`, with images in `src/assets/blog/`. The first published article creates `/blog/`, its navigation link, the homepage section and the sitemap entries. Drafts and future-dated articles are left out of the build. To view them, run `SHOW_DRAFTS=1 npm run dev`.

For a case study, add an `.mdx` file to `src/content/work/` and set `draft: false`. The first one creates `/work/` and its sitemap entries. Until then, the Results link in `src/config/navigation.ts` points to the result on the homepage, so change it to `/work/` at that point.

## Form

The form posts to Web3Forms. The access key is public by design. `botcheck` is the honeypot. With JavaScript, errors show inline and success appears only when Web3Forms returns `success: true`. Without JavaScript, the browser submits the form directly and Web3Forms shows its own confirmation page.

The CSP in `vercel.json` allows scripts from this domain only. `form-action` includes Web3Forms so the form works without JavaScript.

## Deploying

Vercel builds every push. `main` is production. Other branches get a preview URL with `noindex`.
