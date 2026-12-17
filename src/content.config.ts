import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const faq = z.object({ question: z.string(), answer: z.string() });
const related = z.object({ label: z.string(), href: z.string() });

// Treatment sub-pages (alcohol, opioid, fentanyl, ...), therapy sub-pages
// (CBT, DBT, ...), and the two /programs/ sub-pages (residential, aftercare).
// One collection, one shape — these all follow the same "what it is / why
// it matters / signs / what treatment looks like / dual diagnosis / FAQ"
// structure in the source content, so they share a schema. `url` is explicit
// (not derived from the file path) so pages can live in whichever cluster
// folder makes sense for editing while still routing to their real
// /treatment/, /therapies/, or /programs/ URL.
const programs = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/programs' }),
  schema: z.object({
    url: z.string(),
    cluster: z.enum(['treatment', 'therapies', 'programs']),
    clusterLabel: z.string(),
    clusterHref: z.string(),
    seoTitle: z.string().max(70),
    metaDescription: z.string().max(170),
    h1: z.string(),
    intro: z.string(),
    faqs: z.array(faq).optional().default([]),
    related: z.array(related).optional().default([]),
    order: z.number().default(1),
  }),
});

// Full staff bios for /about/our-team/. Photos are confirmed to exist in the
// client's Drive but aren't uploaded here yet — `photo` stays unset until a
// real file lands in public/images/team/.
const staff = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/staff' }),
  schema: z.object({
    name: z.string(),
    credentials: z.string().optional().default(''),
    role: z.string(),
    photo: z.string().optional(),
    photoAlt: z.string().optional().default(''),
    order: z.number().default(1),
  }),
});

export const collections = { programs, staff };
