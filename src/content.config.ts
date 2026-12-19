import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    kind: z.literal('post').default('post'),
    draft: z.boolean().default(false),
    path: z.string(),
    category: z.string(),
    tags: z.array(z.string()),
    description: z.string(),
  }),
});

const pages = defineCollection({
  loader: glob({ base: './src/content/pages', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    kind: z.literal('page').optional(),
    path: z.string().optional(),
  }),
});

export const collections = {
  blog,
  pages,
};
