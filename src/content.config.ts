import { defineCollection } from 'astro:content';
import { z } from 'astro:schema';
import { glob } from 'astro/loaders';

const angelNumbers = defineCollection({
  // Astro v6 Content Layer API: loader-based pattern replaces legacy type: 'data'.
  // Entry ids are derived from filename relative to `base` (without extension),
  // e.g. `en/1111.json` → id `en/1111`, `en/222.placeholder.json` → id `en/222.placeholder`.
  loader: glob({ pattern: '**/*.json', base: './src/content/angelNumbers' }),
  schema: z.object({
    // ── META / GUARDRAILS ────────────────────────────────────
    _warning: z.string().optional(),
    status: z.enum(['draft', 'published']).default('draft'),
    isPlaceholder: z.boolean().default(true),
    lastUpdated: z.string(),

    // ── AUTHORSHIP / E-E-A-T ─────────────────────────────────
    publishedDate: z.string(),
    author: z.object({
      name: z.string(),
      slug: z.string(),
      bio: z.string().optional(),
    }).optional(),
    reviewedBy: z.object({
      name: z.string(),
      slug: z.string(),
    }).optional(),

    // ── IDENTITY ─────────────────────────────────────────────
    number: z.string(),
    title: z.string(),
    description: z.string().min(50).max(165),

    // ── HERO ─────────────────────────────────────────────────
    eyebrow: z.string(),
    tagline: z.string(),

    // ── LEAD PARAGRAPH (drop cap) ────────────────────────────
    lead: z.string(),

    // ── THEME CARDS (dynamic, 1–5 items) ─────────────────────
    themes: z.array(z.object({
      slug: z.enum(['love', 'twin-flame', 'career', 'pregnancy', 'biblical-meaning']),
      icon: z.string(),
      title: z.string(),
      excerpt: z.string(),
    })).min(1).max(5),

    // ── ARTICLE BODY ─────────────────────────────────────────
    sections: z.array(z.object({
      heading: z.string(),
      paragraphs: z.array(z.string()),
      featuredQuote: z.string().optional(),
    })).min(1),

    // ── FAQ ──────────────────────────────────────────────────
    faq: z.array(z.object({
      question: z.string(),
      answer: z.string(),
    })).min(3).max(8).optional(),

    // ── RELATED NUMBERS ──────────────────────────────────────
    relatedNumbers: z.array(z.object({
      number: z.string(),
      label: z.string(),
    })).min(3).max(8),
  })
  .refine(
    (data) => !(data.status === 'published' && data.isPlaceholder),
    {
      message: '❌ Cannot publish a placeholder. Set isPlaceholder: false before changing status to "published".',
      path: ['isPlaceholder'],
    }
  ),
});

export const collections = { angelNumbers };
