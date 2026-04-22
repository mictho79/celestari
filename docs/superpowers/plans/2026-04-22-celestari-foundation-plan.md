# Celestari Foundation — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use `superpowers:subagent-driven-development` (recommended) or `superpowers:executing-plans` to implement this plan step-by-step. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Produce scope C of the Celestari SEO site: a working Astro 5 + Tailwind 4 foundation with 15 reusable components, the full article template rendering `/angel-numbers/1111/` and `/angel-numbers/222/` from Content Collections, plus 3 minimal stubs (home, hub, calculator). Zero React islands hydrated; every page ships `<meta name="robots" content="noindex,nofollow">`.

**Architecture:** Pure static Astro output (no adapter). Design tokens live in `src/styles/global.css` via TW4's `@theme` block. Content Collections drive the article template via typed JSON entries under `src/content/angelNumbers/en/`. `BaseLayout` owns Nav / Footer / Aurora / Grain internally; pages override via props. `src/lib/` holds pure data/SEO/markdown helpers, `src/config/i18n.ts` centralizes localized pillar slugs for future translations. A custom Astro integration logs placeholder content at dev server startup (one of 7 guardrails protecting against accidental publication).

**Tech Stack:** Astro 5, Tailwind 4 (via `@tailwindcss/vite`), TypeScript strict, React (installed but not hydrated in scope C), `motion` (dormant), `marked` (inline-only markdown), `@fontsource-variable/{fraunces,inter}`, `@astrojs/sitemap` (i18n-aware), `@astrojs/react`.

**Reference spec:** [`docs/superpowers/specs/2026-04-22-celestari-foundation-design.md`](../specs/2026-04-22-celestari-foundation-design.md) — the spec is the source of truth. This plan is the ordered playbook for turning it into code.

**Plan format:**

- 19 steps, each marked `[PAUSE]` or `[CHAIN]`.
- `[PAUSE]` = visible rendering or behavior to validate with the user before continuing.
- `[CHAIN]` = pure setup/config/internal — execute without pause, commit, continue.
- Every step ends with a git commit (conventional-commits style).
- No automated tests in scope C per spec (Appendix B).

---

## Phase map

| Phase | Steps | Type |
|---|---|---|
| A — Bootstrap | 1–5 | CHAIN (setup only) |
| B — Data layer | 6–9 | CHAIN |
| C — First render | 10–12 | CHAIN → **[PAUSE] at step 12** |
| D — Content components | 13–16 | CHAIN → **[PAUSE] at step 16** |
| E — Article template | 17 | **[PAUSE]** (the critical milestone) |
| F — Polish & verify | 18–19 | CHAIN → **[PAUSE] at step 19** |

Validation checkpoints: **4 pauses total** (steps 12, 16, 17, 19).

---

## Phase A — Bootstrap

### Step 1: Initialize repository and documentation tree `[CHAIN]`

**Files:**
- Create: `.gitignore`
- Create: `docs/reference/DESIGN_SYSTEM.md`
- Create: `docs/reference/mockups/angel-number-1111.html`
- Create: `docs/briefing/CLAUDE_CODE_BRIEFING.md`
- Create: `docs/seo/keywords-angel-numbers-easy.csv`
- Create: `docs/seo/keywords-angel-numbers-medium.csv`
- Create: `docs/seo/keywords-angel-numbers-all.csv` (concat of easy + medium)

- [ ] **1.1** Initialize git repository at project root:

```bash
git init
git branch -m main
```

- [ ] **1.2** Write `.gitignore`:

```
# dependencies
node_modules/

# build
dist/
.astro/

# environment
.env
.env.local
.env.*.local
!.env.example

# logs
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# OS / IDE
.DS_Store
Thumbs.db
.vscode/
.idea/

# cache
.cache/
.turbo/
```

- [ ] **1.3** Populate `docs/reference/DESIGN_SYSTEM.md` by transcribing the full content from the brainstorming conversation (the document the user pasted).

- [ ] **1.4** Populate `docs/reference/mockups/angel-number-1111.html` from the brainstorming conversation content.

- [ ] **1.5** Populate `docs/briefing/CLAUDE_CODE_BRIEFING.md` from the brainstorming conversation content.

- [ ] **1.6** Populate `docs/seo/keywords-angel-numbers-easy.csv` and `docs/seo/keywords-angel-numbers-medium.csv` from the brainstorming conversation content.

- [ ] **1.7** Generate `docs/seo/keywords-angel-numbers-all.csv` by concatenating easy + medium (keep the header row from `easy`, append data rows from both):

```bash
# Concat: all rows from easy (with header), then medium rows skipping its header
head -n 1 docs/seo/keywords-angel-numbers-easy.csv > docs/seo/keywords-angel-numbers-all.csv
tail -n +2 docs/seo/keywords-angel-numbers-easy.csv >> docs/seo/keywords-angel-numbers-all.csv
tail -n +2 docs/seo/keywords-angel-numbers-medium.csv >> docs/seo/keywords-angel-numbers-all.csv
```

- [ ] **1.8** Verify file tree:

```bash
ls -la docs/reference docs/briefing docs/seo docs/superpowers/specs docs/superpowers/plans
```
Expected: 2 files in reference/mockups parent (DESIGN_SYSTEM.md + mockups/), 1 in briefing, 3 in seo, 1 in specs, 1 in plans.

- [ ] **1.9** Commit:

```bash
git add .gitignore docs/
git commit -m "chore: initialize repo and populate docs tree (reference, briefing, seo, specs, plans)"
```

---

### Step 2: Install dependencies `[CHAIN]`

**Files:**
- Create: `package.json`

- [ ] **2.1** Create a minimal `package.json`:

```json
{
  "name": "celestari",
  "type": "module",
  "version": "0.0.1",
  "private": true,
  "scripts": {
    "dev": "astro dev",
    "build": "astro build",
    "preview": "astro preview",
    "astro": "astro"
  }
}
```

- [ ] **2.2** Install Astro + integrations:

```bash
npm install astro @astrojs/react @astrojs/sitemap
```

- [ ] **2.3** Install Tailwind 4 via Vite plugin:

```bash
npm install tailwindcss @tailwindcss/vite
```

- [ ] **2.4** Install React (for dormant islands) and `motion`:

```bash
npm install react react-dom motion
npm install -D @types/react @types/react-dom
```

- [ ] **2.5** Install content/SEO helpers:

```bash
npm install marked
```

- [ ] **2.6** Install self-hosted fonts (latin subsets only):

```bash
npm install @fontsource-variable/fraunces @fontsource-variable/inter
```

- [ ] **2.7** Verify the `motion` package (not `framer-motion`) resolves correctly:

```bash
node -e "console.log(require('motion/package.json').name, require('motion/package.json').version)"
```
Expected: `motion <version>`. If this errors or prints `framer-motion`, stop and flag — the renaming may not have completed for the installed version. The design spec requires `motion`.

- [ ] **2.8** Inspect fontsource subset paths (the plan assumes `standard.css`, `standard-italic.css` for Fraunces, `wght.css` for Inter — verify):

```bash
ls node_modules/@fontsource-variable/fraunces/
ls node_modules/@fontsource-variable/inter/
```
Expected: CSS files listed. If `standard.css`/`standard-italic.css`/`wght.css` do not exist, identify which latin-subset files do exist (likely `index.css` or `latin.css`) and use those paths in step 4.2. Log the actual paths used in the commit message.

- [ ] **2.9** Commit:

```bash
git add package.json package-lock.json
git commit -m "chore: install astro 5, tailwind 4, react, motion, marked, fontsource"
```

---

### Step 3: Scaffold Astro configuration `[CHAIN]`

**Files:**
- Create: `astro.config.mjs`
- Create: `tsconfig.json`
- Create: `.env.example`

- [ ] **3.1** Write `astro.config.mjs`:

```js
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { placeholderWarning } from './src/integrations/placeholder-warning';

const SITE_URL =
  process.env.SITE_URL ||                       // manual override (prod, staging)
  process.env.CF_PAGES_URL ||                   // auto-injected by Cloudflare Pages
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

Note: this file imports `./src/integrations/placeholder-warning` which does not yet exist — the Astro CLI will error on `dev`/`build` until step 9. That's expected in chain execution.

- [ ] **3.2** Write `tsconfig.json`:

```json
{
  "extends": "astro/tsconfigs/strict",
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    },
    "jsx": "react-jsx"
  }
}
```

- [ ] **3.3** Write `.env.example`:

```
# SITE_URL overrides the site URL used for canonical links, sitemap, and OG meta.
# Cloudflare Pages injects CF_PAGES_URL automatically for preview deployments.
# Leave unset locally to use the dev fallback (http://localhost:4321).
#
# SITE_URL=https://celestari.example
```

- [ ] **3.4** Commit:

```bash
git add astro.config.mjs tsconfig.json .env.example
git commit -m "chore(config): astro config with TW4 vite plugin, i18n scaffold, env-driven SITE_URL"
```

---

### Step 4: Establish design system in CSS `[CHAIN]`

**Files:**
- Create: `src/styles/global.css`

- [ ] **4.1** Create directory:

```bash
mkdir -p src/styles
```

- [ ] **4.2** Write `src/styles/global.css`:

```css
@import "tailwindcss";
@import "@fontsource-variable/fraunces/standard.css";
@import "@fontsource-variable/fraunces/standard-italic.css";
@import "@fontsource-variable/inter/wght.css";

@theme {
  /* ── Backgrounds ── */
  --color-deepest: #0F0A22;
  --color-primary: #1A1432;
  --color-surface: #241A44;
  --color-elevated: #2F2356;

  /* ── Accents ── */
  --color-accent-gold: #FFD36E;
  --color-accent-gold-glow: #FFDF94;
  --color-accent-lavender: #C4A5F5;

  /* ── Text / Ink ── */
  --color-ink-primary: #F8F5FF;
  --color-ink-secondary: #C9C2E0;
  --color-ink-muted: #8B82AB;
  --color-ink-disabled: #5D5578;

  /* ── Borders ── */
  --color-border-subtle: #2F2555;
  --color-border-glow: rgb(255 211 110 / 0.25);

  /* ── Fonts ── */
  --font-display: 'Fraunces Variable', 'Fraunces', serif;
  --font-body: 'Inter Variable', 'Inter', system-ui, sans-serif;

  /* ── Fluid type scale ── */
  --text-hero: clamp(3.5rem, 10vw, 8rem);
  --text-h1: clamp(2.5rem, 6vw, 4.5rem);
  --text-h2: clamp(1.75rem, 3.5vw, 2.75rem);
  --text-h3: clamp(1.25rem, 2.5vw, 1.75rem);

  /* ── Shadows ── */
  --shadow-cosmic: 0 20px 60px -15px rgb(15 10 34 / 0.67);
  --shadow-gold-glow: 0 0 40px -5px rgb(255 211 110 / 0.4);
  --shadow-card-hover: 0 30px 80px -15px rgb(15 10 34 / 0.8), 0 0 40px -5px rgb(255 211 110 / 0.2);

  /* ── Easings ── */
  --ease-smooth: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-expo: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-dramatic: cubic-bezier(0.7, 0, 0.3, 1);

  /* ── Animations ── */
  --animate-drift: drift 20s ease-in-out infinite;
  --animate-shimmer: shimmer 4s linear infinite;
  --animate-fade-up: fadeUp 800ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

@keyframes drift {
  0%, 100% { transform: translate(0, 0) scale(1); }
  50% { transform: translate(60px, -40px) scale(1.15); }
}
@keyframes shimmer {
  0% { background-position: 100% 0; }
  100% { background-position: -100% 0; }
}
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}

@layer base {
  html { scroll-behavior: smooth; }
  body {
    font-family: var(--font-body);
    background: var(--color-primary);
    color: var(--color-ink-primary);
    line-height: 1.7;
    min-height: 100dvh;
    position: relative;
    overflow-x: hidden;
  }

  @media (prefers-reduced-motion: reduce) {
    .aurora-bg::before,
    .aurora-bg::after,
    .shimmer-text {
      animation: none !important;
    }
    /* fade-up scroll reveal: KEPT — structural indicator, not decorative */
  }
}

@layer utilities {
  /* AURORA BACKGROUND — rendered by <AuroraBackground> component */
  .aurora-bg {
    position: fixed;
    inset: 0;
    overflow: hidden;
    z-index: 0;
    pointer-events: none;
  }
  .aurora-bg::before,
  .aurora-bg::after {
    content: '';
    position: absolute;
    border-radius: 50%;
    filter: blur(120px);
    opacity: 0.35;
    mix-blend-mode: screen;
    animation: drift 22s ease-in-out infinite;
  }
  .aurora-bg::before {
    width: 700px; height: 700px;
    background: radial-gradient(circle, var(--color-accent-lavender), transparent 70%);
    top: -250px; left: -150px;
  }
  .aurora-bg::after {
    width: 600px; height: 600px;
    background: radial-gradient(circle, var(--color-accent-gold), transparent 70%);
    bottom: -200px; right: -150px;
    animation-delay: -11s;
  }
  .aurora-bg--subtle::before,
  .aurora-bg--subtle::after { opacity: 0.2; filter: blur(140px); }
  .aurora-bg--dramatic::before,
  .aurora-bg--dramatic::after { opacity: 0.5; filter: blur(100px); }

  /* GRAIN OVERLAY — rendered by <GrainOverlay> component */
  .grain-overlay {
    position: fixed;
    inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E");
    opacity: 0.06;
    pointer-events: none;
    mix-blend-mode: overlay;
    z-index: 100;
  }
  .grain-overlay--light { opacity: 0.03; }
  .grain-overlay--heavy { opacity: 0.1; }

  /* SHIMMER TEXT — applied to <h1>, <span>, any text element */
  .shimmer-text {
    background: linear-gradient(
      110deg,
      var(--color-accent-gold) 0%,
      var(--color-accent-gold-glow) 40%,
      var(--color-ink-primary) 50%,
      var(--color-accent-gold-glow) 60%,
      var(--color-accent-gold) 100%
    );
    background-size: 200% 100%;
    background-clip: text;
    -webkit-background-clip: text;
    color: transparent;
    animation: shimmer 6s linear infinite;
  }
}
```

Reminder: if step 2.8 found different fontsource subset paths, update the three `@import "@fontsource-variable/..."` lines at the top accordingly.

- [ ] **4.3** Commit:

```bash
git add src/styles/global.css
git commit -m "feat(styles): global.css with TW4 @theme tokens, keyframes, reduced-motion, signature utility classes"
```

---

### Step 5: Create public static assets `[CHAIN]`

**Files:**
- Create: `public/robots.txt`
- Create: `public/favicon.svg`

- [ ] **5.1** Create directory:

```bash
mkdir -p public
```

- [ ] **5.2** Write `public/robots.txt`:

```
# ⚠️ DEV MODE — site-wide crawl blocked.
# Flip the directive below to "Allow: /" and add the Sitemap line when ready to publish.
User-agent: *
Disallow: /

# Sitemap: https://celestari.example/sitemap-index.xml
```

- [ ] **5.3** Write placeholder `public/favicon.svg` (gold star):

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <path d="M16 2 l4 10 l10 1 l-7.5 6.5 l2 10 l-8.5 -5 l-8.5 5 l2 -10 l-7.5 -6.5 l10 -1 z" fill="#FFD36E" stroke="#1A1432" stroke-width="1"/>
</svg>
```

- [ ] **5.4** Commit:

```bash
git add public/robots.txt public/favicon.svg
git commit -m "chore(public): blanket disallow robots.txt + placeholder favicon"
```

---

## Phase B — Data layer

### Step 6: Define Content Collections schema `[CHAIN]`

> **Updated 2026-04-22 during execution**: migrated to Astro v6 Content Layer API (loader-based pattern). Original plan used legacy `type: 'data'` which was removed in v6. See Appendix D of the spec for full migration notes. Entry ids are preserved (`en/1111`, `en/222.placeholder`), so Step 8 helpers work unchanged.

**Files:**
- Create: `src/content.config.ts` (note: NOT inside `src/content/` subfolder in v6)

- [ ] **6.1** No directory creation needed (file goes directly at `src/content.config.ts`). The `src/content/` directory will be created implicitly at Step 7 when adding angelNumbers/ subfolder.

- [ ] **6.2** Write `src/content.config.ts`:

```ts
import { defineCollection, z } from 'astro:content';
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
```

- [ ] **6.3** Commit:

```bash
git add src/content/config.ts
git commit -m "feat(content): zod schema for angelNumbers with 7th guardrail (.refine placeholder/published contradiction)"
```

---

### Step 7: Write placeholder content JSON files `[CHAIN]`

**Files:**
- Create: `src/content/angelNumbers/en/1111.json`
- Create: `src/content/angelNumbers/en/222.placeholder.json`

- [ ] **7.1** Create directory:

```bash
mkdir -p src/content/angelNumbers/en
```

- [ ] **7.2** Write `src/content/angelNumbers/en/1111.json` (full placeholder content, coherent but generic — see spec §3 "Placeholder content files" for the complete JSON):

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

- [ ] **7.3** Generate `src/content/angelNumbers/en/222.placeholder.json` by copying `1111.json` and find-&-replacing `1111` → `222` in every text field. Change only the `_warning` field manually to reflect the duplication:

```
"_warning": "⚠️ DUPLICATED PLACEHOLDER — copy of 1111.json with \"1111\" → \"222\" find & replace only. Used to validate the [number]/index.astro template scales. Semantically inaccurate (real 222 meaning ≠ real 1111 meaning). Replace with real 222 content before deploy.",
```

Concrete recipe for 7.3:

```bash
# From project root, copy and transform:
cp src/content/angelNumbers/en/1111.json src/content/angelNumbers/en/222.placeholder.json
# Then open 222.placeholder.json and:
#   (a) Replace every "1111" with "222" in string values
#   (b) Replace the _warning string with the duplication warning above
```

Or, scripted (sed works on Windows Git Bash):

```bash
cp src/content/angelNumbers/en/1111.json src/content/angelNumbers/en/222.placeholder.json
sed -i 's/1111/222/g' src/content/angelNumbers/en/222.placeholder.json
# Then manually edit only the _warning field to the duplication message.
```

- [ ] **7.4** Commit:

```bash
git add src/content/angelNumbers/
git commit -m "feat(content): placeholder JSON for 1111 + duplicated 222.placeholder.json for template test"
```

---

### Step 8: Create config and lib helpers `[CHAIN]`

**Files:**
- Create: `src/config/i18n.ts`
- Create: `src/lib/content.ts`
- Create: `src/lib/seo.ts`
- Create: `src/lib/markdown.ts`

- [ ] **8.1** Create directories:

```bash
mkdir -p src/config src/lib
```

- [ ] **8.2** Write `src/config/i18n.ts`:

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
  // es: { angelNumbers: 'numeros-angel', dreams: 'suenos', spiritAnimals: 'animales-espirituales', crystals: 'cristales', signs: 'signos' },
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

- [ ] **8.3** Write `src/lib/markdown.ts`:

```ts
import { marked } from 'marked';

export function renderInline(md: string): string {
  if (!md) return '';
  const result = marked.parseInline(md, { breaks: false, gfm: false });
  return typeof result === 'string' ? result : '';
}
```

- [ ] **8.4** Write `src/lib/content.ts`:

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

- [ ] **8.5** Write `src/lib/seo.ts`:

```ts
import type { AngelNumberEntry } from './content';

export function shouldNoindex(
  data: { status?: string; isPlaceholder?: boolean } | null,
): boolean {
  if (!data) return true;
  return data.status !== 'published' || data.isPlaceholder === true;
}

export function buildArticleSchema(entry: AngelNumberEntry, pageUrl: string): object {
  const { data } = entry;
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: data.title,
    description: data.description,
    datePublished: data.publishedDate,
    dateModified: data.lastUpdated,
    mainEntityOfPage: { '@type': 'WebPage', '@id': pageUrl },
    ...(data.author && {
      author: { '@type': 'Person', name: data.author.name },
    }),
    publisher: {
      '@type': 'Organization',
      name: 'Celestari',
    },
  };
}

export function buildFaqSchema(faq: Array<{ question: string; answer: string }>): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}

export function buildBreadcrumbSchema(
  crumbs: Array<{ label: string; href?: string }>,
  siteUrl: string,
): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: crumb.label,
      ...(crumb.href && { item: new URL(crumb.href, siteUrl).href }),
    })),
  };
}
```

- [ ] **8.6** Commit:

```bash
git add src/config/ src/lib/
git commit -m "feat(lib): i18n helpers (pillarPath), data access, SEO schema builders, markdown inline renderer"
```

---

### Step 9: Build placeholder-warning Astro integration `[CHAIN]`

**Files:**
- Create: `src/integrations/placeholder-warning.ts`

- [ ] **9.1** Create directory:

```bash
mkdir -p src/integrations
```

- [ ] **9.2** Write `src/integrations/placeholder-warning.ts`:

```ts
import type { AstroIntegration } from 'astro';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

export function placeholderWarning(): AstroIntegration {
  return {
    name: 'placeholder-warning',
    hooks: {
      'astro:server:setup': ({ logger }) => {
        const root = process.cwd();
        const contentDir = join(root, 'src', 'content');
        const found: Array<{ file: string; status: string }> = [];

        walk(contentDir, (file) => {
          if (!file.endsWith('.json')) return;
          try {
            const data = JSON.parse(readFileSync(file, 'utf-8'));
            if (data?.isPlaceholder === true) {
              found.push({
                file: relative(root, file).replace(/\\/g, '/'),
                status: String(data.status ?? 'unknown'),
              });
            }
          } catch {
            // skip files that don't parse as JSON
          }
        });

        if (found.length === 0) {
          logger.info('✅ No placeholder content files detected.');
          return;
        }

        for (const { file, status } of found) {
          logger.warn(
            `⚠️  [CONTENT] ${file} — status: "${status}", isPlaceholder: true, will be noindexed`,
          );
        }
        logger.warn(
          `${found.length} placeholder file(s) will be noindexed at build. Flip isPlaceholder=false and status="published" per file when content is finalized.`,
        );
      },
    },
  };
}

function walk(dir: string, visit: (file: string) => void): void {
  let entries: string[];
  try {
    entries = readdirSync(dir);
  } catch {
    return;
  }
  for (const entry of entries) {
    const path = join(dir, entry);
    let s;
    try {
      s = statSync(path);
    } catch {
      continue;
    }
    if (s.isDirectory()) walk(path, visit);
    else visit(path);
  }
}
```

- [ ] **9.3** Verify config imports resolve now that the integration exists:

```bash
npx astro check
```
Expected: No TypeScript errors. (Warnings acceptable if some components referenced in future pages don't exist yet, but the config itself must be valid.)

- [ ] **9.4** Commit:

```bash
git add src/integrations/
git commit -m "feat(integrations): placeholder-warning astro integration (dev server startup logger)"
```

---

## Phase C — First render

### Step 10: Create AuroraBackground and GrainOverlay components `[CHAIN]`

**Files:**
- Create: `src/components/AuroraBackground.astro`
- Create: `src/components/GrainOverlay.astro`

- [ ] **10.1** Create directory:

```bash
mkdir -p src/components
```

- [ ] **10.2** Write `src/components/AuroraBackground.astro`:

```astro
---
interface Props {
  variant?: 'default' | 'subtle' | 'dramatic';
}
const { variant = 'default' } = Astro.props;
---
<div
  class:list={['aurora-bg', variant !== 'default' && `aurora-bg--${variant}`]}
  aria-hidden="true"
/>
```

- [ ] **10.3** Write `src/components/GrainOverlay.astro`:

```astro
---
interface Props {
  intensity?: 'light' | 'default' | 'heavy';
}
const { intensity = 'default' } = Astro.props;
---
<div
  class:list={['grain-overlay', intensity !== 'default' && `grain-overlay--${intensity}`]}
  aria-hidden="true"
/>
```

- [ ] **10.4** Commit:

```bash
git add src/components/AuroraBackground.astro src/components/GrainOverlay.astro
git commit -m "feat(components): AuroraBackground and GrainOverlay with variant/intensity props"
```

---

### Step 11: Create Nav and Footer components `[CHAIN]`

**Files:**
- Create: `src/components/Nav.astro`
- Create: `src/components/Footer.astro`

- [ ] **11.1** Write `src/components/Nav.astro`:

```astro
---
import { pillarPath, type Pillar } from '@/config/i18n';

interface Props {
  activePillar?: Pillar;
}
const { activePillar } = Astro.props;

const pillars: Array<{ key: Pillar; label: string }> = [
  { key: 'angelNumbers', label: 'Angel Numbers' },
  { key: 'dreams', label: 'Dreams' },
  { key: 'spiritAnimals', label: 'Spirit Animals' },
  { key: 'crystals', label: 'Crystals' },
  { key: 'signs', label: 'Signs' },
];
---
<nav class="site-nav" aria-label="Primary">
  <div class="site-nav__inner">
    <a href="/" class="site-nav__logo">Celestari</a>
    <ul class="site-nav__links">
      {pillars.map((p) => (
        <li>
          <a
            href={pillarPath(p.key)}
            class:list={['site-nav__link', { 'site-nav__link--active': activePillar === p.key }]}
            aria-current={activePillar === p.key ? 'page' : undefined}
          >
            {p.label}
          </a>
        </li>
      ))}
    </ul>
    {/* Language switcher slot — hidden while locales.length === 1. Re-enable when translations exist. */}
    {/* <LanguageSwitcher /> */}
  </div>
</nav>

<style>
  .site-nav {
    position: fixed;
    top: 0; left: 0; right: 0;
    z-index: 50;
    background: rgb(26 20 50 / 0.7);
    backdrop-filter: blur(24px);
    -webkit-backdrop-filter: blur(24px);
    border-bottom: 1px solid rgb(47 37 85 / 0.5);
  }
  .site-nav__inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    max-width: 1200px;
    margin: 0 auto;
    padding: 20px 48px;
  }
  .site-nav__logo {
    font-family: var(--font-display);
    font-weight: 600;
    font-size: 22px;
    letter-spacing: -0.02em;
    font-variation-settings: "SOFT" 50;
    background: linear-gradient(135deg, var(--color-accent-gold), var(--color-accent-gold-glow));
    background-clip: text;
    -webkit-background-clip: text;
    color: transparent;
    text-decoration: none;
  }
  .site-nav__links {
    display: flex;
    gap: 40px;
    list-style: none;
    margin: 0;
    padding: 0;
  }
  .site-nav__link {
    font-family: var(--font-body);
    font-size: 14px;
    font-weight: 500;
    letter-spacing: 0.02em;
    color: var(--color-ink-secondary);
    text-decoration: none;
    text-transform: uppercase;
    transition: color 300ms var(--ease-smooth);
  }
  .site-nav__link:hover,
  .site-nav__link--active {
    color: var(--color-accent-gold);
  }
  @media (max-width: 768px) {
    .site-nav__inner { padding: 16px 24px; }
    .site-nav__links { display: none; }
  }
</style>
```

- [ ] **11.2** Write `src/components/Footer.astro`:

```astro
---
---
<footer class="site-footer">
  <div class="site-footer__inner">
    <p class="site-footer__copy">
      © 2026 Celestari. A compagnon for spiritual meanings.
    </p>
    <ul class="site-footer__links">
      <li><a href="#">About</a></li>
      <li><a href="#">Editorial Policy</a></li>
      <li><a href="#">Contact</a></li>
      <li><a href="#">Privacy</a></li>
      <li><a href="#">Terms</a></li>
    </ul>
  </div>
</footer>

<style>
  .site-footer {
    position: relative;
    z-index: 1;
    padding: 48px 24px 64px;
    border-top: 1px solid var(--color-border-subtle);
    margin-top: 120px;
  }
  .site-footer__inner {
    max-width: 1200px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    gap: 16px;
    align-items: center;
  }
  .site-footer__copy {
    color: var(--color-ink-muted);
    font-size: 13px;
    text-align: center;
    margin: 0;
  }
  .site-footer__links {
    display: flex;
    gap: 24px;
    list-style: none;
    margin: 0;
    padding: 0;
    flex-wrap: wrap;
    justify-content: center;
  }
  .site-footer__links a {
    color: var(--color-ink-muted);
    font-size: 13px;
    text-decoration: none;
    transition: color 200ms;
  }
  .site-footer__links a:hover { color: var(--color-accent-gold); }
</style>
```

- [ ] **11.3** Commit:

```bash
git add src/components/Nav.astro src/components/Footer.astro
git commit -m "feat(components): Nav (glassmorphic, 5 pillar links, activePillar prop) and Footer"
```

---

### Step 12: Create BaseLayout and render first stub page (Home) `[PAUSE]`

**Files:**
- Create: `src/layouts/BaseLayout.astro`
- Create: `src/pages/index.astro`

**This is the first visual checkpoint. After this step, `npm run dev` serves `/` with nav + footer + aurora + grain background rendered.**

- [ ] **12.1** Create directories:

```bash
mkdir -p src/layouts src/pages
```

- [ ] **12.2** Write `src/layouts/BaseLayout.astro`:

```astro
---
import '@/styles/global.css';
import Nav from '@/components/Nav.astro';
import Footer from '@/components/Footer.astro';
import AuroraBackground from '@/components/AuroraBackground.astro';
import GrainOverlay from '@/components/GrainOverlay.astro';
import type { Pillar } from '@/config/i18n';

interface Props {
  title: string;
  description: string;
  noindex?: boolean;
  canonical?: string;
  ogImage?: string;
  jsonLd?: object[];
  activePillar?: Pillar;
  auroraVariant?: 'default' | 'subtle' | 'dramatic';
  grainIntensity?: 'light' | 'default' | 'heavy';
}

const {
  title,
  description,
  noindex = true,
  canonical,
  ogImage,
  jsonLd,
  activePillar,
  auroraVariant = 'default',
  grainIntensity = 'default',
} = Astro.props;

const canonicalUrl = canonical ?? new URL(Astro.url.pathname, Astro.site).href;
---
<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>{title}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href={canonicalUrl} />
  {noindex
    ? <meta name="robots" content="noindex, nofollow" />
    : <meta name="robots" content="index, follow" />}
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:url" content={canonicalUrl} />
  <meta property="og:type" content="website" />
  {ogImage && <meta property="og:image" content={ogImage} />}
  <meta name="twitter:card" content="summary_large_image" />
  {jsonLd && jsonLd.length > 0 && (
    <script type="application/ld+json" set:html={JSON.stringify(jsonLd)} />
  )}
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
</head>
<body>
  <AuroraBackground variant={auroraVariant} />
  <GrainOverlay intensity={grainIntensity} />
  <Nav activePillar={activePillar} />
  <main>
    <slot />
  </main>
  <Footer />
</body>
</html>
```

- [ ] **12.3** Write `src/pages/index.astro` (home stub):

```astro
---
import BaseLayout from '@/layouts/BaseLayout.astro';
import { pillarPath } from '@/config/i18n';
---
<BaseLayout
  title="Celestari — Spiritual Meanings, Dreams & Angel Numbers"
  description="Discover the spiritual meaning of angel numbers, dreams, spirit animals, crystals, and signs. A compagnon for your spiritual journey."
  noindex={true}
>
  <section class="home-stub">
    <h1>Celestari</h1>
    <p>A compagnon for spiritual meanings. Explore angel numbers, dreams, spirit animals, crystals, and signs.</p>
    <a href={pillarPath('angelNumbers')} class="home-stub__cta">→ Explore Angel Numbers</a>
  </section>
</BaseLayout>

<style>
  .home-stub {
    position: relative;
    z-index: 1;
    max-width: 720px;
    margin: 0 auto;
    padding: 160px 24px 120px;
    text-align: center;
  }
  .home-stub h1 {
    font-family: var(--font-display);
    font-size: var(--text-h1);
    font-weight: 400;
    letter-spacing: -0.02em;
    margin: 0 0 32px;
    background: linear-gradient(135deg, var(--color-accent-gold), var(--color-accent-gold-glow));
    background-clip: text;
    -webkit-background-clip: text;
    color: transparent;
  }
  .home-stub p {
    color: var(--color-ink-secondary);
    font-size: 18px;
    max-width: 540px;
    margin: 0 auto 40px;
  }
  .home-stub__cta {
    color: var(--color-accent-gold);
    text-decoration: none;
    font-size: 16px;
    font-weight: 500;
    transition: opacity 200ms;
  }
  .home-stub__cta:hover { opacity: 0.8; }
</style>
```

- [ ] **12.4** Start dev server:

```bash
npm run dev
```

- [ ] **12.5** Verify in browser at `http://localhost:4321/`:

  - [ ] "Celestari" displayed in Fraunces serif with gold gradient
  - [ ] Aurora blobs drifting in background (lavender top-left, gold bottom-right)
  - [ ] Fine grain texture overlay visible
  - [ ] Fixed top navigation with "Celestari" logo and 5 pillar links
  - [ ] Footer at bottom with legal links (all href="#")
  - [ ] Link "→ Explore Angel Numbers" visible (clicking it will 404 — that's expected until step 16)
  - [ ] View page source: confirm `<meta name="robots" content="noindex, nofollow">` present
  - [ ] Console: look for the `⚠️ [CONTENT]` warnings from `placeholder-warning` integration listing 1111.json and 222.placeholder.json

- [ ] **12.6** Stop dev server (Ctrl+C).

- [ ] **12.7** 🛑 **PAUSE — show the user the rendered home page**. Only proceed after the user validates the visual output.

- [ ] **12.8** Commit:

```bash
git add src/layouts/BaseLayout.astro src/pages/index.astro
git commit -m "feat(layout+page): BaseLayout (owns Nav/Footer/Aurora/Grain via props) + home stub"
```

---

## Phase D — Content components

### Step 13: Create ScrollReveal and ScrollRevealMotion `[CHAIN]`

**Files:**
- Create: `src/components/ScrollReveal.astro`
- Create: `src/components/react/ScrollRevealMotion.tsx`

- [ ] **13.1** Create directory:

```bash
mkdir -p src/components/react
```

- [ ] **13.2** Write `src/components/ScrollReveal.astro`:

```astro
---
interface Props {
  delay?: number;
  distance?: number;
  as?: string;
}
const { delay = 0, distance = 40, as: Tag = 'div' } = Astro.props;
---
<Tag class="scroll-reveal" style={`--sr-delay: ${delay}ms; --sr-distance: ${distance}px;`}>
  <slot />
</Tag>

<script>
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('scroll-reveal--visible');
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.1 },
  );
  document.querySelectorAll('.scroll-reveal').forEach((el) => observer.observe(el));
</script>

<style>
  .scroll-reveal {
    opacity: 0;
    transform: translateY(var(--sr-distance, 40px));
    transition:
      opacity 800ms var(--ease-expo),
      transform 800ms var(--ease-expo);
    transition-delay: var(--sr-delay, 0ms);
  }
  .scroll-reveal--visible {
    opacity: 1;
    transform: translateY(0);
  }
  @media (prefers-reduced-motion: reduce) {
    .scroll-reveal {
      opacity: 1;
      transform: none;
      transition: none;
    }
  }
</style>
```

- [ ] **13.3** Write `src/components/react/ScrollRevealMotion.tsx` (dormant island — declared for future use, not hydrated in scope C):

```tsx
import type { ReactNode } from 'react';
import { motion } from 'motion/react';

interface Props {
  children: ReactNode;
  delay?: number;
  distance?: number;
}

/**
 * React island companion to <ScrollReveal>. Same visual API, same props.
 * Use this ONLY when you need Motion-specific features (stagger groups,
 * spring physics, drag). For plain fade-up on scroll, prefer <ScrollReveal>
 * (Astro-only, zero JS).
 */
export default function ScrollRevealMotion({ children, delay = 0, distance = 40 }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.8, delay: delay / 1000, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
```

- [ ] **13.4** Commit:

```bash
git add src/components/ScrollReveal.astro src/components/react/ScrollRevealMotion.tsx
git commit -m "feat(components): ScrollReveal (Astro + IntersectionObserver) + ScrollRevealMotion (dormant React island twin)"
```

---

### Step 14: Create ArticleHero, LeadParagraph, Breadcrumb `[CHAIN]`

**Files:**
- Create: `src/components/ArticleHero.astro`
- Create: `src/components/LeadParagraph.astro`
- Create: `src/components/Breadcrumb.astro`

- [ ] **14.1** Write `src/components/ArticleHero.astro`:

```astro
---
import { renderInline } from '@/lib/markdown';

interface Props {
  eyebrow: string;
  number: string;
  tagline: string;
  meta?: Array<{ icon: string; label: string }>;
}
const { eyebrow, number, tagline, meta = [] } = Astro.props;
---
<section class="article-hero">
  <p class="article-hero__eyebrow">{eyebrow}</p>
  <h1 class="article-hero__number shimmer-text">{number}</h1>
  <p class="article-hero__tagline" set:html={renderInline(tagline)} />
  {meta.length > 0 && (
    <div class="article-hero__meta">
      {meta.map((m, i) => (
        <>
          <span class="article-hero__meta-item">
            <span aria-hidden="true">{m.icon}</span> {m.label}
          </span>
          {i < meta.length - 1 && (
            <span class="article-hero__meta-dot" aria-hidden="true">·</span>
          )}
        </>
      ))}
    </div>
  )}
</section>

<style>
  .article-hero {
    text-align: center;
    margin: 0 0 96px;
    position: relative;
    z-index: 1;
  }
  .article-hero__eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--color-accent-gold);
    margin: 0 0 32px;
  }
  .article-hero__eyebrow::before {
    content: '';
    width: 40px;
    height: 1px;
    background: var(--color-accent-gold);
  }
  .article-hero__number {
    font-family: var(--font-display);
    font-weight: 300;
    font-style: italic;
    font-size: var(--text-hero);
    line-height: 0.9;
    letter-spacing: -0.05em;
    font-variation-settings: "SOFT" 100, "opsz" 144;
    margin: 0 0 24px;
    filter: drop-shadow(0 0 60px rgb(255 211 110 / 0.2));
  }
  .article-hero__tagline {
    font-family: var(--font-display);
    font-weight: 400;
    font-size: clamp(1.75rem, 4vw, 2.75rem);
    line-height: 1.15;
    letter-spacing: -0.02em;
    font-variation-settings: "SOFT" 50;
    color: var(--color-ink-primary);
    max-width: 800px;
    margin: 0 auto 32px;
  }
  .article-hero__tagline :global(em) {
    font-style: italic;
    color: var(--color-accent-gold);
    font-weight: 300;
  }
  .article-hero__meta {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 16px;
    font-size: 13px;
    color: var(--color-ink-muted);
    font-weight: 500;
    flex-wrap: wrap;
  }
  .article-hero__meta-item {
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }
  .article-hero__meta-dot {
    color: var(--color-ink-muted);
  }
</style>
```

- [ ] **14.2** Write `src/components/LeadParagraph.astro`:

```astro
---
import { renderInline } from '@/lib/markdown';

interface Props {
  content: string;
}
const { content } = Astro.props;

const firstChar = content.charAt(0);
const rest = content.slice(1);
---
<p class="lead">
  <span class="drop-cap">{firstChar}</span><Fragment set:html={renderInline(rest)} />
</p>

<style>
  .lead {
    max-width: 720px;
    margin: 0 auto 128px;
    font-size: 20px;
    line-height: 1.7;
    color: var(--color-ink-secondary);
    text-align: left;
    font-weight: 400;
    position: relative;
    z-index: 1;
  }
  .lead :global(strong) {
    color: var(--color-ink-primary);
    font-weight: 600;
  }
  .lead :global(em) {
    color: var(--color-accent-lavender);
    font-style: italic;
  }
  .drop-cap {
    font-family: var(--font-display);
    font-weight: 300;
    font-style: italic;
    font-size: 4.5em;
    float: left;
    line-height: 0.85;
    padding: 8px 14px 0 0;
    color: var(--color-accent-gold);
    font-variation-settings: "SOFT" 100;
  }
</style>
```

- [ ] **14.3** Write `src/components/Breadcrumb.astro`:

```astro
---
interface Props {
  items: Array<{ label: string; href?: string }>;
}
const { items } = Astro.props;
---
<nav class="breadcrumb" aria-label="Breadcrumb">
  <ol>
    {items.map((item, i) => (
      <>
        <li>
          {item.href
            ? <a href={item.href}>{item.label}</a>
            : <span aria-current="page">{item.label}</span>
          }
        </li>
        {i < items.length - 1 && <li class="breadcrumb__sep" aria-hidden="true">/</li>}
      </>
    ))}
  </ol>
</nav>

<style>
  .breadcrumb {
    margin: 0 0 48px;
    font-size: 13px;
    font-weight: 500;
  }
  .breadcrumb ol {
    display: flex;
    gap: 12px;
    list-style: none;
    padding: 0;
    margin: 0;
    flex-wrap: wrap;
  }
  .breadcrumb a {
    color: var(--color-ink-muted);
    text-decoration: none;
    transition: color 200ms;
  }
  .breadcrumb a:hover { color: var(--color-accent-gold); }
  .breadcrumb span[aria-current] { color: var(--color-accent-lavender); }
  .breadcrumb__sep { color: var(--color-ink-muted); }
</style>
```

- [ ] **14.4** Commit:

```bash
git add src/components/ArticleHero.astro src/components/LeadParagraph.astro src/components/Breadcrumb.astro
git commit -m "feat(components): ArticleHero (shimmer number), LeadParagraph (drop-cap), Breadcrumb"
```

---

### Step 15: Create remaining content blocks `[CHAIN]`

**Files:**
- Create: `src/components/ThemeCard.astro`
- Create: `src/components/NumberPill.astro`
- Create: `src/components/FeaturedQuote.astro`
- Create: `src/components/FaqSection.astro`
- Create: `src/components/CallToAction.astro`

- [ ] **15.1** Write `src/components/ThemeCard.astro`:

```astro
---
import { renderInline } from '@/lib/markdown';

interface Props {
  icon: string;
  title: string;
  excerpt: string;
  href: string;
}
const { icon, title, excerpt, href } = Astro.props;
---
<a href={href} class="theme-card">
  <div class="theme-card__icon" aria-hidden="true">{icon}</div>
  <h3 class="theme-card__title">{title}</h3>
  <p class="theme-card__excerpt" set:html={renderInline(excerpt)} />
  <span class="theme-card__arrow">Read more →</span>
</a>

<style>
  .theme-card {
    display: block;
    background: var(--color-surface);
    border: 1px solid var(--color-border-subtle);
    border-radius: 24px;
    padding: 40px 32px;
    transition: transform 500ms var(--ease-smooth),
                border-color 500ms var(--ease-smooth),
                box-shadow 500ms var(--ease-smooth);
    position: relative;
    overflow: hidden;
    cursor: pointer;
    text-decoration: none;
    color: inherit;
    height: 100%;
  }
  .theme-card::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(circle at top right, rgb(255 211 110 / 0.08), transparent 60%);
    opacity: 0;
    transition: opacity 500ms;
    pointer-events: none;
  }
  .theme-card:hover {
    transform: translateY(-6px);
    border-color: rgb(255 211 110 / 0.4);
    box-shadow: var(--shadow-card-hover);
  }
  .theme-card:hover::before { opacity: 1; }
  .theme-card__icon {
    width: 48px; height: 48px;
    border-radius: 16px;
    background: linear-gradient(135deg, rgb(255 211 110 / 0.15), rgb(196 165 245 / 0.15));
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 24px;
    font-size: 24px;
    transition: transform 500ms var(--ease-smooth);
  }
  .theme-card:hover .theme-card__icon { transform: scale(1.1) rotate(-5deg); }
  .theme-card__title {
    font-family: var(--font-display);
    font-weight: 500;
    font-size: 24px;
    letter-spacing: -0.01em;
    margin: 0 0 12px;
    color: var(--color-ink-primary);
  }
  .theme-card__excerpt {
    font-size: 15px;
    color: var(--color-ink-secondary);
    line-height: 1.6;
    margin: 0 0 20px;
  }
  .theme-card__arrow {
    font-family: var(--font-display);
    font-style: italic;
    font-size: 14px;
    color: var(--color-accent-gold);
    display: inline-flex;
    gap: 8px;
    transition: gap 300ms;
  }
  .theme-card:hover .theme-card__arrow { gap: 16px; }
</style>
```

- [ ] **15.2** Write `src/components/NumberPill.astro`:

```astro
---
interface Props {
  number: string;
  label: string;
  href: string;
}
const { number, label, href } = Astro.props;
const isDisabled = href === '#';
---
<a
  href={href}
  class:list={['number-pill', { 'number-pill--disabled': isDisabled }]}
  aria-disabled={isDisabled ? 'true' : undefined}
  title={isDisabled ? 'Coming soon' : undefined}
>
  <span class="number-pill__num">{number}</span>
  <span class="number-pill__label">{label}</span>
</a>

<style>
  .number-pill {
    background: var(--color-surface);
    border: 1px solid var(--color-border-subtle);
    border-radius: 16px;
    padding: 24px 16px;
    text-align: center;
    cursor: pointer;
    transition: transform 400ms var(--ease-smooth),
                border-color 400ms var(--ease-smooth),
                box-shadow 400ms var(--ease-smooth);
    text-decoration: none;
    display: block;
  }
  .number-pill:hover {
    border-color: var(--color-accent-gold);
    transform: translateY(-3px);
    box-shadow: 0 0 30px -5px rgb(255 211 110 / 0.3);
  }
  .number-pill--disabled {
    opacity: 0.4;
    cursor: not-allowed;
    pointer-events: none;
  }
  .number-pill__num {
    font-family: var(--font-display);
    font-weight: 300;
    font-style: italic;
    font-size: 32px;
    color: var(--color-accent-gold);
    letter-spacing: -0.02em;
    display: block;
    margin-bottom: 4px;
  }
  .number-pill__label {
    font-size: 12px;
    color: var(--color-ink-muted);
    text-transform: uppercase;
    letter-spacing: 0.1em;
    font-weight: 500;
  }
</style>
```

- [ ] **15.3** Write `src/components/FeaturedQuote.astro`:

```astro
---
import { renderInline } from '@/lib/markdown';

interface Props {
  quote: string;
}
const { quote } = Astro.props;
---
<blockquote class="featured-quote">
  <p set:html={renderInline(quote)} />
</blockquote>

<style>
  .featured-quote {
    position: relative;
    margin: 64px 0;
    padding: 48px 48px 48px 80px;
    background: var(--color-surface);
    border-radius: 24px;
    border-left: 3px solid var(--color-accent-gold);
  }
  .featured-quote::before {
    content: '"';
    position: absolute;
    top: 0;
    left: 30px;
    font-family: var(--font-display);
    font-weight: 300;
    font-style: italic;
    font-size: 120px;
    line-height: 1;
    color: var(--color-accent-gold);
    opacity: 0.4;
    pointer-events: none;
  }
  .featured-quote p {
    font-family: var(--font-display);
    font-weight: 400;
    font-style: italic;
    font-size: 22px;
    line-height: 1.5;
    color: var(--color-ink-primary);
    margin: 0;
  }
  @media (max-width: 768px) {
    .featured-quote { padding: 36px 28px; }
    .featured-quote::before { display: none; }
  }
</style>
```

- [ ] **15.4** Write `src/components/FaqSection.astro`:

```astro
---
import { renderInline } from '@/lib/markdown';

interface Props {
  items: Array<{ question: string; answer: string }>;
  heading?: string;
}
const { items, heading = 'Frequently asked questions' } = Astro.props;
---
<section class="faq-section">
  <h2 class="faq-section__heading">{heading}</h2>
  <div class="faq-section__list">
    {items.map((item) => (
      <details class="faq-item">
        <summary>{item.question}</summary>
        <div class="faq-item__answer" set:html={renderInline(item.answer)} />
      </details>
    ))}
  </div>
</section>

<style>
  .faq-section {
    max-width: 720px;
    margin: 128px auto 96px;
  }
  .faq-section__heading {
    font-family: var(--font-display);
    font-weight: 400;
    font-size: var(--text-h2);
    line-height: 1.15;
    margin: 0 0 48px;
    color: var(--color-ink-primary);
  }
  .faq-section__list {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .faq-item {
    background: var(--color-surface);
    border: 1px solid var(--color-border-subtle);
    border-radius: 16px;
    padding: 24px 32px;
    transition: border-color 300ms;
  }
  .faq-item[open] { border-color: rgb(255 211 110 / 0.4); }
  .faq-item summary {
    font-family: var(--font-display);
    font-weight: 500;
    font-size: 18px;
    color: var(--color-ink-primary);
    cursor: pointer;
    list-style: none;
    position: relative;
    padding-right: 32px;
  }
  .faq-item summary::-webkit-details-marker { display: none; }
  .faq-item summary::after {
    content: '+';
    position: absolute;
    right: 0;
    top: 0;
    color: var(--color-accent-gold);
    font-size: 20px;
    font-weight: 300;
    line-height: 1;
  }
  .faq-item[open] summary::after { content: '−'; }
  .faq-item__answer {
    margin-top: 16px;
    font-size: 16px;
    line-height: 1.7;
    color: var(--color-ink-secondary);
  }
  .faq-item__answer :global(em) { color: var(--color-accent-lavender); font-style: italic; }
  .faq-item__answer :global(strong) { color: var(--color-ink-primary); font-weight: 600; }
</style>
```

- [ ] **15.5** Write `src/components/CallToAction.astro`:

```astro
---
import { renderInline } from '@/lib/markdown';

interface Props {
  heading: string;
  body?: string;
  ctaLabel: string;
  ctaHref: string;
}
const { heading, body, ctaLabel, ctaHref } = Astro.props;
---
<section class="cta-section">
  <h2 class="cta-section__heading" set:html={renderInline(heading)} />
  {body && <p class="cta-section__body" set:html={renderInline(body)} />}
  <a href={ctaHref} class="cta-section__btn">{ctaLabel}</a>
</section>

<style>
  .cta-section {
    margin: 160px 0 64px;
    text-align: center;
    padding: 80px 40px;
    background: linear-gradient(135deg, var(--color-surface), var(--color-elevated));
    border: 1px solid var(--color-border-subtle);
    border-radius: 32px;
    position: relative;
    overflow: hidden;
  }
  .cta-section::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(circle at center, rgb(255 211 110 / 0.1), transparent 60%);
    pointer-events: none;
  }
  .cta-section__heading {
    font-family: var(--font-display);
    font-weight: 400;
    font-size: clamp(2rem, 4vw, 3rem);
    line-height: 1.1;
    letter-spacing: -0.02em;
    margin: 0 0 20px;
    position: relative;
    color: var(--color-ink-primary);
  }
  .cta-section__heading :global(em) {
    font-style: italic;
    color: var(--color-accent-gold);
  }
  .cta-section__body {
    color: var(--color-ink-secondary);
    font-size: 17px;
    max-width: 500px;
    margin: 0 auto 40px;
    position: relative;
  }
  .cta-section__btn {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    background: linear-gradient(135deg, var(--color-accent-gold), var(--color-accent-gold-glow));
    color: var(--color-primary);
    padding: 18px 36px;
    border-radius: 9999px;
    font-weight: 600;
    font-size: 15px;
    letter-spacing: 0.01em;
    text-decoration: none;
    transition: transform 300ms var(--ease-smooth), box-shadow 300ms var(--ease-smooth);
    position: relative;
    border: none;
    cursor: pointer;
  }
  .cta-section__btn:hover {
    transform: translateY(-2px) scale(1.02);
    box-shadow: 0 20px 50px -10px rgb(255 211 110 / 0.5);
  }
</style>
```

- [ ] **15.6** Commit:

```bash
git add src/components/ThemeCard.astro src/components/NumberPill.astro src/components/FeaturedQuote.astro src/components/FaqSection.astro src/components/CallToAction.astro
git commit -m "feat(components): ThemeCard, NumberPill (disabled variant), FeaturedQuote, FaqSection, CallToAction"
```

---

### Step 16: Create hub and calculator stubs `[PAUSE]`

**Files:**
- Create: `src/pages/angel-numbers/index.astro`
- Create: `src/pages/angel-numbers/calculator/index.astro`

**Second visual checkpoint. After this step, `/angel-numbers/` and `/angel-numbers/calculator/` are navigable, exercising the NumberPill component with real and dead links.**

- [ ] **16.1** Create directories:

```bash
mkdir -p src/pages/angel-numbers/calculator
```

- [ ] **16.2** Write `src/pages/angel-numbers/index.astro`:

```astro
---
import BaseLayout from '@/layouts/BaseLayout.astro';
import NumberPill from '@/components/NumberPill.astro';
import { resolveRelatedLink } from '@/lib/content';

const featured = [
  { number: '1111', label: 'Gateway' },
  { number: '222', label: 'Balance' },
  { number: '111', label: 'Triple 1' },
  { number: '333', label: 'Ascended' },
  { number: '444', label: 'Protection' },
  { number: '555', label: 'Change' },
  { number: '777', label: 'Lucky' },
  { number: '1212', label: 'Alignment' },
];

const withLinks = await Promise.all(
  featured.map(async (f) => ({ ...f, href: await resolveRelatedLink(f.number) })),
);
---
<BaseLayout
  title="Angel Numbers — Meanings & Spiritual Guide"
  description="Explore the meaning of angel numbers. Discover the spiritual significance of repeating number sequences in love, career, twin flames, and more."
  noindex={true}
  activePillar="angelNumbers"
>
  <section class="hub-stub">
    <h1>Angel Numbers</h1>
    <p>The spiritual meaning of repeating number sequences.</p>
    <div class="numbers-grid">
      {withLinks.map((f) => <NumberPill number={f.number} label={f.label} href={f.href} />)}
    </div>
  </section>
</BaseLayout>

<style>
  .hub-stub {
    position: relative;
    z-index: 1;
    max-width: 900px;
    margin: 0 auto;
    padding: 160px 24px 120px;
    text-align: center;
  }
  .hub-stub h1 {
    font-family: var(--font-display);
    font-size: var(--text-h1);
    font-weight: 400;
    letter-spacing: -0.02em;
    margin: 0 0 32px;
    background: linear-gradient(135deg, var(--color-accent-gold), var(--color-accent-gold-glow));
    background-clip: text;
    -webkit-background-clip: text;
    color: transparent;
  }
  .hub-stub p {
    color: var(--color-ink-secondary);
    font-size: 18px;
    margin: 0 auto 64px;
  }
  .numbers-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
    gap: 16px;
    max-width: 760px;
    margin: 0 auto;
  }
</style>
```

- [ ] **16.3** Write `src/pages/angel-numbers/calculator/index.astro`:

```astro
---
import BaseLayout from '@/layouts/BaseLayout.astro';
import { pillarPath } from '@/config/i18n';
---
<BaseLayout
  title="Angel Number Calculator — Coming Soon"
  description="Calculate your personal angel number based on your birth date. Coming soon."
  noindex={true}
  activePillar="angelNumbers"
>
  <section class="coming-soon">
    <h1>Coming soon</h1>
    <p>The angel number calculator is in development.</p>
    <a href={pillarPath('angelNumbers')} class="coming-soon__back">← Back to Angel Numbers</a>
  </section>
</BaseLayout>

<style>
  .coming-soon {
    position: relative;
    z-index: 1;
    max-width: 720px;
    margin: 0 auto;
    padding: 200px 24px 120px;
    text-align: center;
  }
  .coming-soon h1 {
    font-family: var(--font-display);
    font-size: var(--text-h1);
    font-weight: 400;
    letter-spacing: -0.02em;
    margin: 0 0 16px;
    color: var(--color-ink-primary);
  }
  .coming-soon p {
    color: var(--color-ink-secondary);
    font-size: 18px;
    margin: 0 0 40px;
  }
  .coming-soon__back {
    color: var(--color-accent-gold);
    text-decoration: none;
    transition: opacity 200ms;
  }
  .coming-soon__back:hover { opacity: 0.8; }
</style>
```

- [ ] **16.4** Start dev server:

```bash
npm run dev
```

- [ ] **16.5** Verify `http://localhost:4321/angel-numbers/`:

  - [ ] "Angel Numbers" title in gold gradient
  - [ ] Grid of 8 NumberPill cards
  - [ ] `1111` and `222` pills are **active** (hover lifts, cursor pointer, gold border)
  - [ ] The other 6 pills (111, 333, 444, 555, 777, 1212) are **disabled** (faded 40% opacity, cursor not-allowed, no hover lift). Tooltip "Coming soon" on hover.
  - [ ] Nav shows "Angel Numbers" link highlighted in gold (`activePillar="angelNumbers"`)
  - [ ] Clicking `1111` or `222` currently 404s — that's expected until step 17.

- [ ] **16.6** Verify `http://localhost:4321/angel-numbers/calculator/`:

  - [ ] "Coming soon" heading
  - [ ] Back link to `/angel-numbers/` in gold
  - [ ] Nav "Angel Numbers" still highlighted

- [ ] **16.7** Stop dev server (Ctrl+C).

- [ ] **16.8** 🛑 **PAUSE — show the user the rendered hub and calculator stubs**. Confirm NumberPill disabled states look right. Only proceed after validation.

- [ ] **16.9** Commit:

```bash
git add src/pages/angel-numbers/
git commit -m "feat(pages): hub stub (/angel-numbers/) with 8 NumberPills + calculator coming-soon stub"
```

---

## Phase E — Article template

### Step 17: Implement ArticleLayout and `[number]/index.astro` template `[PAUSE]`

**Files:**
- Create: `src/layouts/ArticleLayout.astro`
- Create: `src/pages/angel-numbers/[number]/index.astro`

**Critical milestone. After this step, `/angel-numbers/1111/` and `/angel-numbers/222/` render the full article from Content Collections.**

- [ ] **17.1** Write `src/layouts/ArticleLayout.astro`:

```astro
---
import BaseLayout from '@/layouts/BaseLayout.astro';
import Breadcrumb from '@/components/Breadcrumb.astro';
import type { AngelNumberEntry } from '@/lib/content';
import {
  shouldNoindex,
  buildArticleSchema,
  buildFaqSchema,
  buildBreadcrumbSchema,
} from '@/lib/seo';

interface Props {
  entry: AngelNumberEntry;
  breadcrumb: Array<{ label: string; href?: string }>;
}
const { entry, breadcrumb } = Astro.props;
const { data } = entry;

const canonicalUrl = new URL(Astro.url.pathname, Astro.site).href;
const siteUrl = Astro.site?.toString() ?? 'http://localhost:4321/';

const jsonLd: object[] = [
  buildArticleSchema(entry, canonicalUrl),
  buildBreadcrumbSchema(breadcrumb, siteUrl),
];
if (data.faq && data.faq.length > 0) {
  jsonLd.push(buildFaqSchema(data.faq));
}
---
<BaseLayout
  title={data.title}
  description={data.description}
  noindex={shouldNoindex(data)}
  canonical={canonicalUrl}
  jsonLd={jsonLd}
  activePillar="angelNumbers"
  auroraVariant="default"
>
  <article class="article-container">
    <Breadcrumb items={breadcrumb} />
    <slot />
  </article>
</BaseLayout>

<style>
  .article-container {
    position: relative;
    z-index: 1;
    max-width: 1200px;
    margin: 0 auto;
    padding: 160px 32px 128px;
  }
  @media (max-width: 768px) {
    .article-container { padding: 120px 20px 80px; }
  }
</style>
```

- [ ] **17.2** Create directory:

```bash
mkdir -p src/pages/angel-numbers/\[number\]
```

(Windows bash syntax for literal brackets; on Windows cmd it's `mkdir "src\pages\angel-numbers\[number]"`.)

- [ ] **17.3** Write `src/pages/angel-numbers/[number]/index.astro`:

```astro
---
import ArticleLayout from '@/layouts/ArticleLayout.astro';
import ArticleHero from '@/components/ArticleHero.astro';
import LeadParagraph from '@/components/LeadParagraph.astro';
import ThemeCard from '@/components/ThemeCard.astro';
import NumberPill from '@/components/NumberPill.astro';
import FeaturedQuote from '@/components/FeaturedQuote.astro';
import FaqSection from '@/components/FaqSection.astro';
import CallToAction from '@/components/CallToAction.astro';
import ScrollReveal from '@/components/ScrollReveal.astro';
import { getAllAngelNumbers, resolveRelatedLink } from '@/lib/content';
import { renderInline } from '@/lib/markdown';
import { pillarPath } from '@/config/i18n';

export async function getStaticPaths() {
  const entries = await getAllAngelNumbers('en');

  // Collision guardrail: two files cannot claim the same URL segment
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

const { entry } = Astro.props;
const { data } = entry;

const breadcrumb = [
  { label: 'Home', href: '/' },
  { label: 'Angel Numbers', href: pillarPath('angelNumbers') },
  { label: data.number },
];

const relatedWithLinks = await Promise.all(
  data.relatedNumbers.map(async (r) => ({
    ...r,
    href: await resolveRelatedLink(r.number),
  })),
);

const heroMeta = [
  { icon: '🌿', label: 'Spiritual Significance' },
  { icon: '🔥', label: 'Twin Flame Sign' },
  { icon: '📅', label: `Updated ${data.lastUpdated}` },
];
---
<ArticleLayout entry={entry} breadcrumb={breadcrumb}>
  <ArticleHero
    eyebrow={data.eyebrow}
    number={data.number}
    tagline={data.tagline}
    meta={heroMeta}
  />

  <ScrollReveal>
    <LeadParagraph content={data.lead} />
  </ScrollReveal>

  <ScrollReveal>
    <section class="themes-section">
      <div class="themes-grid">
        {data.themes.map((theme) => (
          <ThemeCard
            icon={theme.icon}
            title={theme.title}
            excerpt={theme.excerpt}
            href={pillarPath('angelNumbers', 'en', `${data.number}/${theme.slug}`)}
          />
        ))}
      </div>
    </section>
  </ScrollReveal>

  {data.sections.map((section) => (
    <ScrollReveal>
      <section class="content-section">
        <h2>{section.heading}</h2>
        {section.paragraphs.map((p) => (
          <p set:html={renderInline(p)} />
        ))}
        {section.featuredQuote && <FeaturedQuote quote={section.featuredQuote} />}
      </section>
    </ScrollReveal>
  ))}

  {data.faq && data.faq.length > 0 && (
    <ScrollReveal>
      <FaqSection items={data.faq} />
    </ScrollReveal>
  )}

  <ScrollReveal>
    <section class="related-section">
      <div class="numbers-grid">
        {relatedWithLinks.map((r) => (
          <NumberPill number={r.number} label={r.label} href={r.href} />
        ))}
      </div>
    </section>
  </ScrollReveal>

  <ScrollReveal>
    <CallToAction
      heading="Calculate your *personal* angel number"
      body="Enter your birth date and discover the unique number guiding your spiritual path."
      ctaLabel="Open the Calculator →"
      ctaHref={pillarPath('angelNumbers', 'en', 'calculator')}
    />
  </ScrollReveal>
</ArticleLayout>

<style>
  .themes-section { margin: 0 0 160px; }
  .themes-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 24px;
  }
  .content-section {
    max-width: 720px;
    margin: 0 auto 128px;
  }
  .content-section h2 {
    font-family: var(--font-display);
    font-weight: 400;
    font-size: var(--text-h2);
    line-height: 1.15;
    letter-spacing: -0.015em;
    color: var(--color-ink-primary);
    margin: 64px 0 32px;
  }
  .content-section > h2:first-child { margin-top: 0; }
  .content-section p {
    font-size: 17px;
    line-height: 1.75;
    color: var(--color-ink-secondary);
    margin: 0 0 24px;
  }
  .content-section :global(em) {
    color: var(--color-accent-lavender);
    font-style: italic;
  }
  .content-section :global(strong) {
    color: var(--color-ink-primary);
    font-weight: 600;
  }
  .related-section { margin-top: 128px; }
  .related-section .numbers-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
    gap: 16px;
    margin-top: 48px;
  }
</style>
```

- [ ] **17.4** Start dev server:

```bash
npm run dev
```

- [ ] **17.5** Verify `http://localhost:4321/angel-numbers/1111/`:

  - [ ] Breadcrumb "Home / Angel Numbers / 1111" at top, last segment in lavender
  - [ ] Hero: gold eyebrow bar, **shimmering** "1111" in italic Fraunces, tagline with gold `*emphasis*`
  - [ ] Meta row: 3 items with emojis and dots
  - [ ] Lead paragraph with giant gold **drop cap** on first letter "W"
  - [ ] Themes grid with 4 cards (love, twin-flame, career, biblical-meaning). Hover lifts card, icon rotates slightly. Arrow "Read more →" becomes wider gap on hover.
  - [ ] Two content sections with headings, paragraphs (inline `<strong>` in light, `<em>` in lavender)
  - [ ] Featured quote under first section with giant gold opening quote mark
  - [ ] FAQ accordion with 4 items. Click "+" opens, shows "−". Markdown inside answers renders (`*angel number*` in lavender, `**most powerful**` bold)
  - [ ] Related numbers grid of 6. 222 is **active** (has own page now), the other 5 (111, 333, 444, 555, 1212) are **disabled** (40% opacity, not-allowed cursor).
  - [ ] CTA section at bottom: gold gradient pill button "Open the Calculator →" links to `/angel-numbers/calculator/`
  - [ ] Scroll reveal works: elements fade + slide up as they enter viewport
  - [ ] View page source:
    - [ ] `<meta name="robots" content="noindex, nofollow">` present
    - [ ] `<script type="application/ld+json">` with array of 3 schemas (Article, BreadcrumbList, FAQPage)
    - [ ] `<link rel="canonical" href="...">` points to this page

- [ ] **17.6** Verify `http://localhost:4321/angel-numbers/222/`:

  - [ ] Same layout renders correctly with "222" in all content-substituted places
  - [ ] Template scaling proven

- [ ] **17.7** Verify related-number navigation:

  - [ ] From `/1111/`, click 222 pill → lands on `/222/`
  - [ ] From `/222/`, click 1111 pill → lands on `/1111/`

- [ ] **17.8** Stop dev server (Ctrl+C).

- [ ] **17.9** 🛑 **PAUSE — show the user the full article page rendering**. This is the critical proof-of-concept for the whole project. Validate:
  - Design fidelity to mockup (hero, themes, FAQ, related, CTA)
  - Content flow (lead → themes → body → FAQ → related → CTA)
  - Interactive polish (hover states, scroll reveals, FAQ accordion)
  - SEO surface (noindex, JSON-LD array, canonical)
  
  Only proceed after the user gives explicit approval on all of these.

- [ ] **17.10** Commit:

```bash
git add src/layouts/ArticleLayout.astro "src/pages/angel-numbers/[number]/index.astro"
git commit -m "feat(pages): ArticleLayout + [number]/index.astro template renders /1111/ and /222/ from Content Collections"
```

---

## Phase F — Polish and verify

### Step 18: Polish global CSS effects and resolve any integration gaps `[CHAIN]`

**Files:**
- Modify: `src/styles/global.css` (if integration surfaced any issues)
- Modify: individual components (if styling bugs surfaced during step 17 review)

This step is a buffer: during step 17 verification, the user may have flagged CSS issues. Apply fixes here. If no issues were found, the step verifies the final CSS baseline is solid.

- [ ] **18.1** Apply any CSS or component adjustments requested during step 17 validation. If none, proceed to 18.2.

- [ ] **18.2** Verify `prefers-reduced-motion` behavior:

Test by overriding browser settings:
  - Chrome: DevTools > Rendering > "Emulate CSS media feature prefers-reduced-motion: reduce"
  - Firefox: about:config → `ui.prefersReducedMotion=1`

Then reload `/angel-numbers/1111/`:
  - [ ] Aurora blobs **static** (no drift animation)
  - [ ] Shimmer text on "1111" **static** (gradient frozen)
  - [ ] Fade-up reveals **still trigger** on scroll (the structural indicator is preserved per spec §2)

Reset emulation when done.

- [ ] **18.3** Run `npx astro check` — verify no TypeScript errors across the whole codebase:

```bash
npx astro check
```
Expected: `0 errors, 0 warnings, 0 hints`.

- [ ] **18.4** If any modifications were made, commit:

```bash
git add -A
git commit -m "polish: resolve issues surfaced in article page review"
```

If no changes, skip the commit (empty commits are discouraged; just proceed).

---

### Step 19: Full build verification `[PAUSE]`

**Files:** none modified; this is a verification-only step.

**Final checkpoint. Proves the production build works end-to-end.**

- [ ] **19.1** Run the production build:

```bash
npm run build
```

Expected output includes:
  - Build starts, placeholder-warning integration may or may not run at build time (depending on Astro version; it hooks `astro:server:setup` which is dev-only — that's fine)
  - Content Collections loaded
  - 5 pages generated
  - `Completed in Xs.` with no errors

- [ ] **19.2** Inspect the `dist/` output:

```bash
ls dist/
ls dist/angel-numbers/
ls dist/angel-numbers/1111/
ls dist/angel-numbers/222/
ls dist/angel-numbers/calculator/
```

Expected files:
  - `dist/index.html`
  - `dist/angel-numbers/index.html`
  - `dist/angel-numbers/calculator/index.html`
  - `dist/angel-numbers/1111/index.html`
  - `dist/angel-numbers/222/index.html`
  - `dist/robots.txt`
  - `dist/favicon.svg`
  - `dist/sitemap-index.xml` + `dist/sitemap-0.xml`
  - `dist/_astro/` containing bundled CSS

- [ ] **19.3** Verify noindex on all 5 pages:

```bash
grep -l 'noindex' dist/index.html dist/angel-numbers/index.html dist/angel-numbers/calculator/index.html dist/angel-numbers/1111/index.html dist/angel-numbers/222/index.html
```
Expected: all 5 files listed (all pages carry the noindex meta tag).

- [ ] **19.4** Verify JSON-LD on article pages:

```bash
grep -c 'application/ld+json' dist/angel-numbers/1111/index.html
grep -c 'application/ld+json' dist/angel-numbers/222/index.html
```
Expected: `1` each (one script tag per article, containing an array of 3 schemas).

Inspect the content:

```bash
grep -o '"@type":"[^"]*"' dist/angel-numbers/1111/index.html
```
Expected: includes `"@type":"Article"`, `"@type":"BreadcrumbList"`, `"@type":"FAQPage"`, `"@type":"ListItem"` (multiple), `"@type":"Question"` (multiple), `"@type":"Answer"` (multiple), etc.

- [ ] **19.5** Verify the sitemap is generated:

```bash
cat dist/sitemap-0.xml
```
Expected: XML with `<urlset>` containing 5 `<url>` entries (one per page). Each `<loc>` uses the `SITE_URL` (localhost during dev build).

- [ ] **19.6** Verify the robots.txt is preserved:

```bash
cat dist/robots.txt
```
Expected: `Disallow: /` directive intact.

- [ ] **19.7** Preview the production build:

```bash
npm run preview
```

Visit `http://localhost:4321/` and navigate through:
  - [ ] `/` → home stub
  - [ ] `/angel-numbers/` → hub with 8 pills
  - [ ] `/angel-numbers/calculator/` → coming soon stub
  - [ ] `/angel-numbers/1111/` → full article
  - [ ] `/angel-numbers/222/` → full article (duplicate content but rendering)

Navigation between pages works. Stop preview (Ctrl+C).

- [ ] **19.8** Verify the placeholder-warning integration fires on dev:

```bash
npm run dev
```

Watch the terminal output. Expected:
```
⚠️  [CONTENT] src/content/angelNumbers/en/1111.json — status: "draft", isPlaceholder: true, will be noindexed
⚠️  [CONTENT] src/content/angelNumbers/en/222.placeholder.json — status: "draft", isPlaceholder: true, will be noindexed
2 placeholder file(s) will be noindexed at build. Flip isPlaceholder=false and status="published" per file when content is finalized.
```

Stop dev server (Ctrl+C).

- [ ] **19.9** 🛑 **FINAL PAUSE — confirm the build is clean, the 5 pages are navigable, and the guardrails fire correctly**. User validates scope C is complete.

- [ ] **19.10** Final commit:

```bash
git add -A
git commit --allow-empty -m "chore: scope C foundation build verified — 5 pages, 0 hydrated islands, 7 guardrails active"
```

- [ ] **19.11** Display git log for user reference:

```bash
git log --oneline
```
Expected: 19 commits (one per step in this plan).

---

## Self-review

*(Performed by the plan author after writing the plan above.)*

**1. Spec coverage check** — every item in the spec has a corresponding step:

| Spec location | Implementation step |
|---|---|
| §1 File architecture | Steps 1 (docs), 2-3 (config), 4 (styles), 5 (public), 6 (content/config), 7 (JSON), 8 (config+lib), 9 (integration), 10-15 (components), 16-17 (pages+layouts) |
| §2 Design System → TW4 @theme | Step 4 (global.css with @theme, keyframes, @layer utilities, reduced-motion) |
| §3 Content Collections schema | Step 6 (Zod + refine) |
| §3 Placeholder JSON files | Step 7 (1111 + 222.placeholder dup) |
| §3 Data helpers | Step 8.4 (content.ts) |
| §3 SEO helpers + schemas | Step 8.5 (seo.ts) |
| §3 Markdown helper | Step 8.3 (markdown.ts) |
| §3 Guardrail #1 isPlaceholder default | Step 6 (schema default), 7 (JSON data) |
| §3 Guardrail #2 _warning field | Steps 6 (schema), 7 (JSON data) |
| §3 Guardrail #3 auto noindex | Step 8.5 (shouldNoindex), 12.2 (BaseLayout default), 17.1 (ArticleLayout auto-compute) |
| §3 Guardrail #4 robots.txt | Step 5 |
| §3 Guardrail #5 status+isPlaceholder | Step 6 |
| §3 Guardrail #6 .refine() | Step 6 |
| §3 Guardrail #7 .placeholder.json naming | Step 7 |
| §3 Dev console logger | Step 9 (integration) + Step 19.8 (verification) |
| §4 15 Astro components | Steps 10 (Aurora, Grain), 11 (Nav, Footer), 12 (BaseLayout), 13 (ScrollReveal), 14 (ArticleHero, Lead, Breadcrumb), 15 (ThemeCard, NumberPill, FeaturedQuote, FaqSection, CallToAction), 17 (ArticleLayout) = 14. Missing: `ScrollRevealMotion.tsx` React island jumeau → covered in step 13.3. **Total: 15 Astro + 1 dormant React island. ✅** |
| §4 NumberPill disabled variant | Step 15.2 |
| §5 5 built pages | Step 12 (home), 16 (hub+calculator), 17 (1111+222 template) |
| §5 getStaticPaths + collision guardrail | Step 17.3 |
| §5 i18n config + pillarPath | Step 8.2 |
| §5 astro.config.mjs with env SITE_URL | Step 3.1 |
| §5 robots.txt | Step 5.2 |
| §5 tsconfig path alias | Step 3.2 |
| §5 Sitemap i18n-aware + TODO comment | Step 3.1 |
| Appendix D — fontsource paths verification | Step 2.8 |
| Appendix D — `keywords-all.csv` concat | Step 1.7 |
| Appendix D — site URL env fallback | Step 3.1 |

No uncovered spec requirements.

**2. Placeholder scan** — searched the plan for forbidden phrases:
  - "TBD" → 0 matches
  - "TODO" → 1 match (step 3.1, inside the sitemap config comment — intentional, it's the TODO marker the user explicitly requested)
  - "implement later" / "fill in details" → 0 matches
  - "Add appropriate" / "handle edge cases" → 0 matches
  - "Write tests for" (without code) → 0 matches (no tests in scope per spec Appendix B)
  - "Similar to Task N" → 0 matches

**3. Type consistency** — cross-checked method names across the plan:
  - `pillarPath(pillar, locale?, segment?)` — consistent call signatures in step 8.2 definition, step 11.1 Nav.astro, step 12.3 home stub, step 16.3 calculator, step 17.3 template. ✅
  - `getAllAngelNumbers(locale)`, `getAngelNumber(number, locale)`, `resolveRelatedLink(number, locale)` — consistent in step 8.4 definition, step 16.2 hub, step 17.3 template. ✅
  - `shouldNoindex(data)`, `buildArticleSchema(entry, url)`, `buildFaqSchema(faq)`, `buildBreadcrumbSchema(crumbs, url)` — consistent in step 8.5 definition and step 17.1 ArticleLayout. ✅
  - `renderInline(md)` — consistent in step 8.3 definition and steps 14.1, 14.2, 15.1, 15.3, 15.4, 15.5, 17.3. ✅
  - Component prop names — `ThemeCard { icon, title, excerpt, href }` consistent between definition (15.1) and usage (17.3). `NumberPill { number, label, href }` consistent between definition (15.2) and usages (16.2, 17.3). ✅
  - Props of BaseLayout — `title, description, noindex, canonical, ogImage, jsonLd, activePillar, auroraVariant, grainIntensity` consistent between definition (12.2) and callers (12.3, 16.2, 16.3, 17.1). ✅

**4. Granularity check** — 19 steps, each producing a concrete deliverable, each 30-90 min estimated:
  - Largest: step 17 (ArticleLayout + template + verification) — ~60-90 min — justified as the critical milestone
  - Smallest: step 5 (robots.txt + favicon) — ~15 min — justified as a natural pair, chained

**5. Pause/chain balance** — 4 PAUSE steps (12, 16, 17, 19), 15 CHAIN steps. Matches user's preference: "PAUSE on visible code, CHAIN on pure setup".

All checks pass.

---

*End of plan.*
