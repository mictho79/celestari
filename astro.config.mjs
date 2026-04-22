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
