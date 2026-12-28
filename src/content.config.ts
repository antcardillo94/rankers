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

const blog = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/blog' }),
  schema: z.object(base),
});

export const collections = { work, blog };
