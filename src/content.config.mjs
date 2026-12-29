import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';
export const collections = { blog: defineCollection({ loader: glob({ pattern: '*.md', base: './src/blog', generateId: ({ entry }) => entry.replace('.md', '') }),
  schema: z.object({ slug: z.string(), titulo: z.string(), descricao: z.string(), data: z.string(), mod: z.string().optional(), autor: z.string().optional(), capa: z.string(), tema: z.string(), chamada: z.string().optional() }) }) };
