# Design System — Site Spirituel (Angel Numbers, Dreams, Spirit Animals, Crystals, Signs)

**Direction Artistique : Cosmic Editorial Dreamy**

---

## 🎨 Palette de couleurs

### Backgrounds
| Token | HEX | Usage |
|-------|-----|-------|
| `--bg-deepest` | `#0F0A22` | Hero sections, contrast zones |
| `--bg-primary` | `#1A1432` | Fond global du site |
| `--bg-surface` | `#241A44` | Cards, containers, sections élevées |
| `--bg-elevated` | `#2F2356` | Cards au hover, modals |

### Accents
| Token | HEX | Usage |
|-------|-----|-------|
| `--accent-gold` | `#FFD36E` | Accent principal, CTAs, highlights |
| `--accent-gold-glow` | `#FFDF94` | Hover states, glows |
| `--accent-gold-soft` | `#FFD36E33` | Borders subtiles, backgrounds hover |
| `--accent-lavender` | `#C4A5F5` | Secondary accent, touches |
| `--accent-lavender-soft` | `#C4A5F533` | Aurora backgrounds, glows |

### Typography colors
| Token | HEX | Usage |
|-------|-----|-------|
| `--text-primary` | `#F8F5FF` | Corps principal, titres |
| `--text-secondary` | `#C9C2E0` | Sous-titres, intros |
| `--text-muted` | `#8B82AB` | Metadata, dates, hints |
| `--text-disabled` | `#5D5578` | Placeholders, disabled |

### Utilitaires
| Token | HEX | Usage |
|-------|-----|-------|
| `--border-subtle` | `#2F2555` | Séparateurs, card borders |
| `--border-glow` | `#FFD36E40` | Hover borders |
| `--shadow-cosmic` | `0 20px 60px -15px #0F0A22AA` | Shadows générales |
| `--shadow-gold-glow` | `0 0 30px #FFD36E33` | Glow effects |

---

## 🔤 Typography

### Stack
- **Display** : Fraunces (Google Fonts, variable font)
- **Body** : Inter (Google Fonts, variable font)

### Import
```html
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght,SOFT@0,9..144,100..900,0..100;1,9..144,100..900,0..100&family=Inter:wght@400..700&display=swap" rel="stylesheet">
```

### Hiérarchie

| Level | Font | Size | Weight | Line-height | Letter-spacing | Usage |
|-------|------|------|--------|-------------|----------------|-------|
| `hero` | Fraunces | clamp(3.5rem, 10vw, 8rem) | 400 | 0.95 | -0.03em | Homepage hero, nombres géants |
| `h1` | Fraunces | clamp(2.5rem, 6vw, 4.5rem) | 400 | 1.05 | -0.02em | Titres pages piliers |
| `h2` | Fraunces | clamp(1.75rem, 3.5vw, 2.75rem) | 500 | 1.15 | -0.015em | Sections |
| `h3` | Fraunces | clamp(1.25rem, 2.5vw, 1.75rem) | 500 | 1.25 | -0.01em | Sub-sections |
| `body-lg` | Inter | 1.125rem (18px) | 400 | 1.75 | 0 | Intros, lead paragraphs |
| `body` | Inter | 1rem (16px) | 400 | 1.7 | 0 | Corps principal |
| `body-sm` | Inter | 0.875rem (14px) | 500 | 1.5 | 0.01em | Captions, metadata |
| `ui` | Inter | 0.875rem (14px) | 500 | 1.2 | 0.02em | Buttons, labels |

### Details spéciaux
- **Fraunces variable settings** : toujours exploiter `SOFT` (0-100) et `opsz` pour des variations subtiles
- **Italics Fraunces** : magnifiques, à utiliser pour les "drop caps" et moments dramatiques
- **Numbers display** : Fraunces weight 300, italic, letter-spacing -0.04em, taille énorme

---

## 📐 Spacing System

Base : 4px (0.25rem). Échelle Fibonacci-inspired pour une hiérarchie naturelle.

```
--space-1:  0.25rem  (4px)
--space-2:  0.5rem   (8px)
--space-3:  0.75rem  (12px)
--space-4:  1rem     (16px)
--space-6:  1.5rem   (24px)
--space-8:  2rem     (32px)
--space-12: 3rem     (48px)
--space-16: 4rem     (64px)
--space-24: 6rem     (96px)
--space-32: 8rem     (128px)
--space-48: 12rem    (192px)
```

**Rules of thumb :**
- Entre sections majeures : `space-24` ou `space-32`
- Entre éléments d'une même section : `space-8` à `space-12`
- Padding cards : `space-8` à `space-12`
- Gap entre paragraphes : `space-6`

---

## 🎯 Border Radius

```
--radius-sm:   0.5rem   (8px)   - buttons small, tags
--radius-md:   1rem     (16px)  - buttons, inputs
--radius-lg:   1.5rem   (24px)  - cards, containers
--radius-xl:   2rem     (32px)  - hero elements, featured
--radius-full: 9999px           - pills, avatars
```

---

## ✨ Effects signature

### Aurora Background (CSS only — à utiliser sur 90% des pages)
```css
.aurora-bg {
  position: absolute;
  inset: 0;
  overflow: hidden;
  z-index: -1;
  pointer-events: none;
}
.aurora-bg::before,
.aurora-bg::after {
  content: '';
  position: absolute;
  border-radius: 50%;
  filter: blur(120px);
  opacity: 0.4;
  mix-blend-mode: screen;
  animation: drift 20s ease-in-out infinite;
}
.aurora-bg::before {
  width: 600px; height: 600px;
  background: radial-gradient(circle, #C4A5F5, transparent 70%);
  top: -200px; left: -100px;
}
.aurora-bg::after {
  width: 500px; height: 500px;
  background: radial-gradient(circle, #FFD36E, transparent 70%);
  bottom: -150px; right: -100px;
  animation-delay: -10s;
}
@keyframes drift {
  0%, 100% { transform: translate(0, 0) scale(1); }
  50% { transform: translate(40px, -30px) scale(1.1); }
}
```

### Grain Overlay (texture cosmique subtile)
```css
.grain {
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E");
  opacity: 0.08;
  pointer-events: none;
  mix-blend-mode: overlay;
}
```

### Gold Glow Hover
```css
.gold-glow:hover {
  box-shadow: 0 0 40px -5px #FFD36E66;
  border-color: #FFD36E;
  transform: translateY(-2px);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
```

### Shimmer Text (pour les nombres signature)
```css
.shimmer-text {
  background: linear-gradient(
    110deg,
    #FFD36E 0%,
    #FFDF94 45%,
    #F8F5FF 50%,
    #FFDF94 55%,
    #FFD36E 100%
  );
  background-size: 200% 100%;
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
  animation: shimmer 4s linear infinite;
}
@keyframes shimmer {
  0% { background-position: 100% 0; }
  100% { background-position: -100% 0; }
}
```

---

## 🎬 Animation principles

### Durées
- `fast` : 150ms (micro-interactions, hover states)
- `base` : 300ms (transitions standards)
- `smooth` : 600ms (reveal animations)
- `slow` : 1200ms (page entrances)
- `ambient` : 8-20s (aurora drift, background anims)

### Easings
```css
--ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);     /* Reveal */
--ease-smooth:   cubic-bezier(0.4, 0, 0.2, 1);       /* Standard */
--ease-bounce:   cubic-bezier(0.68, -0.55, 0.265, 1.55); /* Playful */
--ease-dramatic: cubic-bezier(0.7, 0, 0.3, 1);       /* Hero */
```

### Patterns
- **Scroll reveal** : fade + translateY(30px) sur `IntersectionObserver`
- **Stagger lists** : 80ms delay entre items
- **Hero entrance** : opacity + scale(0.96) → 1, 1200ms `ease-dramatic`
- **Number reveal** : typewriter ou count-up selon contexte

---

## 🧱 Composants de base

### Button

**Primary (gold)**
```
Background: linear-gradient(135deg, #FFD36E, #FFDF94)
Color: #1A1432
Padding: 16px 32px
Border-radius: 9999px (pill)
Font: Inter 500, 15px, letter-spacing 0.02em
Hover: scale(1.02) + shadow gold glow
```

**Secondary (outline)**
```
Background: transparent
Color: #F8F5FF
Border: 1px solid #2F2555
Padding: 16px 32px
Border-radius: 9999px
Hover: border #FFD36E + background #FFD36E08
```

**Ghost**
```
Background: transparent
Color: #C9C2E0
Padding: 12px 24px
Hover: color #FFD36E + underline
```

### Card

```
Background: #241A44 (--bg-surface)
Border: 1px solid #2F2555
Border-radius: 24px (--radius-lg)
Padding: 40px (space-10)
Shadow: 0 20px 60px -15px #0F0A22AA
Hover:
  - border-color: #FFD36E40
  - shadow: 0 30px 80px -15px #0F0A22CC, 0 0 40px -5px #FFD36E33
  - transform: translateY(-4px)
Transition: 400ms ease-smooth
```

### Navigation

```
Fixed top, backdrop-blur-xl
Background: rgba(26, 20, 50, 0.7)
Border-bottom: 1px solid #2F255580
Padding: 20px 48px
Logo: Fraunces 600, letter-spacing -0.02em
Links: Inter 500, 14px, color #C9C2E0
Active link: color #FFD36E + underline gold
```

---

## 🖼️ Imagery guidelines

### 3D Scenes Spline (limites strictes)
- **Homepage hero** : 1 scene (cristal qui flotte + rotate doux)
- **Angel Numbers hub** : 1 scene (sphère cosmique avec nombres qui flottent autour)
- **Dreams hub** : 1 scene (lune stylisée + étoiles)
- **Autres pages** : aurora CSS uniquement

### Scene export guidelines
- Format : WebM vidéo (plus léger que JS scenes)
- Résolution : 1920x1080 max, 30fps
- Poids cible : < 500KB par scene
- Lazy-load obligatoire
- Fallback image (poster) pour les navigateurs qui bloquent

### Photos (si utilisées)
- Midjourney/DALL-E uniquement, pas de stock photos
- Style prompt base : "cosmic ethereal dreamy, deep purple and gold tones, soft mist, mystical atmosphere, cinematic lighting, 35mm film grain"
- Traitement : toujours overlay sombre + grain
- Format : WebP, largeur max 1600px

### Icons
- Lucide React (base) : étoile, lune, soleil, sparkles
- Trait : 1.5px
- Color : inherit (pour flexibilité accent)
- Size : 16/20/24px selon contexte

---

## 📱 Responsive

### Breakpoints
```
sm:   640px
md:   768px
lg:   1024px
xl:   1280px
2xl:  1536px
```

### Mobile-first rules
- Typography : `clamp()` systématiquement pour fluid sizing
- Spacing : réduit de 40% en mobile (space-32 → space-16)
- 3D scenes : remplacées par gradient CSS sur mobile (perfs)
- Navigation : burger menu avec drawer overlay
- Touch targets : minimum 44px

---

## ♿ Accessibilité

- **Contraste** : tous les textes passent WCAG AA (4.5:1 minimum)
- **Focus states** : visible sur tous les éléments interactifs (outline gold 2px)
- **Motion** : respecter `prefers-reduced-motion` (désactiver animations non essentielles)
- **Semantic HTML** : structure propre, pas de div soup
- **Alt text** : sur toutes les images/scenes
- **Keyboard nav** : complète, pas de traps

---

## 🎯 Tailwind Config (à copier dans `tailwind.config.js`)

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          deepest: '#0F0A22',
          primary: '#1A1432',
          surface: '#241A44',
          elevated: '#2F2356',
        },
        accent: {
          gold: '#FFD36E',
          'gold-glow': '#FFDF94',
          lavender: '#C4A5F5',
        },
        text: {
          primary: '#F8F5FF',
          secondary: '#C9C2E0',
          muted: '#8B82AB',
          disabled: '#5D5578',
        },
        border: {
          subtle: '#2F2555',
          glow: '#FFD36E40',
        },
      },
      fontFamily: {
        display: ['Fraunces', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'hero': ['clamp(3.5rem, 10vw, 8rem)', { lineHeight: '0.95', letterSpacing: '-0.03em' }],
        'h1': ['clamp(2.5rem, 6vw, 4.5rem)', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'h2': ['clamp(1.75rem, 3.5vw, 2.75rem)', { lineHeight: '1.15', letterSpacing: '-0.015em' }],
        'h3': ['clamp(1.25rem, 2.5vw, 1.75rem)', { lineHeight: '1.25', letterSpacing: '-0.01em' }],
      },
      animation: {
        'drift': 'drift 20s ease-in-out infinite',
        'shimmer': 'shimmer 4s linear infinite',
        'fade-up': 'fadeUp 800ms cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      backdropBlur: {
        xl: '24px',
      },
      boxShadow: {
        'cosmic': '0 20px 60px -15px #0F0A22AA',
        'gold-glow': '0 0 40px -5px #FFD36E66',
        'card-hover': '0 30px 80px -15px #0F0A22CC, 0 0 40px -5px #FFD36E33',
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'dramatic': 'cubic-bezier(0.7, 0, 0.3, 1)',
      },
    },
  },
  plugins: [],
}
```

> **Note d'implémentation (2026-04-22)** : en Tailwind 4, cette config `tailwind.config.js` est remplacée par un bloc `@theme` dans `src/styles/global.css`. Le mapping 1:1 des tokens est documenté dans [`docs/superpowers/specs/2026-04-22-celestari-foundation-design.md`](../superpowers/specs/2026-04-22-celestari-foundation-design.md) §2. Le présent document reste la source d'origine du design system.

---

## 📋 Checklist avant chaque page

- [ ] Aurora background présent (ou 3D scene si page signature)
- [ ] Grain overlay appliqué
- [ ] Typography hiérarchie respectée (Fraunces display / Inter body)
- [ ] Contraste texte validé
- [ ] Animations fade-up au scroll sur sections
- [ ] Hover states gold glow sur cards
- [ ] Meta tags SEO complets (title, description, OG, schema)
- [ ] Images optimisées (WebP, lazy, alt)
- [ ] Mobile responsive testé
- [ ] Core Web Vitals vérifiés (LCP < 2.5s, CLS < 0.1)
