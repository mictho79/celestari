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
