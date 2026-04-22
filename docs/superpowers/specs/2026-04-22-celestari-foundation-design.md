# Celestari — Foundation Design Specification

**Status:** Design validated, pending implementation plan
**Date:** 2026-04-22
**Scope (this spec):** Option C — Astro scaffold + design system + Content Collections + `/angel-numbers/1111/` rendered end-to-end + 1 duplicated article page for template validation + 3 minimal stubs (home, hub, calculator)
**Next step:** Implementation plan produced via the `superpowers:writing-plans` skill

---

## Table of Contents

1. [Executive Summary](#executive-summary)
2. [§1 — File Architecture](#1--file-architecture)
3. [§2 — Design System → Tailwind 4 `@theme`](#2--design-system--tailwind-4-theme)
4. [§3 — Content Collections + Guardrails](#3--content-collections--guardrails)
5. [§4 — Components & Islands Inventory](#4--components--islands-inventory)
6. [§5 — Pages & Routing Strategy](#5--pages--routing-strategy)
7. [Appendix A — Decisions Trail](#appendix-a--decisions-trail)
8. [Appendix B — Out of Scope](#appendix-b--out-of-scope)
9. [Appendix C — Next Milestones](#appendix-c--next-milestones)
10. [Appendix D — Open Questions / TODOs](#appendix-d--open-questions--todos)

---

## Executive Summary

Celestari is a content-heavy, multilingual SEO site in the spiritual niche (angel numbers, dreams, spirit animals, crystals, signs). Commercial model: AdSense initially → Mediavine at 50k sessions/month, with affiliate potential on the Crystals pillar. The differentiator is a premium **"Cosmic Editorial Dreamy"** visual design intended to survive Google HCU updates via perceived quality.

This specification defines the foundation for that site: the technical stack (Astro 5 + Tailwind 4 + Content Collections, pure static output), the design-system-to-code translation (token mapping + signature visual effects), the Content Collections data model (with E-E-A-T authorship, FAQ support, and seven overlapping safety guardrails against accidental placeholder publication), the component inventory (15 Astro components, 0 React islands hydrated in this phase), and the routing strategy (i18n-ready URLs with localized-slug future-proofing).

Scope C produces **5 built pages**: `/`, `/angel-numbers/`, `/angel-numbers/calculator/` (all stubs), `/angel-numbers/1111/` (full article template driven by Content Collections), and `/angel-numbers/222/` (find-replace duplicate of 1111, used to validate that the article template scales cleanly across multiple data entries). No React islands are hydrated. Lighthouse JS budget on article pages ≈ 0 KB. Every page ships with `<meta name="robots" content="noindex,nofollow">` and the site-wide `robots.txt` blanket-blocks crawlers until the first real content publication — the seven overlapping guardrails ensure no placeholder content can reach production indexing even through human error.

---

## §1 — File Architecture

```
dreamy/
├── .gitignore
├── .env.example                      # commented SITE_URL line, future vars
├── astro.config.mjs                  # TW4 Vite plugin, i18n EN, sitemap i18n-aware, custom integration, env-driven SITE_URL
├── package.json
├── tsconfig.json                     # strict, path alias @/* → src/*
│
├── docs/
│   ├── reference/
│   │   ├── DESIGN_SYSTEM.md                  # source of truth, preserved in-repo
│   │   └── mockups/
│   │       └── angel-number-1111.html        # visual reference mockup
│   ├── briefing/
│   │   └── CLAUDE_CODE_BRIEFING.md           # original project briefing
│   ├── seo/
│   │   ├── keywords-angel-numbers-easy.csv
│   │   ├── keywords-angel-numbers-medium.csv
│   │   └── keywords-angel-numbers-all.csv    # concat of easy+medium (generated at setup)
│   └── superpowers/
│       └── specs/
│           └── 2026-04-22-celestari-foundation-design.md   # this document
│
├── public/
│   ├── robots.txt                    # User-agent: * / Disallow: /
│   └── favicon.svg                   # placeholder gold star
│
└── src/
    ├── config/
    │   └── i18n.ts                   # PILLAR_SLUGS map, pillarPath() helper, future-ready
    │
    ├── content/
    │   ├── config.ts                 # Zod schema + .refine() contradiction guardrail
    │   └── angelNumbers/
    │       └── en/
    │           ├── 1111.json
    │           └── 222.placeholder.json
    │
    ├── integrations/
    │   └── placeholder-warning.ts    # custom Astro integration, astro:server:setup hook
    │
    ├── lib/
    │   ├── content.ts                # getAngelNumber(), getAllAngelNumbers(), resolveRelatedLink()
    │   ├── seo.ts                    # shouldNoindex(), buildArticleSchema(), buildFaqSchema(), buildBreadcrumbSchema()
    │   └── markdown.ts               # renderInline() — marked.parseInline() wrapper
    │
    ├── layouts/
    │   ├── BaseLayout.astro          # SEO meta, JSON-LD injection, nav, footer, aurora, grain, noindex logic
    │   └── ArticleLayout.astro       # extends Base, breadcrumb, article semantic wrapper
    │
    ├── components/
    │   ├── Nav.astro
    │   ├── Footer.astro
    │   ├── AuroraBackground.astro    # variant?: 'default' | 'subtle' | 'dramatic'
    │   ├── GrainOverlay.astro        # intensity?: 'light' | 'default' | 'heavy'
    │   ├── Breadcrumb.astro
    │   ├── ArticleHero.astro         # eyebrow, number (shimmer auto), tagline, meta[]
    │   ├── LeadParagraph.astro       # content (markdown), auto drop-cap extraction
    │   ├── ThemeCard.astro
    │   ├── NumberPill.astro          # disabled variant when href === '#'
    │   ├── FeaturedQuote.astro
    │   ├── FaqSection.astro          # <details>/<summary> native accordion
    │   ├── CallToAction.astro
    │   ├── ScrollReveal.astro        # Astro pure, vanilla IntersectionObserver
    │   └── react/
    │       └── ScrollRevealMotion.tsx   # React island jumeau, dormant in scope C
    │
    ├── pages/
    │   ├── index.astro                                    # stub home
    │   └── angel-numbers/
    │       ├── index.astro                                # stub hub
    │       ├── calculator/
    │       │   └── index.astro                            # stub coming soon
    │       └── [number]/
    │           └── index.astro                            # template, getStaticPaths from Collection
    │
    └── styles/
        └── global.css                # @import tailwindcss, @import fontsource, @theme, keyframes, @layer base + utilities
```

**Structural decisions:**

- **No `tailwind.config.js`** — TW4 declares tokens in `src/styles/global.css` via `@theme`. Vite plugin `@tailwindcss/vite` replaces `@astrojs/tailwind`.
- **`[number]/index.astro`** (folder form, not `[number].astro` flat) — scales naturally to `[number]/twin-flame/index.astro`, `[number]/love/index.astro`, etc. without restructuring.
- **Content Collections organized by locale from day 1** — `src/content/angelNumbers/en/`. Adding `es/` sibling later requires zero refactor of existing files.
- **`src/integrations/`** isolates dev tooling (placeholder warning integration) from application code.
- **`src/lib/`** holds pure logic (data helpers, SEO utilities, markdown parsing) — decoupled from Astro runtime, testable in isolation when tests are introduced.
- **`src/config/i18n.ts`** centralizes localized slug mappings — all internal links use `pillarPath()` from day 1 so translated URLs are activated by adding map entries, not by refactoring links.
- **`docs/`** preserved in-repo (reference, briefing, SEO CSVs, spec history) — context preservation across future sessions, collaborators, and the user's own memory over time.
- **`trailingSlash: 'always'`** + **`build.format: 'directory'`** in `astro.config.mjs` — every URL ends in `/`, each page produces `foo/index.html` — consistent, analytics-friendly, Google-compatible.

---

## §2 — Design System → Tailwind 4 `@theme`

### Concept

TW4 eliminates the `tailwind.config.js` file. All theme tokens are declared inside an `@theme { ... }` block at the top of `src/styles/global.css`. Variables declared there are:

1. Automatically emitted on `:root` as standard CSS custom properties (usable via `var(--color-primary)`)
2. Automatically exposed as Tailwind utility classes (`bg-primary`, `text-primary`, `border-primary`, etc.)

This gives us **double access** to every token: classes for day-to-day component work, raw CSS vars for inline styles or one-off declarations inside components.

### Token mapping

Rule: `--color-X` produces classes `bg-X`, `text-X`, `border-X`, `ring-X`; `--font-X` produces `font-X`; `--shadow-X` → `shadow-X`; `--radius-X` → `rounded-X`; `--ease-X` → `ease-X`; `--animate-X` → `animate-X`.

**Backgrounds** — drop the `bg-` semantic prefix on tokens so the class doesn't double-prefix (`bg-bg-primary` would be ugly; `bg-primary` matches intent):

```css
--color-deepest: #0F0A22;       /* → bg-deepest */
--color-primary: #1A1432;       /* → bg-primary */
--color-surface: #241A44;       /* → bg-surface */
--color-elevated: #2F2356;      /* → bg-elevated */
```

**Accents** — explicit semantic prefix preserved:

```css
--color-accent-gold: #FFD36E;       /* → bg-accent-gold, text-accent-gold */
--color-accent-gold-glow: #FFDF94;
--color-accent-lavender: #C4A5F5;
```

**Text colors** — `ink-*` namespace (Stripe/Linear convention, avoids `text-text-*` double-prefix):

```css
--color-ink-primary: #F8F5FF;       /* → text-ink-primary */
--color-ink-secondary: #C9C2E0;
--color-ink-muted: #8B82AB;
--color-ink-disabled: #5D5578;
```

**Borders:**

```css
--color-border-subtle: #2F2555;     /* → border-subtle */
--color-border-glow: rgb(255 211 110 / 0.25);
```

**Fonts:**

```css
--font-display: 'Fraunces Variable', serif;   /* → font-display */
--font-body: 'Inter Variable', system-ui, sans-serif;
```

**Fluid type scale** (via `clamp()`, matches `DESIGN_SYSTEM.md`):

```css
--text-hero: clamp(3.5rem, 10vw, 8rem);
--text-h1: clamp(2.5rem, 6vw, 4.5rem);
--text-h2: clamp(1.75rem, 3.5vw, 2.75rem);
--text-h3: clamp(1.25rem, 2.5vw, 1.75rem);
```

**Shadows** (modern CSS `rgb()` / `hsl()` with space-separated alpha):

```css
--shadow-cosmic: 0 20px 60px -15px rgb(15 10 34 / 0.67);
--shadow-gold-glow: 0 0 40px -5px rgb(255 211 110 / 0.4);
--shadow-card-hover: 0 30px 80px -15px rgb(15 10 34 / 0.8), 0 0 40px -5px rgb(255 211 110 / 0.2);
```

**Easings:**

```css
--ease-smooth: cubic-bezier(0.4, 0, 0.2, 1);
--ease-expo: cubic-bezier(0.16, 1, 0.3, 1);
--ease-dramatic: cubic-bezier(0.7, 0, 0.3, 1);
```

**Animations:**

```css
--animate-drift: drift 20s ease-in-out infinite;
--animate-shimmer: shimmer 4s linear infinite;
--animate-fade-up: fadeUp 800ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
```

### `src/styles/global.css` structure

```
@import "tailwindcss";
@import "@fontsource-variable/fraunces/standard.css";
@import "@fontsource-variable/fraunces/standard-italic.css";
@import "@fontsource-variable/inter/wght.css";

@theme {
  /* tokens above */
}

@keyframes drift { ... }
@keyframes shimmer { ... }
@keyframes fadeUp { ... }

@layer base {
  html { scroll-behavior: smooth; }
  body { @apply font-body bg-primary text-ink-primary; min-height: 100dvh; }

  @media (prefers-reduced-motion: reduce) {
    .animate-drift, .animate-shimmer,
    .aurora-bg::before, .aurora-bg::after,
    .shimmer-text {
      animation: none !important;
    }
    /* fade-up scroll reveal: KEPT — structural indicator, not decorative */
  }
}

@layer utilities {
  .aurora-bg { ... }              /* NOTE: also exposed as <AuroraBackground> component */
  .grain-overlay { ... }          /* NOTE: also exposed as <GrainOverlay> component */
  .shimmer-text { ... }
  .drop-cap { ... }
}
```

### Components vs utility classes — discrimination rule

| Effect | Type | Why |
|---|---|---|
| Aurora background | **Astro component** `<AuroraBackground variant="..." />` | Adds HTML structure (2 absolute-positioned blob divs, wrapper with z-index) |
| Grain overlay | **Astro component** `<GrainOverlay intensity="..." />` | Adds HTML structure (fixed overlay div with mix-blend-mode) |
| Shimmer text | **Utility class** `.shimmer-text` | Styles existing text (applied to `<h1>`, `<span>`, any text element) |
| Drop cap | **Utility class** `.drop-cap` | Styles first letter of paragraph (via first child span or `::first-letter`) |

**Rule:** if the effect adds HTML, it's a component. If the effect styles existing HTML, it's a utility class.

### `prefers-reduced-motion` policy

- **Disabled for reduced-motion users:** aurora drift, shimmer gradient on numbers, background ambient animations — these are purely decorative, non-essential to comprehension.
- **Kept for reduced-motion users:** fade-up scroll reveal — this is a structural indicator that helps users understand document flow, useful even (especially) when other animations are disabled.

### Font loading

Self-hosted via `@fontsource-variable/*` packages, **latin subset only** to avoid loading cyrillic/vietnamese glyphs we don't use yet. Exact subset paths verified at install time:

```css
@import "@fontsource-variable/fraunces/standard.css";
@import "@fontsource-variable/fraunces/standard-italic.css";
@import "@fontsource-variable/inter/wght.css";
```

If the proposed paths differ in the installed package version, the installer logs actual paths and adjusts. No FOUT, no Google Fonts request, no third-party dependency at runtime.

---

## §3 — Content Collections + Guardrails

### Zod schema — `src/content.config.ts`

> **Astro v6 Content Layer API** — loader-based pattern replaces the legacy `type: 'data'` approach. Migration completed Step 6 on 2026-04-22 (see Appendix D). Entry ids are derived from the filename relative to `base` (without extension): `en/1111.json` → id `en/1111`, `en/222.placeholder.json` → id `en/222.placeholder`. Helpers in `src/lib/content.ts` work unchanged.

```ts
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const angelNumbers = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/angelNumbers' }),
  schema: z.object({
    // ── META / GUARDRAILS ────────────────────────────────────
    _warning: z.string().optional(),                            // human-readable warning, visible in JSON
    status: z.enum(['draft', 'published']).default('draft'),
    isPlaceholder: z.boolean().default(true),
    lastUpdated: z.string(),                                    // ISO 8601, e.g. "2026-04-22"

    // ── AUTHORSHIP / E-E-A-T ─────────────────────────────────
    publishedDate: z.string(),                                  // ISO 8601, separate from lastUpdated
    author: z.object({
      name: z.string(),
      slug: z.string(),                                         // for future /authors/[slug]/
      bio: z.string().optional(),                               // auto-pulled from authors collection later
    }).optional(),
    reviewedBy: z.object({
      name: z.string(),
      slug: z.string(),
    }).optional(),

    // ── IDENTITY ─────────────────────────────────────────────
    number: z.string(),                                         // URL segment, e.g. "1111"
    title: z.string(),                                          // <title> tag
    description: z.string().min(50).max(165),                   // <meta description>

    // ── HERO ─────────────────────────────────────────────────
    eyebrow: z.string(),                                        // e.g. "Angel Number · Triple Digit Sequence"
    tagline: z.string(),                                        // inline markdown allowed (*em*, **bold**)

    // ── LEAD PARAGRAPH (drop cap) ────────────────────────────
    lead: z.string(),                                           // inline markdown

    // ── THEME CARDS (dynamic, 1–5 items) ─────────────────────
    themes: z.array(z.object({
      slug: z.enum(['love', 'twin-flame', 'career', 'pregnancy', 'biblical-meaning']),
      icon: z.string(),                                         // emoji for scope C; later: icon slug
      title: z.string(),
      excerpt: z.string(),                                      // inline markdown
    })).min(1).max(5),

    // ── ARTICLE BODY ─────────────────────────────────────────
    sections: z.array(z.object({
      heading: z.string(),
      paragraphs: z.array(z.string()),                          // each paragraph = inline markdown
      featuredQuote: z.string().optional(),                     // if present, renders FeaturedQuote after paragraphs
    })).min(1),

    // ── FAQ ──────────────────────────────────────────────────
    faq: z.array(z.object({
      question: z.string(),
      answer: z.string(),                                       // inline markdown
    })).min(3).max(8).optional(),

    // ── RELATED NUMBERS ──────────────────────────────────────
    relatedNumbers: z.array(z.object({
      number: z.string(),
      label: z.string(),                                        // "Triple 1", "Balance", etc.
    })).min(3).max(8),
  })
  // ── GUARDRAIL #6: refuse to publish a placeholder ──────────
  .refine(
    (data) => !(data.status === 'published' && data.isPlaceholder),
    {
      message: '❌ Cannot publish a placeholder. Set isPlaceholder: false before changing status to "published".',
      path: ['isPlaceholder'],
    }
  ),
});

export const collections = { angelNumbers };
```

### Placeholder content files

**`src/content/angelNumbers/en/1111.json`** — invented placeholder content, coherent but generic:

```json
{
  "_warning": "⚠️ PLACEHOLDER CONTENT — invented for template validation. Replace with real SEO content before deploy.",
  "status": "draft",
  "isPlaceholder": true,
  "lastUpdated": "2026-04-22",
  "publishedDate": "2026-04-22",

  "number": "1111",
  "title": "Angel Number 1111 — Meaning, Love, Twin Flame & Spiritual Significance",
  "description": "Discover the meaning of angel number 1111 — a gateway of awakening, alignment, and new beginnings. Love, twin flame, career, and biblical significance.",

  "eyebrow": "Angel Number · Triple Digit Sequence",
  "tagline": "The meaning of *1111* — a gateway of awakening, alignment, and *new beginnings*",

  "lead": "When you keep seeing the number 1111 appear — on clocks, receipts, license plates, or random timestamps — the universe is whispering something profound. This sequence, often called the **gateway number**, marks a moment of heightened spiritual awareness. It signals that your thoughts are manifesting rapidly, your path is aligned, and transformation is imminent.",

  "themes": [
    { "slug": "love", "icon": "💝", "title": "Love & Relationships", "excerpt": "Discover what seeing 1111 means when you're in love, single, or facing relationship shifts." },
    { "slug": "twin-flame", "icon": "🔥", "title": "Twin Flame", "excerpt": "1111 is the most powerful twin flame number. Learn what it signals about your journey." },
    { "slug": "career", "icon": "💼", "title": "Career & Manifestation", "excerpt": "How to interpret 1111 when it appears during career transitions or goal-setting." },
    { "slug": "biblical-meaning", "icon": "📖", "title": "Biblical Meaning", "excerpt": "The scriptural roots of 1111 and its deep spiritual symbolism in Christianity." }
  ],

  "sections": [
    {
      "heading": "Why you keep seeing 1111 everywhere",
      "paragraphs": [
        "Seeing 1111 is rarely coincidence. In numerology, this sequence represents **a direct channel between you and your spiritual guides**. The number 1 resonates with leadership, fresh starts, and the power of intention — and when it appears four times in a row, its energy amplifies exponentially.",
        "Many people report seeing 1111 during pivotal life moments: before making important decisions, during spiritual awakenings, or at the start of *significant relationships*. It's the universe's way of saying: **pay attention, you're exactly where you need to be.**"
      ],
      "featuredQuote": "When 1111 appears, pause. The thoughts you're holding in that moment are seeds the universe is preparing to plant in your reality."
    },
    {
      "heading": "The spiritual meaning of 1111",
      "paragraphs": [
        "Spiritually, 1111 is considered an *angel number* — a message from divine beings or your higher self. It often indicates that you are spiritually awakening to your soul's true purpose.",
        "Ancient traditions across cultures — from Christian mysticism to Tibetan Buddhism to indigenous shamanism — have recognized repeating number sequences as markers of transformation. 1111 specifically is often linked to the concept of a **spiritual portal** opening in your life."
      ]
    }
  ],

  "faq": [
    { "question": "What does 1111 mean spiritually?", "answer": "1111 is a powerful *angel number* signaling spiritual awakening, manifestation acceleration, and alignment with your higher purpose." },
    { "question": "Is 1111 a twin flame number?", "answer": "Yes — 1111 is widely considered **the most powerful twin flame number**, often indicating a reunion, reconnection, or awakening to a twin flame journey." },
    { "question": "What should I do when I see 1111?", "answer": "Pause, note what you're thinking or feeling, and set a clear intention. 1111 amplifies the energy of your current thoughts." },
    { "question": "Is 1111 a warning or a positive sign?", "answer": "1111 is almost always positive — it marks alignment, new beginnings, and spiritual support. It is rarely interpreted as a warning." }
  ],

  "relatedNumbers": [
    { "number": "111", "label": "Triple 1" },
    { "number": "222", "label": "Balance" },
    { "number": "333", "label": "Ascended" },
    { "number": "444", "label": "Protection" },
    { "number": "555", "label": "Change" },
    { "number": "1212", "label": "Alignment" }
  ]
}
```

**`src/content/angelNumbers/en/222.placeholder.json`** — strict find & replace of `1111` → `222` in every text field. The `_warning` changes to indicate the duplication:

```json
{
  "_warning": "⚠️ DUPLICATED PLACEHOLDER — copy of 1111.json with \"1111\" → \"222\" find & replace only. Used to validate the [number]/index.astro template scales. Semantically inaccurate (real 222 meaning ≠ real 1111 meaning). Replace with real 222 content before deploy.",
  ...
}
```

The file is deliberately semantically absurd — its purpose is to prove the template works with two entries, not to deliver correct copy.

### Data access helpers — `src/lib/content.ts`

```ts
import { getCollection, type CollectionEntry } from 'astro:content';
import { pillarPath, type Locale } from '@/config/i18n';

export type AngelNumberEntry = CollectionEntry<'angelNumbers'>;

/** Fetch all angel number entries for a given locale. */
export async function getAllAngelNumbers(locale: Locale = 'en'): Promise<AngelNumberEntry[]> {
  const all = await getCollection('angelNumbers');
  return all.filter((e) => e.id.startsWith(`${locale}/`));
}

/**
 * Fetch a single angel number entry by number + locale.
 * Looks up by `data.number` (not entry id) so filename conventions like
 * `222.placeholder.json` → id `en/222.placeholder` still resolve cleanly
 * as long as data.number === "222".
 */
export async function getAngelNumber(
  number: string,
  locale: Locale = 'en',
): Promise<AngelNumberEntry | undefined> {
  const entries = await getAllAngelNumbers(locale);
  return entries.find((e) => e.data.number === number);
}

/** Resolve a related number link: real URL if entry exists, '#' otherwise. */
export async function resolveRelatedLink(number: string, locale: Locale = 'en'): Promise<string> {
  const entry = await getAngelNumber(number, locale);
  return entry ? pillarPath('angelNumbers', locale, number) : '#';
}
```

**Rationale:** pages never call `getCollection` directly. All access flows through these helpers so when locales or pillars are added, changes happen in one place.

### The seven guardrails

| # | Guardrail | Implementation |
|---|---|---|
| 1 | All content is placeholder by default | Every scope-C JSON has `isPlaceholder: true` |
| 2 | Visible warning inside JSON | `_warning` field (optional in schema, visible on file open) |
| 3 | Auto noindex on placeholder/draft | `src/lib/seo.ts` → `shouldNoindex()` → `<meta name="robots" content="noindex,nofollow">` in `BaseLayout.astro` |
| 4 | robots.txt blanket block | `public/robots.txt` with `User-agent: * / Disallow: /` + commented sitemap line |
| 5 | Schema status + isPlaceholder flags | Zod enum + boolean with safe defaults (`'draft'`, `true`) |
| 6 | `.refine()` contradiction check | Build fails with explicit message if `status: 'published'` + `isPlaceholder: true` |
| 7 | Filename convention `.placeholder.json` | Used on duplicated/testing files for visual signal in `ls` / git diff |

### Dev-time console warning — `src/integrations/placeholder-warning.ts`

Custom Astro integration hooked on `astro:server:setup`. Runs **once per dev server startup**, scans `src/content/` recursively, parses JSON files, logs any entry with `isPlaceholder === true`. Format:

```
⚠️ [CONTENT] src/content/angelNumbers/en/1111.json — status: "draft", isPlaceholder: true, will be noindexed
⚠️ [CONTENT] src/content/angelNumbers/en/222.placeholder.json — status: "draft", isPlaceholder: true, will be noindexed

2 placeholder file(s) will be noindexed at build. Flip isPlaceholder=false and status="published" per file when content is finalized.
```

This is telemetry for the human operator — a reminder at each dev-run of how many placeholder files remain, so the "replace before deploy" step stays top-of-mind.

### noindex logic — `src/lib/seo.ts`

```ts
export function shouldNoindex(data: { status?: string; isPlaceholder?: boolean } | null): boolean {
  if (!data) return true;                                                           // no entry → safe default
  return data.status !== 'published' || data.isPlaceholder === true;                // OR logic
}
```

Usage pattern in BaseLayout:

```astro
---
interface Props { noindex?: boolean; /* + other SEO props */ }
const { noindex = true } = Astro.props;                                             // default safe = noindex
---
<head>
  {noindex && <meta name="robots" content="noindex, nofollow" />}
  {!noindex && <meta name="robots" content="index, follow" />}
</head>
```

- **Stubs** (home, hub, calculator): `noindex={true}` explicit.
- **Template `[number]/index.astro`**: `noindex={shouldNoindex(entry.data)}` — auto-resolved from JSON flags.
- **Principle: default safe = noindex.** Indexing requires a deliberate positive act.

### SEO schemas — `src/lib/seo.ts`

Three JSON-LD builders, all emitted on article pages:

```ts
buildArticleSchema(entry): object        // @type: Article, author, publisher, datePublished, dateModified
buildFaqSchema(faqItems): object         // @type: FAQPage, mainEntity[]
buildBreadcrumbSchema(crumbs): object    // @type: BreadcrumbList, itemListElement[]
```

`ArticleLayout.astro` concatenates the three (skipping FAQ if not present) into an array, passes to `BaseLayout` via `jsonLd` prop, which emits one `<script type="application/ld+json">` element containing the array.

---

## §4 — Components & Islands Inventory

### Full inventory

| # | Component | Type | Props API | Used in |
|---|---|---|---|---|
| 1 | `BaseLayout.astro` | Layout | `title, description, noindex=true, canonical?, ogImage?, jsonLd?: object[], activePillar?: string, auroraVariant?: 'default'\|'subtle'\|'dramatic', grainIntensity?: 'light'\|'default'\|'heavy'` — **owns Nav/Footer/Aurora/Grain rendering internally**; pages only override via props | All pages |
| 2 | `ArticleLayout.astro` | Layout | `entry, breadcrumb: Array<{label, href?}>` — computes noindex + JSON-LD from entry, forwards all SEO props to BaseLayout | `[number]/index.astro` |
| 3 | `Nav.astro` | Chrome | `activePillar?: string` — rendered by BaseLayout, activePillar forwarded | (internal to BaseLayout) |
| 4 | `Footer.astro` | Chrome | — rendered by BaseLayout | (internal to BaseLayout) |
| 5 | `AuroraBackground.astro` | Background | `variant?: 'default' \| 'subtle' \| 'dramatic'` — rendered by BaseLayout, variant forwarded via `auroraVariant` prop | (internal to BaseLayout) |
| 6 | `GrainOverlay.astro` | Background | `intensity?: 'light' \| 'default' \| 'heavy'` — rendered by BaseLayout, forwarded via `grainIntensity` prop | (internal to BaseLayout) |
| 7 | `Breadcrumb.astro` | Content | `items: Array<{label, href?}>` — last item has no href | ArticleLayout |
| 8 | `ArticleHero.astro` | Content | `eyebrow, number, tagline, meta?: Array<{icon, label}>` — shimmer applied to `number` | `[number]/index.astro` |
| 9 | `LeadParagraph.astro` | Content | `content: string` (markdown) — auto drop-cap extraction on first letter | `[number]/index.astro` |
| 10 | `ThemeCard.astro` | Content | `icon, title, excerpt, href` — `excerpt` rendered via `renderInline()` | `[number]/index.astro` |
| 11 | `NumberPill.astro` | Content | `number, label, href` — disabled variant when `href === '#'` | Hub, `[number]/index.astro` |
| 12 | `FeaturedQuote.astro` | Content | `quote: string` (markdown) | Inside article sections |
| 13 | `FaqSection.astro` | Content | `items: Array<{question, answer}>, heading?` — native `<details>/<summary>` | `[number]/index.astro` |
| 14 | `CallToAction.astro` | Content | `heading: string (md), body?: string (md), ctaLabel, ctaHref` | `[number]/index.astro` |
| 15 | `ScrollReveal.astro` | Animation | `delay?=0, distance?=40, as?='div'` + `<slot />` — vanilla `IntersectionObserver` | Wraps animated sections |
| 16 | `react/ScrollRevealMotion.tsx` | React island | Same props as ScrollReveal, identical API — **dormant in scope C**, declared but not used | Future stagger/physics cases |

**Total: 15 Astro components + 1 dormant React island. Zero hydrated islands on any scope-C page.**

### Key technical decisions

**ScrollReveal in pure Astro (not Motion island).** The fade-up-on-scroll effect is trivial via CSS transition + `IntersectionObserver`. A React island on ~30 occurrences per page would hydrate Motion (~20 KB) and delay LCP for zero UX benefit. `ScrollRevealMotion` exists as a React island with identical API for future edge cases (stagger groups, drag, spring physics) — migration is one import swap, no refactor.

**AnimatedNumber shimmer in pure CSS (no React island).** The mockup shimmer is achievable with `background-clip: text` + `@keyframes shimmer`. If a future requirement demands count-up, scale burst, or particle effects, that component can be built as a proper Motion island at that point.

**`<ArticleHero>` and `<LeadParagraph>` extracted as components.** While used once in scope C, they will be used on 500+ pages once content scales. Extracting now means one-file tweaks propagate to the whole site; leaving inline would force 500 file edits.

**`<NumberPill>` disabled variant details:**

```astro
<a href={href}
   class:list={['number-pill', { 'number-pill--disabled': href === '#' }]}
   aria-disabled={href === '#' ? 'true' : undefined}
   title={href === '#' ? 'Coming soon' : undefined}>
```

```css
.number-pill--disabled {
  opacity: 0.4;
  cursor: not-allowed;
  pointer-events: none;
}
```

Double-layer protection: `aria-disabled` for assistive tech, `pointer-events: none` to block visual clicks despite the `href` attribute.

### Page 1111 — component composition

`BaseLayout` owns Nav, Footer, AuroraBackground, and GrainOverlay rendering. Pages just pass content as children and override chrome via props (`activePillar`, `auroraVariant`, `grainIntensity`). This keeps page files focused on content and prevents drift across 500+ article pages.

```
<BaseLayout title={entry.data.title} description={entry.data.description}
            noindex={shouldNoindex(entry.data)}
            jsonLd={[articleSchema, faqSchema, breadcrumbSchema]}
            activePillar="angelNumbers"
            auroraVariant="default">

  <ArticleLayout entry={entry} breadcrumb={breadcrumb}>
    <ArticleHero eyebrow={entry.data.eyebrow}
                 number={entry.data.number}
                 tagline={entry.data.tagline}
                 meta={[…]} />

    <ScrollReveal><LeadParagraph content={entry.data.lead} /></ScrollReveal>

    <ScrollReveal>
      <section class="themes">
        {entry.data.themes.map(t => (
          <ThemeCard icon={t.icon} title={t.title} excerpt={t.excerpt}
                     href={pillarPath('angelNumbers', 'en', `${entry.data.number}/${t.slug}`)} />
        ))}
      </section>
    </ScrollReveal>

    {entry.data.sections.map(s => (
      <ScrollReveal>
        <section>
          <h2>{s.heading}</h2>
          {s.paragraphs.map(p => <p set:html={renderInline(p)} />)}
          {s.featuredQuote && <FeaturedQuote quote={s.featuredQuote} />}
        </section>
      </ScrollReveal>
    ))}

    {entry.data.faq && <ScrollReveal><FaqSection items={entry.data.faq} /></ScrollReveal>}

    <ScrollReveal>
      <section class="related">
        {relatedWithLinks.map(r => <NumberPill {...r} />)}
      </section>
    </ScrollReveal>

    <ScrollReveal>
      <CallToAction heading="…" body="…" ctaLabel="…" ctaHref={…} />
    </ScrollReveal>
  </ArticleLayout>

</BaseLayout>
```

### Stub pages — component composition

Nav / Footer / Aurora / Grain are implicit (rendered by BaseLayout). The "Page content" column shows only what each stub page adds inside the layout.

| Stub | Layout | Page content | noindex |
|---|---|---|---|
| `/` | BaseLayout | Inline `<h1>Celestari</h1>` + intro (2 sentences) + link to `pillarPath('angelNumbers')` | ✅ true |
| `/angel-numbers/` | BaseLayout (activePillar="angelNumbers") | Inline `<h1>` + intro + grid of 8 `<NumberPill>` (1111 and 222 real, 6 others `#`) | ✅ true |
| `/angel-numbers/calculator/` | BaseLayout (activePillar="angelNumbers") | Inline `<h1>Coming soon</h1>` + back link | ✅ true |

---

## §5 — Pages & Routing Strategy

### Pages built in scope C

| # | URL | Source | Type | noindex |
|---|---|---|---|---|
| 1 | `/` | `src/pages/index.astro` | Stub home | ✅ |
| 2 | `/angel-numbers/` | `src/pages/angel-numbers/index.astro` | Stub hub | ✅ |
| 3 | `/angel-numbers/calculator/` | `src/pages/angel-numbers/calculator/index.astro` | Stub coming soon | ✅ |
| 4 | `/angel-numbers/1111/` | `src/pages/angel-numbers/[number]/index.astro` | Article (template) | ✅ (status: draft) |
| 5 | `/angel-numbers/222/` | idem template | Article (template, dup placeholder) | ✅ (isPlaceholder: true) |

Total: 5 HTML files produced, 0 bytes of hydrated JS.

### `getStaticPaths()` — URL segment from data + collision guardrail

```ts
export async function getStaticPaths() {
  const entries = await getAllAngelNumbers('en');

  // Guardrail: detect duplicate numbers (two files claiming the same URL)
  const seen = new Map<string, string>();
  for (const entry of entries) {
    if (seen.has(entry.data.number)) {
      throw new Error(
        `Duplicate angel number "${entry.data.number}" in entries ` +
        `"${seen.get(entry.data.number)}" and "${entry.id}". ` +
        `Each angel number must have exactly one entry per locale.`,
      );
    }
    seen.set(entry.data.number, entry.id);
  }

  return entries.map((entry) => ({
    params: { number: entry.data.number },
    props: { entry },
  }));
}
```

**URL segment is `entry.data.number`, not the file id.** Side benefit: `1111.json` and `222.placeholder.json` both produce clean URLs (`/1111/`, `/222/`) without suffix-stripping logic.

### `src/config/i18n.ts` — future-ready slug mapping

```ts
export const DEFAULT_LOCALE = 'en' as const;

export const PILLAR_SLUGS = {
  en: {
    angelNumbers: 'angel-numbers',
    dreams: 'dreams',
    spiritAnimals: 'spirit-animals',
    crystals: 'crystals',
    signs: 'signs',
  },
  // Future locales added here:
  // fr: { angelNumbers: 'nombres-anges', dreams: 'reves', spiritAnimals: 'animaux-totems', crystals: 'cristaux', signs: 'signes' },
  // es: { angelNumbers: 'numeros-angel', dreams: 'suenos', ... },
} as const;

export type Pillar = keyof typeof PILLAR_SLUGS['en'];
export type Locale = keyof typeof PILLAR_SLUGS;

export function pillarSlug(pillar: Pillar, locale: Locale = DEFAULT_LOCALE): string {
  return PILLAR_SLUGS[locale][pillar];
}

export function pillarPath(pillar: Pillar, locale: Locale = DEFAULT_LOCALE, segment?: string): string {
  const prefix = locale === DEFAULT_LOCALE ? '' : `/${locale}`;
  const slug = pillarSlug(pillar, locale);
  return segment ? `${prefix}/${slug}/${segment}/` : `${prefix}/${slug}/`;
}
```

**All internal links from day 1 use `pillarPath()` rather than hardcoding `/angel-numbers/`.** Adding FR is: append the `fr` key to `PILLAR_SLUGS` — every internal link from FR pages automatically routes to `/fr/nombres-anges/...`.

### `astro.config.mjs`

```ts
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { placeholderWarning } from './src/integrations/placeholder-warning';

const SITE_URL =
  process.env.SITE_URL ||                       // manual override (prod, staging)
  process.env.CF_PAGES_URL ||                   // auto-injected by Cloudflare Pages (preview URLs)
  'http://localhost:4321';                      // dev local fallback

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  build: { format: 'directory' },
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    react(),
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en-US',
          // Added at rollout:
          // es: 'es-ES',
          // pt: 'pt-BR',
          // fr: 'fr-FR',
          // de: 'de-DE',
        },
      },
      // ⚠️ TODO before first real publication:
      // Filter out entries where data.status !== 'published' OR data.isPlaceholder === true.
      // See https://docs.astro.build/en/guides/integrations-guide/sitemap/#filter
      // filter: (page) => { ... },
    }),
    placeholderWarning(),
  ],
  vite: { plugins: [tailwindcss()] },
});
```

### `.env.example`

```
# SITE_URL overrides the site URL used for canonical links, sitemap, and OG meta.
# Cloudflare Pages injects CF_PAGES_URL automatically for preview deployments.
# Leave unset locally to use the dev fallback (http://localhost:4321).
#
# SITE_URL=https://celestari.example
```

### `public/robots.txt` (scope C — dev mode)

```
# ⚠️ DEV MODE — site-wide crawl blocked.
# Flip the directive below to "Allow: /" and add the Sitemap line when ready to publish.
User-agent: *
Disallow: /

# Sitemap: https://celestari.example/sitemap-index.xml
```

### `tsconfig.json` — path alias

```json
{
  "extends": "astro/tsconfigs/strict",
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

All intra-source imports use `@/` — e.g. `import Nav from '@/components/Nav.astro'`, `import { pillarPath } from '@/config/i18n'`.

---

## Appendix A — Decisions Trail

| # | Decision | Choice | Why |
|---|---|---|---|
| 1 | Session scope | Option C | Fastest validation of template scaling without legal-page boilerplate |
| 2 | Tailwind version | 4 (CSS-first `@theme`) | Modern 2026 default; no legacy config file; Vite plugin |
| 2b | Astro version | **6.x** (installed 2026-04-22, latest stable) — not 5.x as originally spec'd | v6 is current stable; legacy `type: 'data'` pattern removed in v6 → migrated to Content Layer API (loader-based) during Step 6. See Appendix D. |
| 3 | Output mode | Pure static (no adapter) | Calculator/DailySign are client-side; forms via Formspree later; no SSR need |
| 4 | i18n scaffolding | Scaffold now, EN only | Content structure and URL pattern retrofit cost is catastrophic at 500 pages |
| 5 | Translated slugs | Central `PILLAR_SLUGS` map + `pillarPath()` helper | Capability from day 1, zero refactor when FR/ES/PT arrive |
| 6 | Package manager | npm | Astro default, matches briefing |
| 7 | Motion library | `motion` package | Renamed from `framer-motion` by same team late 2024 |
| 8 | Fonts | Self-hosted `@fontsource-variable` latin-only | No FOUT, no Google Fonts request, minimized subset |
| 9 | Content format | JSON + Markdown inline | Structured data, scales to 500 uniform pages, no MDX overhead |
| 10 | Stubs strategy | Minimal stubs for home/hub/calculator (not other pillars) | Navigable site, validates simple-page layout, scope contained |
| 11 | `_warning` implementation | Field inside JSON object + filename suffix `.placeholder.json` | JSON doesn't allow comments (RFC 8259); field + filename = double visual signal |
| 12 | Background tokens naming | `--color-primary` not `--color-bg-primary` → class `bg-primary` | Avoids `bg-bg-primary` double-prefix |
| 13 | Text color tokens | `ink-primary/secondary/muted/disabled` | Stripe/Linear convention, avoids `text-text-*` |
| 14 | Aurora / Grain | Astro components with variant props | They add HTML structure |
| 15 | Shimmer / Drop-cap | Utility classes | They style existing HTML |
| 16 | `prefers-reduced-motion` | Disable drift + shimmer; keep fade-up | Respect a11y without erasing structural cues |
| 17 | Body content format | Markdown (`marked.parseInline`) | XSS prevention, translation friendliness, editorial UX |
| 18 | Authorship fields | Added to schema as optional | Zero refactor when personas are introduced at 30 pages |
| 19 | FAQ section | Schema-level support, optional, native `<details>/<summary>`, FAQPage JSON-LD | Top-3 2026 ranking pages all have FAQ; zero JS; SERP PAA capture |
| 20 | ScrollReveal | Astro component with vanilla IntersectionObserver `<script>` | CSS + IO sufficient; avoids Motion hydration on ~30 occurrences per page |
| 21 | ScrollRevealMotion | React island companion, same API, dormant in scope C | Flexibility for future stagger/physics without refactor |
| 22 | AnimatedNumber | Pure CSS shimmer, no island | Matches mockup, zero JS, perf benefit |
| 23 | `<ArticleHero>` / `<LeadParagraph>` | Extracted as components | 500+ pages will use them; tweak-once propagation |
| 24 | `<NumberPill>` disabled variant | opacity 0.4 + cursor + pointer-events + aria-disabled + title | Clear UX, no phantom clicks |
| 25 | URL segment source | `entry.data.number`, not filename id | Handles `.placeholder.json` suffix cleanly, no strip logic |
| 26 | Build-time collision guardrail | `getStaticPaths` throws on duplicate numbers per locale | Prevents silent URL clashes |
| 27 | Site URL | `process.env.SITE_URL ?? CF_PAGES_URL ?? localhost:4321` | Clean override path, Cloudflare preview URLs work automatically |
| 28 | Sitemap filter | Punted with visible TODO in `astro.config.mjs` | Not needed during dev (robots.txt blocks all); flag prominent for first publication |
| 29 | Sitemap i18n config | Pre-configured with BCP-47 locale mapping | Zero refactor when translations arrive |

---

## Appendix B — Out of Scope

The following are explicitly **NOT** part of this phase:

- Legal / about pages (about, contact, privacy-policy, terms, editorial-policy) — deferred to "Scope D"
- Real SEO content (article copy, meta descriptions, FAQ answers) — produced in parallel by user, independent of code
- Author personas / `reviewedBy` records — introduced at 30 real pages; schema already supports them
- 3D Spline scenes — reserved for future "signature" pages (home hero, pillar hubs); not in scope C
- Other pillar silos (dreams, spirit-animals, crystals, signs) — Phase 2+
- Other locales (es, pt, fr, de, …) — Phase 2+ (architecture is ready: content collections per-locale, `pillarPath()` helper, sitemap i18n config all prepared)
- Functional tools (calculator logic, daily-sign cookie persistence) — stubs only
- Affiliate integrations (Amazon) — reserved for Crystals pillar later
- Analytics / tracking (Cloudflare Web Analytics) — added once content is live
- Cookie banner — not needed given the RGPD-friendly analytics choice
- Service worker / PWA — not needed
- Formspree / newsletter integrations — forms are client-side-only when introduced
- Automated tests — none in scope C; introduced when logic complexity justifies them
- Sitemap filtering by status — `TODO` comment in `astro.config.mjs`; implemented at first real publication
- Persona photos, OG default image, final favicon / logo — placeholder visuals until branding is finalized
- **FloatingSparkles implemented in Step 16 addendum** — replaces the original mockup floating-stars concept with a gold variant. Component: `src/components/FloatingSparkles.astro`. Palette: 70% `var(--color-accent-gold)` / 30% `var(--color-accent-gold-glow)`. Sizes: random 1.5 / 2.5 / 4 px. ~25% of sparkles get a soft gold `box-shadow` halo. Double animation per sparkle: `sparkle-twinkle` (opacity 0.2 ↔ 0.9, 5–8s) + `sparkle-drift` (translateY -20 → 0 → +20px, 15–25s, smooth infinite loop via 0%/25%/75%/100% keyframes). Random per-sparkle `animation-delay` to prevent collective pulsation. Client-side generation in inline `<script>`, 40 desktop / 20 mobile (matchMedia 768px). Layered at z-index 1 between `AuroraBackground` (0) and `GrainOverlay` (100). `aria-hidden="true"`, `pointer-events: none` on both the wrapper and each sparkle (critical — without it, clicks on underlying CTAs would be blocked). GPU compositing via `will-change: transform, opacity` + `translateZ(0)` to avoid paint-bound jitter. `prefers-reduced-motion`: Option A — animations disabled, sparkles kept visible static at opacity 0.5.

---

## Appendix C — Next Milestones

Roadmap of phases after scope C:

1. **Scope D — Legal shell** *(small, fast)*
   - `about.astro`, `contact.astro`, `privacy-policy.astro`, `terms.astro`, `editorial-policy.astro`
   - Placeholder copy; real text written in parallel
   - Uses `BaseLayout` only; no `ArticleLayout`

2. **Scope E — First 30 published pages** *(content phase, not code)*
   - User produces real SEO content via Claude-assisted writing + manual rewrite
   - Per page: flip `isPlaceholder: false`, `status: 'published'`
   - Triggers: remove robots.txt blanket, implement sitemap filter, verify FAQ JSON-LD on real content

3. **Scope F — Persona / E-E-A-T rollout**
   - 1–3 author personas (Midjourney photos + bios)
   - `author` field populated on all published pages
   - Generate `/authors/[slug]/` pages
   - Add `reviewedBy` on key money pages

4. **Scope G — Pillar #2 (Dreams)**
   - Mirror `angelNumbers` structure: `src/content/dreams/en/[subject].json`
   - Same article template shape; pillar-specific theme-card vocabulary

5. **Scope H — First translation (ES or PT-BR)**
   - Add `es` (or `pt`) to `i18n.locales` + `PILLAR_SLUGS` + sitemap i18n map
   - Create `src/content/angelNumbers/es/` populated with translations
   - Activate catchall `src/pages/[lang]/[...path].astro` for translated slugs
   - Verify hreflang + sitemap i18n

6. **Scope I — Functional tools**
   - Angel Number Calculator (React island via `<ScrollRevealMotion>` sibling pattern)
   - Daily Sign (cookie-based persistence, small React island or vanilla JS)

7. **Scope J — Remaining pillars + locales**
   - Spirit Animals, Crystals, Signs pillars
   - FR, DE, then IT / NL / PL in waves
   - Affiliate integration on Crystals once it has 20+ published pages

---

## Appendix D — Open Questions / TODOs

Items flagged during design that may need resolution at implementation time or later:

- **Fontsource subset paths** — proposed `@fontsource-variable/fraunces/standard.css`, `.../standard-italic.css`, `@fontsource-variable/inter/wght.css`. Verify exact exported subset paths at install time; if the package's current version uses different naming (e.g. `latin.css`), log and adjust during implementation.
- **`keywords-angel-numbers-all.csv`** — not provided by user; generated during docs setup by concatenating easy + medium CSVs (dedup assumed already done in source).
- **`site: 'https://celestari.example'`** — placeholder domain. Env-driven fallback means zero code change when the real domain is chosen; just set `SITE_URL` in the Cloudflare Pages environment.
- **Sitemap `filter` option** — visible `⚠️ TODO` comment placed inside the sitemap integration config block in `astro.config.mjs`. Implement at first real publication; see inline comment for exact filter signature and reference URL.
- **`robots.txt` flip** — at first real publication: change `Disallow: /` → `Allow: /` and uncomment the `Sitemap:` line.
- **Favicon.svg** — placeholder gold star; real logo / favicon designed when brand identity is finalized.
- **Open Graph default image** — no default OG image in scope C; `BaseLayout` accepts `ogImage` prop. User to provide or I'll generate a placeholder gradient image at implementation.
- **Persona photos / reviewedBy records** — populated at scope F, not earlier.
- **Astro v6 / Content Layer migration** — Astro installed resolved to v6.1.8 (not 5.x as originally spec'd). Astro v6 removed the legacy `type: 'data'` Content Collections pattern. **Migration completed at Step 6 on 2026-04-22**: moved `src/content/config.ts` → `src/content.config.ts`, replaced `type: 'data'` with `loader: glob({ pattern: '**/*.json', base: './src/content/angelNumbers' })` from `astro/loaders`. Zod schema + `.refine()` contradiction guardrail unchanged. Entry ids preserved (`en/1111`, `en/222.placeholder`) → lib helpers in Step 8 require no changes. The Content Layer API also enables incremental builds — critical for the 500+ page target.
- **Pre-existing plan/spec typo: `defineConfig` import** — original draft imported `from 'astro'`, corrected to `from 'astro/config'` (canonical path since Astro 2.x). Fixed in a dedicated tiny commit during Step 6 execution.
- **Domain name decision** — `Celestari` is used as a placeholder brand name throughout the codebase and documentation (`.env.example` comment, `site:` fallback note, `robots.txt` sitemap example, `<Nav>` logo, page titles). The final brand name will be chosen before first real publication. Zero code changes required at that point — the `SITE_URL` env var handles the domain, and the brand string is localized to ~5 places that can be swapped via search & replace.

---

*End of specification.*
