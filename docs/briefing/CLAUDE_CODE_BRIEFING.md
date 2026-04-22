# 🚀 Briefing Complet — Celestari (ou nom à définir)

## Tu es Claude Code. Voici ton contexte complet pour ce projet.

Je suis un créateur de sites SEO en temps plein. Je viens de passer plusieurs heures avec Claude sur Claude.ai à définir la stratégie, la niche, le design system et l'architecture d'un nouveau site. Tu prends maintenant le relais pour l'implémentation technique. Ce document contient **tout ce que tu dois savoir** pour être opérationnel immédiatement.

---

## 🎯 Objectif du projet

Créer un **site content-heavy multilingue** dans la niche **significations spirituelles** (angel numbers, dreams, spirit animals, crystals, signs), optimisé SEO, monétisé via **AdSense** (puis Mediavine à partir de 50k sessions/mois), avec potentiel d'affiliate Amazon sur le silo Crystals.

**Vision** : ne pas faire un blog SEO générique de plus, mais un **compagnon spirituel premium** qui se démarque par son design "Cosmic Editorial Dreamy" et qui survit aux updates HCU de Google grâce à une qualité perçue supérieure.

**Objectif de revenus** : 300-1000 €/mois après 6 mois, plusieurs k€/mois après 12 mois grâce au rollout multilingue.

---

## 🔍 Stratégie SEO validée

### Méthodologie : LowFruits + contenu long-form

On cible des keywords avec **SERP faible** (weak spots dans le top 10, forums/UGC présents, DA moyen des concurrents bas). Les outils utilisés :
- **LowFruits.io** : pour identifier les keywords faciles à ranker
- **Ahrefs / Semrush** : pour enrichir en parallèle (optionnel)

### Keywords prioritaires identifiés

Dans la niche angel numbers, les patterns gagnants (SERP faciles, weak spots confirmés) sont :

1. **`[NUMBER] twin flame`** — filon massif, ~100+ keywords faciles identifiés (ex: "1111 angel number twin flame" → Vol 1000, SD=2, weak spots confirmés)
2. **`[NUMBER] pregnancy`** — niche émotionnelle forte, ~15 keywords faciles
3. **`[NUMBER] love`** — volume énorme mais plus compétitif
4. **`[NUMBER] biblical meaning`** — angle sous-exploité
5. **`seeing [NUMBER]` / `keep seeing [NUMBER]`** — intent ultra-clair
6. **Core pages `[NUMBER] angel number meaning`** (plus compétitives, à publier après les satellites pour recevoir le jus des internal links)

### Stratégie multilingue (rollout progressif)

**Phase 1 (mois 1-3)** : EN uniquement, construire l'autorité topique
**Phase 2 (mois 4-5)** : + ES + PT-BR (audience massive, concurrence faible)
**Phase 3 (mois 6-7)** : + FR + DE (RPM élevé)
**Phase 4 (mois 8-10)** : + IT + NL + PL
**Phase 5 (mois 11-12)** : les 6 autres langues restantes (ciblage 15 langues total)

URLs pattern : `/[lang]/...` (EN sans préfixe comme langue par défaut)

### Approche qualité hybride

- **IA assistée** (pas IA brute) : Claude/GPT pour draft, rewrite humain ~30% du contenu
- **Rythme soutenu mais humain** : 10-15 pages/semaine par langue max
- **E-E-A-T** : persona(s) auteur à ajouter dès 30 pages publiées (pas tout de suite)
- **Fork multilingue** : traduire des pages quality EN plutôt que générer nativement dans chaque langue

---

## 🏛️ Architecture du site — les 5 piliers

```
/
├── angel-numbers/              [PILIER 1 — focus initial]
│   ├── index.astro             [Hub]
│   ├── [number].astro          [~500 pages piliers]
│   ├── [number]/
│   │   ├── twin-flame.astro    [Sous-pages thème]
│   │   ├── love.astro
│   │   ├── career.astro
│   │   ├── pregnancy.astro
│   │   └── biblical-meaning.astro
│   └── calculator.astro        [OUTIL 1]
│
├── dreams/                     [PILIER 2]
│   ├── index.astro
│   ├── [subject].astro         [~300-500 pages]
│   └── [subject]/
│       ├── biblical-meaning.astro
│       ├── islamic-meaning.astro
│       └── psychological-meaning.astro
│
├── spirit-animals/             [PILIER 3]
│   ├── index.astro
│   ├── [animal].astro          [~150-200 pages]
│   └── [animal]/
│       ├── in-dreams.astro
│       ├── tattoo-meaning.astro
│       └── as-totem.astro
│
├── crystals/                   [PILIER 4 — affiliate potentiel]
│   ├── index.astro
│   ├── [crystal].astro         [~100-150 pages]
│   └── [crystal]/
│       ├── properties.astro
│       ├── how-to-use.astro
│       └── for-[intention].astro
│
├── signs/                      [PILIER 5 — glue topique]
│   ├── index.astro
│   └── [sign].astro            [~100 pages]
│
├── daily/                      [OUTIL 2]
│   └── index.astro             [Daily Sign — nombre + signe du jour]
│
├── about.astro
├── contact.astro
├── privacy-policy.astro
├── terms.astro
└── editorial-policy.astro
```

**Règle critique** : on démarre les 5 piliers en parallèle (hub pages + 5-10 pages chacun) dès le jour 1, puis on scale pilier par pilier dans l'ordre (angel numbers d'abord = ton winner).

**Outils inclus dès le début** :
1. **Angel Number Calculator** (`/angel-numbers/calculator/`) : input date de naissance ou nombre vu → calcule/affiche la signification
2. **Daily Sign** (`/daily/`) : nombre + signe du jour aléatoire, cookie-based pour persistence

---

## 💻 Stack technique

### Framework principal : **Astro 5.x**

Pourquoi Astro :
- Zéro JS par défaut → Lighthouse 98-100 → SEO parfait
- Content Collections pour gérer 500+ pages dynamiques proprement
- i18n natif parfait pour le multilingue
- Support Cloudflare Pages officiel (adapter natif)
- Islands architecture : React/Framer Motion uniquement où nécessaire

### Stack complet

```
Framework:       Astro 5.x (output: static)
Styling:         Tailwind CSS 4
Composants JS:   React islands (pour Framer Motion)
Content:         Astro Content Collections (JSON + MDX)
i18n:            Astro i18n natif
Animations:      Framer Motion (React islands) + CSS
Particles:       tsparticles (island client:visible)
Icons:           Lucide React
Fonts:           Fraunces + Inter (via Fontsource, self-hosted pour perfs)
Hosting:         Cloudflare Pages
Images:          Astro Image (Sharp) + potentiellement Cloudflare Images plus tard
3D:              Spline (exports en WebM vidéo, 2-3 scenes max total)
Schema markup:   astro-seo + JSON-LD manuel
```

### Ce qu'il NE FAUT PAS faire
- ❌ Pas de Next.js (overkill pour notre cas, moins bon fit Cloudflare)
- ❌ Pas de React partout (utiliser React uniquement dans les islands interactives)
- ❌ Pas de 3D Spline sur chaque page (réservé à homepage + hubs = 2-3 scenes max)
- ❌ Pas d'images stock génériques (Midjourney/DALL-E pour les visuels uniques)

---

## 🎨 Design System — "Cosmic Editorial Dreamy"

### Palette de couleurs

```css
--bg-deepest:       #0F0A22   /* Hero sections, contrast zones */
--bg-primary:       #1A1432   /* Fond global du site */
--bg-surface:       #241A44   /* Cards, containers */
--bg-elevated:      #2F2356   /* Cards au hover */

--accent-gold:      #FFD36E   /* Accent principal */
--accent-gold-glow: #FFDF94   /* Hover states */
--accent-lavender:  #C4A5F5   /* Secondary accent */

--text-primary:     #F8F5FF   /* Corps principal */
--text-secondary:   #C9C2E0   /* Sous-titres */
--text-muted:       #8B82AB   /* Metadata */

--border-subtle:    #2F2555
--border-glow:      #FFD36E40
```

### Typography

- **Display (titres)** : **Fraunces** — Google Fonts, variable font avec SOFT axis
- **Body** : **Inter** — Google Fonts, variable
- Exploiter `font-variation-settings: "SOFT" 50` pour variations subtiles
- Italics Fraunces pour les moments dramatiques (drop caps, emphase, chiffres)

### Principes visuels signature

1. **Aurora backgrounds** : blobs flous animés (CSS, `filter: blur(120px)`)
2. **Grain overlay** : texture SVG noise subtile (opacity 0.06, mix-blend-mode overlay)
3. **Shimmer text** sur les grands nombres (gradient animé gold/blanc)
4. **Glow hover** sur les cards (border + shadow gold)
5. **Drop caps éditoriales** sur les lead paragraphs
6. **Fade-up scroll reveal** via IntersectionObserver

### 3D Spline — guidelines strictes

- Max **3 scenes signature** sur tout le site (homepage, angel numbers hub, dreams hub)
- Export en **WebM vidéo** (pas JS scenes) pour légèreté
- Lazy-load obligatoire
- Fallback image poster
- Mobile : remplacer par gradient CSS (perfs)

### Référence visuelle

**IMPORTANT** : un mockup HTML complet de la page "Angel Number 1111" existe déjà, il contient tout le design system appliqué (aurora, grain, shimmer, cards, typo, animations). Il est dans le projet sous `reference/angel-number-1111-mockup.html`. **Utilise-le comme source de vérité visuelle.**

Le document complet du design system (tokens, composants, Tailwind config) est dans `reference/DESIGN_SYSTEM.md`.

---

## ✅ Ce que je veux que tu fasses maintenant

### Étape 1 — Setup projet Astro

1. Initialise un projet Astro 5 avec Tailwind CSS 4 et l'adapter Cloudflare
   ```bash
   npm create astro@latest . -- --template minimal --typescript strict
   npm install @astrojs/tailwind @astrojs/cloudflare @astrojs/react @astrojs/sitemap
   npm install motion lucide-react @fontsource-variable/fraunces @fontsource-variable/inter
   ```

2. Configure `astro.config.mjs` :
   - Output: `static`
   - Adapter: `@astrojs/cloudflare`
   - Intégrations: Tailwind, React, Sitemap
   - i18n : defaultLocale `en`, locales `['en', 'es', 'pt', 'fr', 'de']` (on commence simple, on ajoutera le reste plus tard)

3. Copie/intègre le `DESIGN_SYSTEM.md` → tokens dans `tailwind.config.js`

4. Setup `src/styles/global.css` avec les CSS variables, grain overlay, aurora animations, shimmer keyframes (prends le CSS du mockup HTML et adapte-le proprement)

### Étape 2 — Structure de base

Crée la structure de fichiers complète (arbo ci-dessus). Pour chaque page dynamique (`[number].astro`, `[subject].astro`, etc.), utilise **Astro Content Collections** :

```ts
// src/content/config.ts
import { defineCollection, z } from 'astro:content';

const angelNumbers = defineCollection({
  type: 'data',
  schema: z.object({
    number: z.string(),
    meaning: z.string(),
    themes: z.object({
      love: z.string(),
      twinFlame: z.string(),
      career: z.string(),
      pregnancy: z.string(),
      biblical: z.string(),
    }),
    relatedNumbers: z.array(z.string()),
    lastUpdated: z.string(),
  }),
});

export const collections = { angelNumbers };
```

Un JSON par nombre dans `src/content/angelNumbers/1111.json`, `1212.json`, etc. → **1 template génère les 500 pages**.

### Étape 3 — Composants clés à créer

**Layouts** :
- `src/layouts/BaseLayout.astro` — SEO meta, schema markup, aurora bg, grain overlay, nav, footer
- `src/layouts/ArticleLayout.astro` — extends Base, ajoute breadcrumb, structure article

**Composants** :
- `Nav.astro` — nav fixe glassmorphisée (voir mockup)
- `Footer.astro` — minimaliste, liens légaux, language switcher
- `AuroraBackground.astro` — les 2 blobs flous animés
- `GrainOverlay.astro` — SVG noise overlay
- `ThemeCard.astro` — card hover glow pour les thèmes (love, twin flame, etc.)
- `NumberPill.astro` — pill des related numbers
- `CallToAction.astro` — section CTA (calculator)
- `BreadCrumb.astro`
- `FeaturedQuote.astro` — blockquote stylée avec guillemets Fraunces géants

**React islands** (uniquement où on a besoin de Framer Motion ou d'interactivité) :
- `src/components/react/AnimatedNumber.tsx` — le shimmer du grand nombre avec Framer Motion
- `src/components/react/ScrollReveal.tsx` — wrapper fade-up avec Framer Motion
- `src/components/react/AngelCalculator.tsx` — l'outil calculator (date de naissance → angel number)

### Étape 4 — La première page complète

Une fois la structure posée, implémente **la page `/angel-numbers/1111/`** en utilisant le mockup HTML comme référence. Ça servira de template pour toutes les autres.

Contenu à mettre (je te fournirai plus tard) :
- Meaning général de 1111
- Love meaning
- Twin flame meaning (priorité SEO)
- Career meaning
- Pregnancy meaning
- Biblical meaning
- Related numbers
- FAQ schema

### Étape 5 — Pages légales + About

Génère `about.astro`, `privacy-policy.astro`, `terms.astro`, `editorial-policy.astro`, `contact.astro`.
Pas de persona auteur pour l'instant (sera ajouté plus tard à 30 pages publiées).

---

## 🚧 Règles d'or pour TOI, Claude Code

1. **Qualité > Vitesse.** Je préfère 1 composant parfait à 10 composants moyens. Ce design doit être "wow" quand je le vois.

2. **Suis le design system à la lettre.** Couleurs exactes, tokens Tailwind, typography scale. Pas d'improvisation sur les valeurs.

3. **Performance obligatoire.** Target Lighthouse : Perf 95+, SEO 100, Accessibility 95+. Pas d'excuse.

4. **Accessibilité non négociable.** Contraste WCAG AA, focus states, semantic HTML, alt text, `prefers-reduced-motion` respecté.

5. **SEO technique bulletproof :**
   - Schema markup JSON-LD (Article, FAQ, BreadcrumbList, WebSite)
   - Open Graph + Twitter cards
   - Canonical URLs
   - Sitemap auto-généré
   - `hreflang` tags pour multilingue
   - Internal linking dense entre pages liées
   - URLs propres et sémantiques

6. **Mobile-first.** Je veux que le mobile soit aussi soigné que le desktop. Les 3D scenes deviennent des gradients CSS sur mobile.

7. **Code propre et maintenable.** TypeScript strict, composants bien nommés, commentaires aux endroits non-triviaux, structure de fichiers claire. Je vais ajouter 15 langues plus tard, il faut que ça scale.

8. **N'invente pas.** Si tu as un doute sur une valeur de design ou une décision stratégique, demande-moi. On a passé 4h à définir ça ensemble, je veux que tu respectes les choix.

9. **Pose-moi des questions** si le contexte est flou. Je préfère te répondre 2 minutes que de devoir tout refaire.

10. **N'installe pas de libs sans me demander.** Le stack est arrêté, pas de créativité supplémentaire sans validation.

---

## 📦 Fichiers de référence fournis

Dans ce projet tu trouveras :
- `reference/DESIGN_SYSTEM.md` — design system complet (tokens, composants, Tailwind config, guidelines)
- `reference/angel-number-1111-mockup.html` — mockup HTML fonctionnel d'une page type, SOURCE DE VÉRITÉ VISUELLE

Commence par lire ces deux fichiers attentivement avant toute action.

---

## 🎬 Première action attendue de ta part

1. Lis `reference/DESIGN_SYSTEM.md` en entier
2. Ouvre et analyse `reference/angel-number-1111-mockup.html` (structure, CSS, animations)
3. Propose-moi **un plan d'exécution** en 5-10 étapes pour la setup initial (avec tes questions éventuelles)
4. **Attends ma validation** avant de commencer le code

---

## 💭 Notes additionnelles

- **Nom de domaine** : pas encore choisi (le mockup utilise "Celestari" comme placeholder). À définir ensemble plus tard.
- **Deployment** : Cloudflare Pages connecté au repo Git. Build command : `npm run build`. Output : `dist/`.
- **Variables d'env** : aucune pour l'instant (pur static).
- **Analytics** : Cloudflare Web Analytics (RGPD-friendly, pas de cookies bannière).
- **Recherche keywords** : je continue LowFruits en parallèle et je te donnerai la shopping list de keywords par pilier.
- **Production de contenu** : IA assistée via Claude, je rewrite manuellement. Je te donnerai la structure JSON type quand on attaquera les premiers articles.

---

**Prêt ? Lis les fichiers de référence, propose ton plan d'action, et go. 🌙✨**

---

## 📝 Annotations de session 2026-04-22

Cette version du briefing contient quelques imprécisions techniques qui ont été corrigées dans la spec de design finale :

- **Tailwind 4** (comme spécifié) mais installation via `@tailwindcss/vite` (pas `@astrojs/tailwind` qui est pour v3)
- **Output pur statique sans adapter** (le briefing mentionnait `output: static` ET `@astrojs/cloudflare`, qui sont contradictoires ; Cloudflare Pages build du dist/ directement sans adapter)
- **Motion** (pas `framer-motion`, renommé fin 2024)
- **i18n** : scaffold avec `locales: ['en']` uniquement Phase 1, les autres locales ajoutées aux phases 2+

Les choix stratégiques (niche, piliers, rollout multilingue, design direction) sont conservés tels quels. Voir la spec de design pour les décisions techniques finales : [`docs/superpowers/specs/2026-04-22-celestari-foundation-design.md`](../superpowers/specs/2026-04-22-celestari-foundation-design.md).
