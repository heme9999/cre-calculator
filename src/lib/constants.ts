export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://crecalculators.com';
export const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || 'G-6BHDYW3FH6';

export const LOCALES = ['en', 'zh', 'es', 'pt'] as const;
export type Locale = (typeof LOCALES)[number];

/**
 * Toggleable list of locales temporarily excluded from search indexing.
 * Locales listed here emit `<meta name="robots" content="noindex, follow">`
 * and are omitted from `sitemap.xml` and `hreflang` alternates while
 * full-text editorial localization review is in progress.
 */
export const DISABLED_INDEX_LOCALES: readonly Locale[] = ['es', 'pt'];

export function isIndexDisabledLocale(locale: Locale): boolean {
  return DISABLED_INDEX_LOCALES.includes(locale);
}

export const INDEXABLE_LOCALES: readonly Locale[] = LOCALES.filter(
  (locale) => !isIndexDisabledLocale(locale)
);

export const DEFAULT_LOCALE: Locale = 'en';

export function resolveLocale(raw: string | undefined): Locale {
  if (raw === 'zh' || raw === 'es' || raw === 'pt') return raw;
  return 'en';
}

export function getFullUrl(path: string): string {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${cleanPath}`;
}
