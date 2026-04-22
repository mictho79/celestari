# Celestari — Page Plan & Content Strategy

**Date:** 2026-04-22
**Status:** Active roadmap for scope E+ (real content production)
**Source data:** `docs/seo/keywords-*.csv` (LowFruits exports, 4 of 5 pillars researched)
**Related:** [scope-c-completion-report.md](../superpowers/scope-c-completion-report.md) · [scope-d-todo.md](../superpowers/scope-d-todo.md)

---

## Table of Contents

1. [Executive Summary](#executive-summary)
2. [Page Plan per Pillar](#page-plan-per-pillar)
3. [Navigation & Cross-Linking Architecture](#navigation--cross-linking-architecture)
4. [AdSense Thin-Content Defense — Rules & Checklist](#adsense-thin-content-defense)
5. [Publication Roadmap (Phased)](#publication-roadmap)
6. [Next Actions](#next-actions)

---

## Executive Summary

**Target at maturity:** ~280-350 indexed pages across 5 pillars. Estimated addressable monthly search volume ~700k-800k. Realistic traffic at maturity (months 12-18): **15-30k sessions/month**.

**Keyword data status:**

| Pillar | Keywords researched | Priority Tier 1 pages | Status |
|---|---|---|---|
| Angel Numbers | 489 (easy + medium) | ~100 | ✅ Ready to write |
| Dreams | ~110 unique (analyzed) | ~35 | ✅ Ready to write |
| Spirit Animals | ~70 unique (analyzed) | ~25 | ✅ Ready to write |
| Signs | ~9 unique (small set) | ~7 | ✅ Ready — LowFruits re-research recommended for long-tail |
| Crystals | 0 | 0 | ⚠️ LowFruits research pending (blocking affiliate monetization) |

**Critical strategic insights from data:**
1. **Islamic dream interpretation** is the single biggest weak-SERP opportunity — vol 6600 × 7 variants with DA 2-13 ranking at top 10
2. **Spirit animal quiz tool** is a 27,100-vol/month traffic magnet — mandatory build
3. **Teeth-falling-out dreams** alone = 60,500 vol + many variants totaling ~160k/month cumulative
4. **Biblical/Christian dream interpretation** has $6-7 CPC (AdSense gold) despite moderate volume
5. Cross-pillar opportunities: spider, wolf, owl, lion appear in both Dreams and Spirit Animals — same topics, different angles

---

## Page Plan per Pillar

### 🧚 Angel Numbers — Phase 1 target: 100 pages

Already covered in [`keywords-angel-numbers-easy.csv`](keywords-angel-numbers-easy.csv) and [`keywords-angel-numbers-medium.csv`](keywords-angel-numbers-medium.csv) (489 keywords). Key structure already implemented:

- `/angel-numbers/` — hub (stub built)
- `/angel-numbers/[number]/` — article template (built + validated on 1111 and 222)
- `/angel-numbers/[number]/twin-flame/` — sub-page (not built)
- `/angel-numbers/[number]/love/` — sub-page (not built)
- `/angel-numbers/[number]/career/`, `/pregnancy/`, `/biblical-meaning/` — sub-pages (not built)
- `/angel-numbers/calculator/` — functional tool (stub built, needs implementation)

**First 30 angel number pages to write** (rounded numbers + SEO-prominent sequences):
111, 222, 333, 444, 555, 666, 777, 888, 999, 1010, 1111, 1212, 1313, 1414, 1515, 2222, 3333, 4444, 5555, 1234, 1221, 123, 234, 345, 456, 1001, 101, 202, 303, 404.

Then the `[number]/twin-flame/` sub-pages for ~20-30 numbers where the twin-flame keyword shows strong volume (1111, 222, 333, 444, 555, 717, 818, 909, etc.).

---

### 💤 Dreams — Phase 1 target: 80-100 pages

Full keyword data: [`keywords-dreams.csv`](keywords-dreams.csv).

#### Structure

- `/dreams/` — hub (not built — scope E task)
- `/dreams/[subject]/` — subject article template
- `/dreams/[subject]/biblical-meaning/` — sub-page
- `/dreams/[subject]/islamic-meaning/` — sub-page
- `/dreams/[subject]/psychological-meaning/` — sub-page
- `/dreams/interpretation/[angle]/` — angle meta pages
- `/dreams/dictionary/` — A-Z dictionary (thick hub)

#### TIER 1 — Must-write first (high volume + monetization)

| URL | Target keyword | Volume | Priority reason |
|---|---|---|---|
| `/dreams/islamic-dream-interpretation/` | islamic dream interpretation | 6,600 × 7 variants | Weak SERP (DA 2-13), zero direct US/EU competition |
| `/dreams/biblical-dream-meaning/` | biblical dream meaning | 5,400 + 6,600 | **$6.10 CPC** AdSense gold |
| `/dreams/christian-dream-interpretation/` | dream interpretation for christians | 2,400 | **$6.59 CPC** — highest CPC in dataset |
| `/dreams/dream-about-teeth-falling-out/` | dream about teeth falling out | 60,500 | Volume king |
| `/dreams/dream-dictionary-teeth-falling-out/` | dream dictionary teeth falling out | 18,100 | Variant |
| `/dreams/dream-about-losing-teeth/` | dream about losing teeth | 12,100 | Variant |
| `/dreams/dreaming-about-snakes/` | dreaming about snakes | 22,200 | Major cluster |
| `/dreams/meaning-of-snakes-in-dreams/` | meaning of snake in your dreams | 18,100 | Variant |
| `/dreams/dream-dictionary-snake/` | dream dictionary snake | 18,100 | Variant |
| `/dreams/dream-about-getting-pregnant/` | dream about getting pregnant | 9,900 × 4 variants | Emotional cluster |
| `/dreams/dream-about-dying/` | dream about dying | 6,600 | Weak SERP (3 weak spots) |
| `/dreams/dream-about-old-house/` | dream of old house | 18,100 | CPC $2.78 |
| `/dreams/vivid-dreams/` | vivid dream meaning | 6,600 | Meta |
| `/dreams/precognitive-dreams/` | precognitive dreams | 3,600 | **CPC $3.26** |
| `/dreams/nightmares/` | dream of nightmare | 9,900 | Meta, 2 weak spots |
| `/dreams/dream-analysis/` | dream analysis | 9,900 | Meta |
| `/dreams/dream-interpretation/` | dream interpretation | 60,500 | Hub supplement — very competitive |
| `/dreams/dream-dictionary/` | dream dictionary | 40,500 | A-Z dictionary page |
| `/dreams/dream-symbols/` | dream symbols | 4,400 | CPC $1.59 |
| `/dreams/lucid-dreams/` | lucid dreams meaning | 4,400 | Meta |

That's **20 TIER 1 pages** for Dreams.

#### TIER 2 — Individual dream subjects (expand to 40+ pages)

Each of these gets its own article following the subject template:

- `/dreams/dream-about-spiders/` (2,900 × variants)
- `/dreams/dream-about-snake-bite/` (2,400)
- `/dreams/dream-about-ex/` (3,600 × 3 variants) + `/dream-about-ex-girlfriend/`
- `/dreams/dream-about-getting-shot/` (4,400)
- `/dreams/dream-about-plane-crash/` (2,400)
- `/dreams/dream-about-drowning/` (2,900 × variants)
- `/dreams/dream-about-falling/` (2,400 × variants)
- `/dreams/dream-about-fire/` (1,900 × variants)
- `/dreams/dream-about-poop/` (3,600 × variants, taboo = high CTR)
- `/dreams/dream-about-fish/` (3,600)
- `/dreams/dream-about-frogs/` (2,900)
- `/dreams/dream-about-rats/` (2,900)
- `/dreams/dream-about-cockroaches/` (3,600)
- `/dreams/dream-about-tiger/` (4,400)
- `/dreams/dream-about-owl/` (2,400) **← cross-link to /spirit-animals/owl/**
- `/dreams/dream-about-lion/` (1,900) **← cross-link to /spirit-animals/lion/**
- `/dreams/dream-about-elephant/` (1,900) **← cross-link**
- `/dreams/dream-about-cats/` (2,900)
- `/dreams/dream-about-kittens/` (1,900)

#### TIER 3 — Sub-angle pages (biblical/islamic/psychological per subject)

Per TIER 1 subject, consider 3-5 angle sub-pages. Example for snakes:
- `/dreams/dreaming-about-snakes/biblical-meaning/`
- `/dreams/dreaming-about-snakes/islamic-meaning/`
- `/dreams/dreaming-about-snakes/psychological-meaning/`
- `/dreams/dreaming-about-snakes/spiritual-meaning/`

Priority subjects for angle pages: teeth, snakes, pregnancy, death, spiders, drowning, falling. → **~25-30 sub-pages**

#### Cultural cluster — dedicated hub per tradition

- `/dreams/interpretation/islamic/` (hub for all Islamic dream interpretations)
- `/dreams/interpretation/biblical/` (hub for biblical)
- `/dreams/interpretation/freudian/` (academic tone)
- `/dreams/interpretation/jungian/` (academic tone)

---

### 🐺 Spirit Animals — Phase 1 target: 50-60 pages

Full keyword data: [`keywords-spirit-animals.csv`](keywords-spirit-animals.csv).

#### Structure

- `/spirit-animals/` — hub
- `/spirit-animals/[animal]/` — animal article template
- `/spirit-animals/[animal]/in-dreams/` — cross-pillar to Dreams
- `/spirit-animals/[animal]/totem/` — cultural context
- `/spirit-animals/[animal]/tattoo-meaning/` — commercial intent
- `/spirit-animals/quiz/` — **THE QUIZ TOOL** — critical traffic driver
- `/spirit-animals/by-birthday/` — birthday-based finder
- `/spirit-animals/by-zodiac/[sign]/` — per-sign pages

#### TIER 1 — Must-write first

| URL | Target keyword | Volume | Priority reason |
|---|---|---|---|
| `/spirit-animals/quiz/` | spirit animal quiz | **27,100** | TRAFFIC MAGNET — must-build-first |
| `/spirit-animals/what-is-my-spirit-animal/` | what is my spirit animal | 12,100 | Discovery intent |
| `/spirit-animals/by-birthday/` | what is my spirit animal by birthday | 2,900 | Tool page, CPC $0.71 |
| `/spirit-animals/how-to-find-your-spirit-animal/` | how to find your spirit animal | 2,900 | How-to guide |
| `/spirit-animals/spider/` | spirit animal spider meaning | 9,900 | Biggest single animal cluster |
| `/spirit-animals/crow/` | crow spirit animal meaning | 8,100 | Big cluster |
| `/spirit-animals/owl/` | owl spirit animal meaning | 6,600 | Big cluster |
| `/spirit-animals/deer/` | deer spirit animal meaning | 5,400 | Big cluster |
| `/spirit-animals/fox/` | fox spirit animal meaning | 5,400 | Big cluster |
| `/spirit-animals/raven/` | raven spirit animal meaning | 4,400 | Big cluster |
| `/spirit-animals/coyote/` | coyote spirit animal meaning | 3,600 | 2 weak spots |
| `/spirit-animals/butterfly/` | spirit animal butterfly meaning | 3,600 | Popular symbol |
| `/spirit-animals/wolf/` | wolf spirit animal | 2,900 × many variants | Wolf cluster massive |
| `/spirit-animals/eagle/` | eagle spirit animal meaning | 2,900 | Popular symbol |
| `/spirit-animals/bat/` | spirit animal bat meaning | 2,900 | Halloween-adjacent |
| `/spirit-animals/elephant/` | elephant spirit animal meaning | 2,900 | Popular |
| `/spirit-animals/squirrel/` | spirit animal squirrel meaning | 2,900 | 2 weak spots |
| `/spirit-animals/stag/` | stag spirit animal | 2,400 | Deer variant, Celtic angle |
| `/spirit-animals/lion/` | lion spirit animal meaning | 1,600 | Cross-pillar with Dreams |

That's **18 TIER 1 animal pages + 4 tool pages = 22 TIER 1 total**.

#### TIER 2 — Zodiac spirit animals (12 pages, one per sign)

- `/spirit-animals/by-zodiac/aquarius/` (1,600 vol)
- `/spirit-animals/by-zodiac/gemini/` (1,900 × 5 variants)
- `/spirit-animals/by-zodiac/virgo/` (2,400 × 2)
- `/spirit-animals/by-zodiac/libra/` (1,900 × 3)
- `/spirit-animals/by-zodiac/sagittarius/` (1,600)
- ... + 7 more signs (aries, taurus, cancer, leo, scorpio, capricorn, pisces)

Each page cross-links to the corresponding `/signs/[sign]/` pillar page.

#### TIER 3 — Additional animals + meta + cultural

Animals to add in wave 2: Hawk, Dolphin, Bear, Horse, Rabbit, Dragonfly, Hummingbird, Snake, Turtle, Cat (domestic), Mouse, Panther, Tiger, Whale, Frog.

Meta pages: `/spirit-animals/meaning/`, `/spirit-animals/totem-vs-spirit-vs-power/`, `/spirit-animals/native-american-traditions/`, `/spirit-animals/celtic-traditions/`, `/spirit-animals/mexican-alebrijes/`.

---

### ✨ Signs — Phase 1 target: 20-25 pages

Full keyword data: [`keywords-signs.csv`](keywords-signs.csv). **⚠️ Small LowFruits export — re-research recommended for broader coverage.**

#### Structure

- `/signs/` — hub
- `/signs/[sign]/` — individual sign article

#### TIER 1 — Universe signs cluster

| URL | Target keyword | Volume | Priority reason |
|---|---|---|---|
| `/signs/signs-from-the-universe/` | signs from the universe | 590 × 3 variants | Hub of the pillar |
| `/signs/universe-signs/` | universe signs | 590 | Variant — consolidate or 301 |
| `/signs/how-to-ask-universe-for-a-sign/` | how to ask the universe for a sign | 140 | How-to, high intent |
| `/signs/signs-universe-wants-you-to-be-with-someone/` | signs the universe wants you to be with someone | 320 | Love/twin flame |
| `/signs/twin-flame-signs-from-the-universe/` | twin flame signs from the universe | 110 | **cross-link to Angel Numbers 1111 twin-flame cluster** |
| `/signs/signs-someone-is-missing-you/` | signs from the universe that someone is missing you | 170 | Emotional |
| `/signs/signs-universe-wants-you-to-quit-your-job/` | signs the universe wants you to quit your job | 140 | Career intent |

#### TIER 2+ — Re-research needed

The LowFruits export focused on "universe signs" narrow cluster. To expand Signs pillar properly, re-run LowFruits with seeds from briefing:
- `seeing feathers`, `butterfly crossing path`, `seeing cardinal`, `seeing dragonfly`, `seeing rainbow`
- `signs of spiritual awakening`, `signs he's thinking of you`, `signs of a soulmate`
- `finding pennies`, `seeing shooting star`

**Action:** re-lance LowFruits sur Signs en Phase E.2 pour avoir 30-50 keywords supplémentaires → ~15-20 pages additionnelles.

---

### 💎 Crystals — Phase 1 target: 50-60 pages (PENDING RESEARCH)

**⚠️ LowFruits research pending.** Seeds prepared (see [scope-d-todo.md](../superpowers/scope-d-todo.md) section M3) but no CSV yet.

Planned structure once data arrives:
- `/crystals/` — hub
- `/crystals/[crystal]/` — individual stone (amethyst, rose quartz, citrine, etc.)
- `/crystals/[crystal]/properties/`
- `/crystals/[crystal]/how-to-use/`
- `/crystals/for-[intention]/` — cross-sectional (for anxiety, for love, for sleep, etc.)

**Affiliate monetization focus** — Amazon Associates activation once 20+ pages indexed.

---

## Navigation & Cross-Linking Architecture

### Nav.astro evolution

Current state (scope C): 5 pillar links, 4 pointing to `href="#"` dead.

**Activation pattern as hubs ship:**

```
Step E.1 (after /dreams/ hub built):        Dreams link → /dreams/
Step E.2 (after /spirit-animals/ hub):      Spirit Animals link → /spirit-animals/
Step E.3 (after /signs/ hub):               Signs link → /signs/
Step E.4 (after /crystals/ hub):            Crystals link → /crystals/
```

Each activation is a tiny commit (1-line change to `pillarPath` registration + remove the `#` fallback). No ambiguity — `NumberPill.astro` already has the `disabled` pattern for reference.

### Hub page structure (per pillar)

Each `/[pillar]/index.astro` follows the same anatomy:
1. **Hero** — pillar name + 1-sentence mission
2. **Featured grid** — 8-12 most-important pages (`<ThemeCard>` reused from angel-numbers, or new `<ArticleCard>` if needed)
3. **Browse by category** — sub-navigation (e.g. Dreams: by subject / by angle / by tradition)
4. **Latest articles** — most recently published 6 articles
5. **Related pillars** — cross-links to Signs, Spirit Animals, etc. where thematically relevant

### Article-level cross-linking (the "network" effect)

Each article page must include a "Related Articles" section with **3-5 internal links**, at least **1 cross-pillar**. Examples:

| From | To | Why |
|---|---|---|
| `/dreams/dream-about-owl/` | `/spirit-animals/owl/` | Same animal, different lens |
| `/dreams/dreaming-about-snakes/` | `/spirit-animals/snake/` (when built) | Same |
| `/angel-numbers/1111/` | `/signs/twin-flame-signs-from-the-universe/` | 1111 = twin flame number |
| `/spirit-animals/by-zodiac/gemini/` | `/signs/[gemini sign page when built]` | Zodiac connection |
| `/dreams/biblical-dream-meaning/` | `/angel-numbers/[any number]/biblical-meaning/` | Cross-sectional biblical cluster |

**Implementation:** each article's JSON entry gets a `relatedArticles: []` array with URLs. Template renders them as a `<RelatedArticles>` section before the FAQ. → **scope E code task**: add the component + schema field.

### Breadcrumb logic

Already consistent via `pillarPath()` helper. Example:
- `/angel-numbers/1111/twin-flame/` → `Home / Angel Numbers / 1111 / Twin Flame`
- `/dreams/dreaming-about-snakes/biblical-meaning/` → `Home / Dreams / Dreaming About Snakes / Biblical Meaning`
- `/spirit-animals/by-zodiac/gemini/` → `Home / Spirit Animals / By Zodiac / Gemini`

No changes needed — `ArticleLayout` already handles this.

---

## AdSense Thin-Content Defense

**Context (user request):** AdSense rejects sites for "thin content" / "low value content" more aggressively in 2026 post-HCU (Helpful Content Update) than ever. The 16 rules below are designed to immunize every article we publish.

### The 16 rules

#### 🔵 Content volume & depth

1. **Minimum word count** per page type:
   - Article pages (subjects, numbers, animals): **1,500-2,500 words** minimum. Top-tier ranking content is typically 2,000-3,500.
   - Hub pages: **800-1,200 words** (introduction + featured grid commentary)
   - Sub-angle pages (biblical-meaning/, twin-flame/): **1,000-1,500 words** each
2. **No article < 1,000 words** on the site — zero exceptions. An article shorter than 1,000 words triggers HCU "thin content" signals even if perfectly written.
3. **At least 3-5 H2 sections** per article with 250-400 words each. Avoid the "introduction + bullet list + conclusion" pattern that AI-generated content defaults to — it reads shallow.

#### 🔵 Uniqueness (the most critical HCU signal)

4. **Unique angle** per article. Before publishing, ask: "What does this page contain that the top 10 SERP results don't?" At least ONE of: original comparison table, unique FAQ set, first-person perspective, lesser-known cultural angle, counter-intuitive take.
5. **No duplicate boilerplate across pages.** Each article's introduction must be custom — do NOT template the first 2 paragraphs. Same for conclusions.
6. **AI draft → human rewrite ≥30%** per briefing. AdSense detects AI-generated filler via statistical signals (sentence rhythm, vocabulary homogeneity). Human rewrite breaks the pattern.
7. **No "thin affiliate" pattern** — if an article exists only to link to Amazon products, AdSense rejects. Always precede product mentions with substantive educational content (the Crystals pillar affiliate strategy must follow this).

#### 🔵 Content structure (keeps readers on page)

8. **Required elements per article:**
   - Table of contents (>1,500 words)
   - At least 1 `<table>` OR `<ul>` with 5+ items
   - 1 `<FeaturedQuote>` or similar visual break mid-article
   - FAQ section with 4-8 questions (FAQPage JSON-LD already implemented ✅)
   - "Related articles" section with 3-5 internal links (1+ cross-pillar)
   - Last updated date visible to user (already in schema ✅)
9. **No walls of text.** Max 4 sentences per paragraph. Use subheadings every 200-300 words.
10. **Images required:** at least 1 custom/unique image per article (Midjourney or similar per briefing). Stock photos are an E-E-A-T demotion signal. Alt text descriptive, not keyword-stuffed.

#### 🔵 E-E-A-T signals

11. **Author byline visible** on each article — links to `/authors/[slug]/` bio page. Introduced at scope F per spec (30 published pages trigger). Until then: generic "Celestari Editorial" byline acceptable but SUB-OPTIMAL.
12. **Disclaimer at footer of articles:** "This content is for informational and entertainment purposes only. Not intended as medical, psychological, or spiritual counseling." Protects against YMYL classification problems.
13. **Legal shell complete** before AdSense application: About, Privacy, Terms, Contact, Editorial Policy. Direct link from footer. (Scope D task.)

#### 🔵 Site-wide signals

14. **Publication cadence:** 2-4 articles per week max, NOT 30 per week. AdSense flags "content farm velocity". Steady cadence = legitimate signal.
15. **Apply to AdSense AFTER 25-30 published articles minimum.** Applying earlier = almost-certain rejection for "insufficient content". 30 is the safety number in 2026.
16. **robots.txt + noindex:** all draft/placeholder content stays noindex until quality-approved. Our 7-guardrail system already enforces this ✅. No orphan thin pages in the index.

### Pre-AdSense application checklist

Before submitting the AdSense application, verify:

- [ ] 25+ articles published (status: published, isPlaceholder: false, noindex: false)
- [ ] Every article ≥ 1,500 words
- [ ] Every article has TOC, FAQ, related-links, at least 1 image, custom intro
- [ ] Legal pages (About, Privacy, Terms, Contact, Editorial Policy) live and populated
- [ ] Author byline visible on every article
- [ ] Disclaimer footer visible
- [ ] 5 pillars have active hub pages (not all need 50 articles — just presence)
- [ ] Nav links all active (no `href="#"` on primary nav)
- [ ] Footer legal links all functional
- [ ] robots.txt allows crawl (flipped from `Disallow: /` to `Allow: /`)
- [ ] Sitemap filter excludes drafts (TODO from astro.config.mjs implemented)
- [ ] Lighthouse: Perf ≥95, SEO 100, a11y ≥95 on at least 3 articles
- [ ] Site age: ≥30 days from domain-live date (Google wants maturity)
- [ ] Some organic traffic already arriving (>100 sessions/month from Search Console verified domain)
- [ ] No duplicate content flagged by Copyscape or similar

### Ongoing content hygiene (post-approval)

- **Monthly review:** use Google Search Console "Coverage" + "Pages" reports to detect any page flagged "Crawled - currently not indexed" → likely thin content, rewrite or consolidate
- **Consolidation over expansion:** if 2 articles target overlapping clusters (e.g. "dream of teeth falling out" and "teeth falling out dream meaning"), pick the stronger performer and 301 the other
- **No auto-generated long-tail:** resist the temptation to generate 500 near-identical variations. Quality > quantity enforced via the schema's `.refine()` guardrail preventing accidental placeholder publish

---

## Publication Roadmap

Phased approach — quality first, then scale.

### Phase E.1 — Foundation (Weeks 1-4, ~25-30 articles)

**Goal:** Reach AdSense-safe threshold with maximum-quality pages. Mix across pillars for diversity signal.

| # | Article | Pillar | Target vol | Tier |
|---|---|---|---|---|
| 1 | /angel-numbers/1111/ | Angel Numbers | 1,000 | 1 |
| 2 | /dreams/islamic-dream-interpretation/ | Dreams | 6,600 | 1 |
| 3 | /dreams/dream-about-teeth-falling-out/ | Dreams | 60,500 | 1 |
| 4 | /dreams/biblical-dream-meaning/ | Dreams | 5,400 | 1 |
| 5 | /spirit-animals/quiz/ (+ functional tool) | Spirit Animals | 27,100 | 1 |
| 6 | /spirit-animals/wolf/ | Spirit Animals | 2,900 | 1 |
| 7 | /spirit-animals/owl/ | Spirit Animals | 6,600 | 1 |
| 8 | /signs/signs-from-the-universe/ | Signs | 590 | 1 |
| 9 | /angel-numbers/1212/ | Angel Numbers | 1,900 | 1 |
| 10 | /dreams/dreaming-about-snakes/ | Dreams | 22,200 | 1 |
| 11 | /dreams/dreaming-of-getting-pregnant/ | Dreams | 9,900 | 1 |
| 12 | /spirit-animals/spider/ | Spirit Animals | 9,900 | 1 |
| 13 | /spirit-animals/crow/ | Spirit Animals | 8,100 | 1 |
| 14 | /dreams/christian-dream-interpretation/ | Dreams | 2,400 ($6.59) | 1 |
| 15 | /angel-numbers/222/ | Angel Numbers | 2,500 | 1 |
| 16 | /dreams/dream-about-dying/ | Dreams | 6,600 | 1 |
| 17 | /signs/signs-universe-wants-you-to-be-with-someone/ | Signs | 320 | 1 |
| 18 | /dreams/nightmares/ | Dreams | 9,900 | 1 |
| 19 | /spirit-animals/fox/ | Spirit Animals | 5,400 | 1 |
| 20 | /spirit-animals/deer/ | Spirit Animals | 5,400 | 1 |
| 21 | /angel-numbers/333/ | Angel Numbers | 2,000 | 1 |
| 22 | /dreams/dream-about-ex/ | Dreams | 3,600 | 1 |
| 23 | /signs/how-to-ask-universe-for-a-sign/ | Signs | 140 | 2 |
| 24 | /spirit-animals/by-zodiac/gemini/ | Spirit Animals | 1,900 | 2 |
| 25 | /dreams/dream-analysis/ | Dreams | 9,900 | 1 |
| 26 | /dreams/lucid-dreams/ | Dreams | 4,400 | 1 |
| 27 | /angel-numbers/444/ | Angel Numbers | 1,500 | 1 |
| 28 | /dreams/dream-about-snake-bite/ | Dreams | 2,400 | 2 |
| 29 | /spirit-animals/what-is-my-spirit-animal/ | Spirit Animals | 12,100 | 1 |
| 30 | /angel-numbers/555/ | Angel Numbers | 1,500 | 1 |

**Legal pages in parallel** (scope D): About, Contact, Privacy, Terms, Editorial Policy — can be written by user or Claude in parallel with articles.

### Phase E.2 — AdSense application (Week 5)

- Verify pre-application checklist (see above)
- Submit AdSense
- Expected wait: 2-4 weeks for review
- During wait: continue writing articles (don't pause momentum)

### Phase E.3 — Scale post-approval (Weeks 6-20, ~100-150 more articles)

Cadence: 3-5 articles/week. Priority:
- Complete TIER 1 Dreams subjects (~20 more)
- Expand Spirit Animals to 30+ animals
- Complete zodiac spirit animal pages (12 × per sign)
- Angel Numbers: continue working through the easy.csv list
- First Crystals articles (once LowFruits research done)
- Sub-angle pages (biblical/islamic/psychological per top dream subjects)

### Phase E.4 — Long tail + internationalization (Months 6+)

- Complete 500 angel numbers (template-driven)
- Add ES + PT-BR translations for top 50 articles per pillar (spec scope H)
- Begin FR + DE translations
- Personas + `reviewedBy` rollout (spec scope F)

---

## Next Actions

### Immediate (this session or next)

1. **Save this plan + CSVs** — committed alongside this doc
2. **Run LowFruits on Crystals pillar** — blocking for affiliate strategy (user task)
3. **Re-run LowFruits on Signs** with broader seeds for coverage (user task)

### Short-term (next 1-2 sessions)

4. **Build Dreams hub** (`/dreams/index.astro`) + Content Collection schema — mirrors Angel Numbers pattern. Nav activation for Dreams link.
5. **Write first real article end-to-end** — recommend `/angel-numbers/1111/` since infra is already built. Serves as template quality benchmark for everything else.
6. **Legal pages shell** (scope D) — needed before AdSense. 5 pages, BaseLayout only, no ArticleLayout. Placeholder copy OK initially.

### Medium-term (weeks 2-4)

7. **Implement Spirit Animals quiz tool** — this single page is a 27k vol/month magnet. Build React island + logic.
8. **Build Dreams article template** — same as angel-numbers `[number]/index.astro` but for subjects. Content Collection with schema variation (no `themes[]` enum, has `angles: ['biblical', 'islamic', 'psychological']` sub-routes).
9. **Write articles #2-10 from the E.1 roadmap above.**

### Cross-cutting throughout

- **Author byline**: until personas exist (scope F, at 30 articles), use "Celestari Editorial" placeholder
- **Content production**: AI draft (Claude) + human rewrite ≥30% per briefing
- **Quality gate**: every article passes the 16-rule checklist BEFORE publish flag flip

---

*End of page plan.*
