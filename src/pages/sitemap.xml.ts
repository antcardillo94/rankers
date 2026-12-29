import type { APIRoute } from 'astro';
import { electrician } from '../data/industries/electrician';
import { site } from '../config/site';
import { categoriesIn, getWork, getPosts, isIndexable, lastChanged } from '../lib/content';

const pages = ['/', '/local-seo/', '/local-seo/pricing/', `/${electrician.slug}/`, '/saas-seo/', '/saas-seo/pricing/', '/pricing/', '/about/', '/free-seo-review/', '/privacy/'];

export const GET: APIRoute = async () => {
  const work = await getWork();
  const posts = (await getPosts()).filter(isIndexable);
  const day = (date: Date) => date.toISOString().slice(0, 10);
  const paths: { path: string; changed?: string }[] = [
    ...pages.map((path) => ({ path })),
    ...(work.length ? [{ path: '/work/' }, ...work.map((e) => ({ path: `/work/${e.id}/` }))] : []),
    ...(posts.length ? [{ path: '/blog/' }] : []),
    ...categoriesIn(posts).map(({ path }) => ({ path })),
    ...posts.map((post) => ({ path: post.path, changed: day(lastChanged(post)) })),
  ];
  const urls = paths
    .map(({ path, changed }) => `  <url><loc>${site.url}${path}</loc>${changed ? `<lastmod>${changed}</lastmod>` : ''}</url>`)
    .join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
