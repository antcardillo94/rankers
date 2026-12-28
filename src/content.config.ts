import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const base = {
  title: z.string(),
  description: z.string().max(160),
  published: z.coerce.date(),
  updated: z.coerce.date().optional(),
  /** Drafts are left out of every normal build. */
  draft: z.boolean().default(true),
};

const work = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/work' }),
  schema: z.object({
    ...base,
    client: z.string(),
    /** One plain sentence, shown on the homepage and /work/. */
    result: z.string(),
    period: z.string().optional(),
  }),
});

/** Pages CMS can save an untouched field as an empty string or null. Treat both as not filled in. */
const dropEmpty = (value: unknown): unknown => {
  if (Array.isArray(value)) return value.map(dropEmpty).filter((v) => v !== undefined);
  if (value && typeof value === 'object' && !(value instanceof Date)) {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, dropEmpty(v)]).filter(([, v]) => v !== undefined));
  }
  if (typeof value === 'string') return value.trim() || undefined;
  return value ?? undefined;
};

/** Field names must match .pages.yml. */
const blog = defineCollection({
  loader: glob({
    pattern: '*.md',
    base: './src/content/blog',
    // Use the file name. Astro would otherwise use the slug field, and a duplicated article would replace the original.
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
  schema: z.preprocess(
    dropEmpty,
    z.object({
      title: z.string(),
      slug: z.string().optional(),
      description: z.string().default(''),
      author: z.string().default('Anthony'),
      category: z.string().optional(),
      tags: z.array(z.coerce.string()).default([]),
      published: z.coerce.date(),
      updated: z.coerce.date().optional(),
      /** Hidden unless this is explicitly false. */
      draft: z.boolean().default(true),
      featured: z.boolean().default(false),
      cover: z.object({ image: z.string().optional(), alt: z.string().default(''), caption: z.string().optional() }).optional(),
      seo: z
        .object({
          title: z.string().optional(),
          description: z.string().optional(),
          canonical: z.url().optional(),
          noindex: z.boolean().default(false),
          socialTitle: z.string().optional(),
          socialDescription: z.string().optional(),
          socialImage: z.string().optional(),
        })
        .default({ noindex: false }),
    }),
  ),
});

export const collections = { work, blog };
