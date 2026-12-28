import type { APIRoute } from 'astro';
import { site } from '../config/site';
import { getWork, getPosts } from '../lib/content';

const pages = ['/', '/local-seo/', '/local-seo/pricing/', '/saas-seo/', '/saas-seo/pricing/', '/pricing/', '/about/', '/free-seo-review/', '/privacy/'];

export const GET: APIRoute = async () => {
  const work = await getWork();
  const posts = await getPosts();
  const paths = [
    ...pages,
    ...(work.length ? ['/work/', ...work.map((e) => `/work/${e.id}/`)] : []),
    ...(posts.length ? ['/blog/', ...posts.map((e) => `/blog/${e.id}/`)] : []),
  ];
  const urls = paths.map((path) => `  <url><loc>${site.url}${path}</loc></url>`).join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
