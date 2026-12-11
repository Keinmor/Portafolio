import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({
    pattern: ['**/*.md', '!**/_*.md'],
    base: './src/content/projects',
  }),
  schema: z.object({
    title: z.string().min(5),
    summary: z.string().min(20).max(220),
    published: z.boolean().default(false),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    featured: z.boolean().default(false),
    order: z.number().int().optional(),
    odooVersion: z.string().optional(),
    stack: z.array(z.string().min(1)).min(1),
    githubUrl: z.url(),
    demoVideoUrl: z.url().optional(),
    reportPdfUrl: z
      .union([z.url(), z.string().regex(/^\/.+\.pdf$/i)])
      .optional(),
  }),
});

export const collections = { projects };
