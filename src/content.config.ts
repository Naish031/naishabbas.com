import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Add a project: drop a new .mdx file in src/content/work/. No layout code needed.
const work = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/work' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    order: z.number(),
    sku: z.string(), // e.g. "NA-01"
    code: z.string(), // short label, e.g. "MISE"
    tag: z.string(), // Contract, Freelance, Own project, EcomExperts...
    summary: z.string(), // one plain sentence for the card
    role: z.string(), // what I did, in one line
    dates: z.string(),
    builtWith: z.array(z.string()),
    results: z.array(z.object({ label: z.string(), value: z.string(), hi: z.boolean().optional() })),
    // Case study top: 3–4 big numbers, then Problem / What I built / Result in one sentence each.
    // The full write-up (the MDX body) folds away under "Read the full story".
    numbers: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
    numbersNote: z.string().optional(),
    problem: z.string().optional(),
    built: z.string().optional(),
    result: z.string().optional(),
    featured: z.boolean().default(true),
    cover: image().optional(),
    coverAlt: z.string().optional(),
    links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
    // Screens of the live site: desktop shots get a browser frame, mobile shots a phone frame.
    gallery: z.array(z.object({
      src: image(),
      alt: z.string(),
      url: z.string(), // shown in the frame's address bar, e.g. "machnutrition.co.uk/products/elevate"
      caption: z.string().optional(),
      device: z.enum(['desktop', 'mobile']).default('desktop'),
    })).default([]),
  }),
});

// Add a note: drop a new .mdx file in src/content/notes/.
const notes = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { work, notes };
