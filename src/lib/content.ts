import { getCollection, type CollectionEntry } from 'astro:content';
import { site } from '../config/site';
import list from '../data/blog-categories.json';

/** Set SHOW_DRAFTS=1 locally to render draft entries and test the templates. */
const showDrafts = process.env.SHOW_DRAFTS === '1';

const newestFirst = (
  a: { data: { published: Date } },
  b: { data: { published: Date } },
) => b.data.published.valueOf() - a.data.published.valueOf();

export async function getWork(): Promise<CollectionEntry<'work'>[]> {
  const entries = await getCollection('work', ({ data }) => showDrafts || !data.draft);
  return entries.sort(newestFirst);
}

export interface Post {
  entry: CollectionEntry<'blog'>;
  data: CollectionEntry<'blog'>['data'];
  slug: string;
  path: string;
  /** Reading time. */
  minutes: number;
  words: number;
}

export const slugify = (text: string) =>
  text.normalize('NFKD').toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9\s-]/g, '').trim().replace(/[\s-]+/g, '-');

const warned = new Set<string>();
const warnOnce = (message: string) => {
  if (!warned.has(message)) console.warn(message);
  warned.add(message);
};

/** Every article that should be public in this build, newest first. */
export async function getPosts(): Promise<Post[]> {
  const entries = await getCollection(
    'blog',
    ({ data }) => showDrafts || (!data.draft && data.published.valueOf() <= Date.parse(import.meta.env.BUILD_TIME)),
  );
  const taken = new Set<string>();
  return entries
    // The article whose file carries the slug keeps the address if a copy uses the same one.
    .sort((a, b) => Number(b.id === b.data.slug) - Number(a.id === a.data.slug) || a.id.localeCompare(b.id))
    .map((entry) => {
      const wanted = slugify(entry.data.slug ?? entry.id) || entry.id;
      const slug = taken.has(wanted) ? entry.id : wanted;
      if (slug !== wanted) warnOnce(`[blog] "${entry.data.title}" repeats the slug "${wanted}", so it is at /blog/${slug}/ instead.`);
      taken.add(slug);
      const text = (entry.body ?? '').replace(/!\[[^\]]*\]\([^)]*\)|\]\([^)]*\)|<[^>]+>/g, ' ');
      const words = text.match(/[\p{L}\p{N}][\p{L}\p{N}’'-]*/gu)?.length ?? 0;
      return { entry, data: entry.data, slug, path: `/blog/${slug}/`, words, minutes: Math.max(1, Math.round(words / 220)) };
    })
    .sort(newestFirst);
}

/** An update dated before publication is ignored. */
export const lastChanged = ({ data }: Post) =>
  data.updated && data.updated > data.published ? data.updated : data.published;

/** An article that belongs in the sitemap: not hidden, and not a copy of one published elsewhere. */
export const isIndexable = ({ data, path }: Post) =>
  !data.seo.noindex && (!data.seo.canonical || data.seo.canonical === `${site.url}${path}`);

/** Categories in use, in the order set in the CMS. Empty ones never get a page. */
export function categoriesIn(posts: Post[]) {
  const order = list.map((c) => c.title);
  const rank = (name: string) => (order.includes(name) ? order.indexOf(name) : order.length);
  return [...new Set(posts.flatMap((p) => p.data.category ?? []))]
    .sort((a, b) => rank(a) - rank(b) || a.localeCompare(b))
    .map((name) => ({ name, path: categoryPath(name), posts: posts.filter((p) => p.data.category === name) }));
}
export const categoryPath = (name: string) => `/blog/category/${slugify(name)}/`;

/** Same category counts most, then shared tags. Recent articles fill any gaps. */
export function relatedTo(post: Post, posts: Post[], count = 3): Post[] {
  const tags = new Set(post.data.tags.map((t) => t.toLowerCase()));
  const score = (p: Post) =>
    (p.data.category && p.data.category === post.data.category ? 3 : 0) +
    p.data.tags.filter((t) => tags.has(t.toLowerCase())).length;
  return posts.filter((p) => p.slug !== post.slug).sort((a, b) => score(b) - score(a)).slice(0, count);
}

export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
