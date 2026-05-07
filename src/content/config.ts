import { defineCollection, z } from 'astro:content';

const linkSchema = z.object({
  label: z.string(),
  url: z.string().url(),
});

const tools = defineCollection({
  type: 'content',
  schema: z.object({
    order: z.number().default(100),
    featured: z.boolean().default(false),
    repo: z.string().url(),
    homepage: z.string().url().optional(),
    title: z.object({ zh: z.string(), en: z.string() }),
    summary: z.object({ zh: z.string(), en: z.string() }),
    tags: z.array(z.string()).default([]),
    platforms: z.array(z.string()).default([]),
    license: z.string().optional(),
    lang_stack: z.array(z.string()).default([]),
  }),
});

const games = defineCollection({
  type: 'content',
  schema: z.object({
    order: z.number().default(100),
    featured: z.boolean().default(false),
    status: z.enum(['in-development', 'released', 'archived']).default('released'),
    cover: z.string().optional(),
    title: z.object({ zh: z.string(), en: z.string() }),
    summary: z.object({ zh: z.string(), en: z.string() }),
    tags: z.array(z.string()).default([]),
    links: z.array(linkSchema).default([]),
  }),
});

export const collections = { tools, games };
