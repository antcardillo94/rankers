import { getCollection, type CollectionEntry } from 'astro:content';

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

export async function getPosts(): Promise<CollectionEntry<'blog'>[]> {
  const entries = await getCollection('blog', ({ data }) => showDrafts || !data.draft);
  return entries.sort(newestFirst);
}

export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
