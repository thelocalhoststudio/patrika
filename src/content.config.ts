import { defineCollection } from 'astro:content';
import { z } from "astro/zod";
import { glob, file } from 'astro/loaders';
import { authorConfigSchema } from './types/config';

export const POSTS_PATH = "src/content/posts/";
export const PAGES_PATH = "src/content/pages/";
export const NOTES_PATH = "src/content/notes/";

function removeDupsAndLowerCase(array: string[]) {
  if (!array.length) return array;

  const lowercaseItems = array.map((str) => str.toLowerCase());
  return Array.from(new Set(lowercaseItems));
}

const metaSchema = z
  .record(z.string(), z.union([z.string(), z.array(z.string())]))
  .optional();

const baseContentSchema = {
  title: z.string(),
  published: z.coerce.date(),
  updated: z.coerce.date().optional(),
  draft: z.boolean().default(false),
  tags: z.array(z.string()).transform(removeDupsAndLowerCase).optional(),
  lang: z.string().optional(),

  // Short handwritten annotation displayed beneath title in lists and note header
  note: z.string().trim().max(140).optional(),
  
  // Optional paper presentation override ('dot-grid' | 'ruled' | 'rules')
  paper: z.union([z.enum(['dot-grid', 'ruled', 'rules']), z.boolean()]).optional(),
  rules: z.boolean().optional(),
  marginLine: z.boolean().optional(),

  // Author-defined extension point — Patrika assigns no meaning to any key
  // inside `meta`. See site.config.ts's `browse.indexes` for how a key
  // becomes a browsable dimension.
  meta: metaSchema,
};

const pages = defineCollection({
  loader: glob({
    pattern: '**/*.{md,mdx}',
    base: './src/content/pages',
  }),
  schema: z.object({
    title: z.string(),
    updated: z.coerce.date().optional(),
    lang: z.string().optional(),
  }),
});

const posts = defineCollection({
  loader: glob({
    pattern: '**/*.{md,mdx}',
    base: './src/content/posts',
  }),
  schema: z.object({
    ...baseContentSchema,

    description: z.string(),
    category: z.string().optional().default('Travels'),
    cover: z.string().optional(),
    featured: z.boolean().default(false),
    series: z.string().optional(),
    seriesOrder: z.number().int().positive().optional(),
  }),
});

const notes = defineCollection({
  loader: glob({
    pattern: '**/*.{md,mdx}',
    base: './src/content/notes',
  }),
  schema: z.object({
    ...baseContentSchema,

    description: z.string().optional(),
    category: z.string().optional(),
    color: z.string().optional(),
  }),
});

// ── siteConfig ────────────────────────────────────────────────────────────────
const siteConfig = defineCollection({
  loader: file('src/content/siteConfig/config.yaml'),
  schema: authorConfigSchema,
});

export const collections = { pages, posts, notes, siteConfig };
