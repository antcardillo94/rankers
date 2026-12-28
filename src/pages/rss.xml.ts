import type { APIRoute } from 'astro';
import { site } from '../config/site';
import { getPosts } from '../lib/content';

const escape = (text: string) =>
  text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

export const GET: APIRoute = async () => {
  const items = (await getPosts()).map(({ data, path }) => `    <item>
      <title>${escape(data.title)}</title>
      <link>${site.url}${path}</link>
      <guid>${site.url}${path}</guid>
      <pubDate>${data.published.toUTCString()}</pubDate>
      <description>${escape(data.description)}</description>
${[data.category ?? [], data.tags].flat().map((c) => `      <category>${escape(c)}</category>\n`).join('')}    </item>`);
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${site.name} blog</title>
    <link>${site.url}/blog/</link>
    <description>Local and SaaS SEO, explained by ${site.owner}.</description>
    <language>en</language>
    <atom:link href="${site.url}/rss.xml" rel="self" type="application/rss+xml" />
${items.join('\n')}
  </channel>
</rss>
`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
