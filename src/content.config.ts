import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    /** Lower numbers appear first. */
    order: z.number(),
    tech: z.array(z.string()),
    repo: z.string().url(),
    demo: z.string().url().optional(),
    /** e.g. "Team of 2", "Solo project" */
    team: z.string(),
    /** One short line shown on the card, e.g. "Lead author". Leave out if unknown. */
    role: z.string().optional(),
    /** What you personally built. Leave out until you know it. */
    contribution: z.array(z.string()).optional(),
    period: z.string(),
    /** Small illustration on the card. */
    visual: z.enum(['terminal', 'board', 'none']).default('none'),
    /** Cover photo in public/, e.g. "/projects/crash-tech.jpg". Replaces the illustration on the card. */
    image: z.string().optional(),
    /** Short description of the photo, for screen readers. */
    imageAlt: z.string().default(''),
  }),
});

export const collections = { projects };
