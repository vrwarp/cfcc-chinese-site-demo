import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const sermonItemSchema = z.object({
  date: z.string(),
  title: z.string(),
  service: z.string().optional(),
  scripture: z.string().optional(),
  speaker: z.string().optional(),
  audioUrl: z.string().url().optional(),
  pdfUrl: z.string().url().optional(),
  youtubeId: z.string().optional(),
});

const sermons = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/sermons' }),
  schema: z.object({
    year: z.number().int(),
    title: z.string(),
    theme: z.string().optional(),
    youtubeChannelUrl: z.string().url().optional(),
    featuredYoutubeId: z.string().optional(),
    items: z.array(sermonItemSchema),
  }),
});

const garden = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/garden' }),
  schema: z.object({
    title: z.string(),
    date: z.string(),
    category: z.enum(['rev-yeh-devotion', 'rev-chiu', 'cfcch-garden', 'fellowship-materials']),
    categoryLabel: z.string(),
    author: z.string().optional(),
    tags: z.array(z.string()).default([]),
    scripture: z.string().optional(),
    summary: z.string(),
    body: z.array(z.string()).min(1),
  }),
});

const events = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/events' }),
  schema: z.object({
    title: z.string(),
    date: z.string(),
    dateRibbon: z.string().optional(),
    timeRange: z.string().optional(),
    location: z.string().optional(),
    summary: z.string(),
    coverImage: z.string().optional(),
    coverAlt: z.string().optional(),
    youtubeId: z.string().optional(),
    body: z.array(z.string()).min(1),
  }),
});

export const collections = { sermons, garden, events };
