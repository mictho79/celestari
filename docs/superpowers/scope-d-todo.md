# Scope D TODO — Next Phase Checklist

**Context:** Scope C foundation complete (see [scope-c-completion-report.md](scope-c-completion-report.md)). Site is static-build-ready but has placeholder content only, no remote, no domain, no legal pages.

**Purpose of this doc:** actionable checklist for the next session(s), ordered by priority. Each item names the concrete deliverable and references the relevant spec section where applicable.

---

## 🔴 HIGH PRIORITY

### H1. Remote setup — GitHub + Cloudflare Pages

- [ ] Create GitHub repository (public or private decision pending)
- [ ] Push local `main` with all 20 commits: `git remote add origin git@github.com:<user>/celestari.git && git push -u origin main`
- [ ] Connect repository to Cloudflare Pages dashboard
- [ ] Configure build command: `npm run build`, output directory: `dist/`
- [ ] Verify preview deploy URL renders correctly (Cloudflare auto-sets `CF_PAGES_URL` env var → our `astro.config.mjs` fallback chain handles this)
- [ ] Review Cloudflare build logs for any Windows → Linux path issues (paths in the codebase use forward slashes everywhere, should be clean)

### H2. Domain decision + DNS

- [ ] Choose final brand / domain name (`Celestari` is the codebase placeholder — see spec Appendix D)
- [ ] Register the chosen domain
- [ ] Point DNS to Cloudflare Pages (CNAME `www` + A records for apex)
- [ ] Set `SITE_URL` env var in Cloudflare Pages project settings to `https://<chosen-domain>`
- [ ] After first deploy: verify `<link rel="canonical">`, `<meta property="og:url">`, and sitemap `<loc>` all use the real domain
- [ ] Brand name search-&-replace across codebase — the string `Celestari` appears in ~5 places (see spec Appendix D item on domain):
  - `src/components/Nav.astro` (logo text)
  - `src/components/Footer.astro` (copyright)
  - `src/layouts/BaseLayout.astro` (possibly)
  - `src/lib/seo.ts` (publisher name in Article schema)
  - `src/pages/index.astro` (home h1)
  - `astro.config.mjs` / `.env.example` / `robots.txt` (example URLs in comments — non-functional)

### H3. Legal pages shell (scope D in spec Appendix C)

Placeholder copy acceptable initially; real legal review can follow. All pages should use `BaseLayout` directly (no `ArticleLayout`). All should retain `noindex={true}` until reviewed.

- [ ] `src/pages/about.astro`
- [ ] `src/pages/contact.astro`
- [ ] `src/pages/privacy-policy.astro`
- [ ] `src/pages/terms.astro`
- [ ] `src/pages/editorial-policy.astro`
- [ ] Update `Footer.astro` to replace `href="#"` with real URLs on the 5 legal links

### H4. First REAL article content — `/1111/`

Replace the placeholder 1111 JSON with real SEO content:
- [ ] Draft `1111.json` content via Claude (use `docs/seo/keywords-angel-numbers-easy.csv` for target keywords)
- [ ] Manual rewrite ≥30% per briefing guidance (`docs/briefing/CLAUDE_CODE_BRIEFING.md`)
- [ ] Fill all schema fields: full `lead`, realistic `themes[]` excerpts, 2–3 article `sections`, 4–6 FAQ items
- [ ] Set `isPlaceholder: false` and `status: 'published'` — the Zod `.refine()` will block the build if either flag is wrong
- [ ] Delete `222.placeholder.json` or replace with its own real content
- [ ] Verify FAQ JSON-LD renders with the new real questions (Google Rich Results Test: https://search.google.com/test/rich-results)

### H5. SEO readiness validation before flipping noindex → index

- [ ] Enable the sitemap filter in `astro.config.mjs` (remove the TODO comment block, implement the filter function per inline doc):
  ```ts
  filter: (page) => {
    // Exclude pages whose backing entry has status !== 'published' or isPlaceholder === true
  }
  ```
- [ ] Flip `public/robots.txt` from `Disallow: /` to `Allow: /` + uncomment the `Sitemap:` line (replace example URL with real domain)
- [ ] On the published pages, remove the default `noindex={true}` override chain — set `BaseLayout` default to `noindex={false}` OR override explicitly on the article template only when `shouldNoindex(entry.data) === false`
- [ ] Validate with Lighthouse CI (perf ≥95, SEO 100, a11y ≥95 per spec rule 3) on at least 3 pages
- [ ] Submit sitemap to Google Search Console
- [ ] Check that `<meta name="robots">` reads `index, follow` on the real published page, not `noindex, nofollow`

---

## 🟡 MEDIUM PRIORITY

### M1. Guardrail smoke test in production

- [ ] Verify that a JSON file with `isPlaceholder: true` still gets `noindex` even after the robots.txt is flipped (proves defense-in-depth)
- [ ] Verify that deliberately setting `status: 'published'` + `isPlaceholder: true` fails the Cloudflare build with the `.refine()` error message (proves guardrail #6)
- [ ] Verify that the dev-time console logger (`placeholder-warning` integration) still fires on the dev server — important for ongoing awareness when adding new content

### M2. Calculator implementation — `/angel-numbers/calculator/`

Scope C left this as a `<h1>Coming soon</h1>` stub. Implement the real tool:
- [ ] Decide calculator algorithm (birth-date reduction? sum of digits?)
- [ ] Create `src/components/react/AngelCalculator.tsx` (React island, hydrate `client:load`)
- [ ] Wire into `src/pages/angel-numbers/calculator/index.astro` replacing the stub
- [ ] Use existing form components or add minimal `<input type="date">` + `<button>`
- [ ] Post-calculation, redirect or anchor-link to the relevant `/angel-numbers/<result>/` page
- [ ] Keep CTA on article pages intact (`pillarPath('angelNumbers', 'en', 'calculator')` already points correctly)

### M3. Daily Sign widget — `/daily/`

- [ ] Create `src/pages/daily/index.astro`
- [ ] Logic: random daily number + sign (cookie-based persistence per spec)
- [ ] Vanilla JS or tiny React island (probably vanilla — ~20 lines)
- [ ] Add to Nav if `activePillar` concept extends to tools, or add a distinct "Tools" section

### M4. Scope F — Dreams pillar mirror (spec Appendix C)

- [ ] Create `src/content/dreams/en/` with `[subject].json` structure matching `angelNumbers` schema
- [ ] Decide on the `themes` enum for dreams (biblical-meaning, islamic-meaning, psychological-meaning per spec arbo)
- [ ] Create `src/pages/dreams/index.astro` (hub) + `src/pages/dreams/[subject]/index.astro` (template)
- [ ] Add `dreams` case to `Nav.astro` activePillar logic (already there, just needs real URLs)
- [ ] Duplicate or generalize `lib/content.ts` helpers — consider refactoring to `getCollection<TPillar>()` generic

### M5. Structured data polish across all pillars

- [ ] Decide on Organization schema vs Person schema for publisher (currently `Celestari` organization — might want to expose a real logo + social handles)
- [ ] Add `WebSite` schema with SearchAction on the home page (sitelinks search box eligibility)
- [ ] Once personas are introduced (scope F): wire `reviewedBy` into Article JSON-LD schema

### M6. OG image generation

- [ ] Create a default OG image (1200×630, brand colors, logo, tagline)
- [ ] Optional: dynamic OG per-page via a small build script or external service (og-image.vercel.app style)
- [ ] Wire `ogImage` prop on all pages or set a fallback default in `BaseLayout.astro`

---

## 🟢 LOW PRIORITY

### L1. Analytics — Cloudflare Web Analytics

- [ ] Enable Cloudflare Web Analytics in dashboard (RGPD-friendly, no cookies)
- [ ] Add the one-line script snippet to `BaseLayout.astro` (inside `<head>`, with `is:inline`)
- [ ] Verify first pageview hits the dashboard

### L2. RSS feed

- [ ] Decide if RSS is worth it (editorial niche, content-heavy → yes, probably)
- [ ] Use `@astrojs/rss` (add as dependency)
- [ ] Create `src/pages/rss.xml.ts` pulling from `getCollection('angelNumbers')` with filter `status === 'published'`
- [ ] Link `<link rel="alternate" type="application/rss+xml">` in `BaseLayout.astro` `<head>`

### L3. Persona introduction (at 30+ published pages)

Per spec Appendix C scope F:
- [ ] Create 1–3 author personas (Midjourney photos in `public/authors/<slug>.webp`)
- [ ] Create `src/content/authors/en/<slug>.json` with bio + credentials
- [ ] Add `authors` Content Collection with its own Zod schema
- [ ] Populate `author` field on all published article JSONs
- [ ] Create `/authors/[slug]/` page generating author landing pages
- [ ] Add `reviewedBy` where appropriate (money pages, YMYL topics)

### L4. FloatingStars (original mockup concept)

The mockup HTML had small white twinkling stars ABOVE the aurora (distinct from FloatingSparkles gold particles). Decision: either implement as a second overlay or fold into FloatingSparkles (mix gold + white).
- [ ] Decide: keep gold-only sparkles (current) vs mix with white twinkle stars
- [ ] If mixing: update FloatingSparkles to add a 3rd color class `.sparkle--white` with 10-15% weight

### L5. Performance micro-optimizations (only if Lighthouse flags issues)

- [ ] Investigate further font subsetting (currently loading vietnamese WOFF2 even though unused at runtime — cosmetic only, not actually fetched)
- [ ] Consider CSS minification settings
- [ ] Review the 41 TS strict-mode hints — none blocking, but could be cleaned if user wants a zero-hint baseline

### L6. Other pillars (scope J per spec Appendix C)

- [ ] Spirit Animals pillar
- [ ] Crystals pillar (with affiliate Amazon integration once 20+ pages published)
- [ ] Signs pillar

---

## 📋 Cross-cutting reminders

- **Brand name "Celestari"** is a placeholder everywhere — see H2 for the full search-&-replace list
- **The spec is canonical** — any drift from it should be documented in a new appendix entry, same as we did for the Astro v6 migration
- **Every commit should remain atomic** with a clear conventional-commits message — the 20-commit history from scope C is the pattern
- **PAUSE checkpoints** for visual work (desktop + mobile 390×844 screenshots) remain valuable — scope D legal pages don't need them, but real content + first publication pages do
- **`npm run build` must stay clean** (0 errors, 0 warnings) before every merge / deploy
