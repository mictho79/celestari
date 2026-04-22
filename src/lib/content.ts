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
