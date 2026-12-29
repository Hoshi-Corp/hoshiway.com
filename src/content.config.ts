import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date().optional(),
    sections: z.array(z.enum(['technology', 'martial-arts', 'about'])).min(1),
    description: z.string(),
    origin: z.string().optional(),
    source: z.string().url().optional(),
    lang: z.enum(['en', 'pt', 'ja']).default('en'),
  }),
});

export const collections = { articles };
