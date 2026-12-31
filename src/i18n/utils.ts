import { getRelativeLocaleUrl } from 'astro:i18n';
import en from './en';
import es from './es';

export type Locale = 'en' | 'es';

const dictionaries = { en, es } as const;

export function useTranslations(locale: string | undefined) {
  return dictionaries[locale === 'es' ? 'es' : 'en'];
}

export function ogLocale(locale: string | undefined): 'en_US' | 'es_419' {
  return locale === 'es' ? 'es_419' : 'en_US';
}

/** Paths that currently have a real Spanish translation. Expand as later
 *  phases (e.g. privacy-policy) ship their own /es routes. */
const translatedPaths = new Set(['/', '/services', '/work', '/health', '/blog', '/scorecard']);

/** Case study detail pages share a slug across locales (see workSlug in
 *  content.config.ts), so any /work/<slug> is assumed translated. */
const translatedPrefixes = ['/work/'];

/** Blog posts that currently exist in both English and Spanish. A slug
 *  missing here (for example the English-only timelines post) must not
 *  send the language switcher to a 404. */
const bilingualBlogSlugs = new Set([
  'do-you-have-to-replace-your-software-to-automate',
  'what-a-finance-process-diagnostic-finds',
]);

function isTranslatedPath(bare: string): boolean {
  // Astro serves these with a trailing slash ('/health/'), but the set above
  // lists them bare. Without normalizing, the lookup misses and the language
  // toggle silently falls back to the locale homepage — which is what used to
  // happen on /es/health and /es/services. ('/work' and '/blog' escaped it
  // only by matching translatedPrefixes.)
  const normalized = bare.length > 1 ? bare.replace(/\/$/, '') : bare;
  if (translatedPaths.has(normalized)) return true;
  if (normalized.startsWith('/blog/')) {
    return bilingualBlogSlugs.has(normalized.slice('/blog/'.length));
  }
  return translatedPrefixes.some((prefix) => bare.startsWith(prefix) || normalized.startsWith(prefix));
}

function stripLocalePrefix(pathname: string): string {
  const stripped = pathname.replace(/^\/es(\/|$)/, '/');
  return stripped === '' ? '/' : stripped;
}

/** Absolute EN / ES / x-default URLs for the current path, for hreflang tags
 *  and the sitemap — both must agree on the same alternates. */
export function getAlternateUrls(pathname: string, site: URL) {
  const bare = stripLocalePrefix(pathname);
  const normalized = bare.length > 1 ? bare.replace(/\/$/, '') : bare;
  const esPath = isTranslatedPath(bare)
    ? getRelativeLocaleUrl('es', bare)
    : normalized.startsWith('/blog/')
      ? getRelativeLocaleUrl('es', '/blog')
      : getRelativeLocaleUrl('es', '/');
  return {
    en: new URL(bare, site),
    es: new URL(esPath, site),
    xDefault: new URL(bare, site),
  };
}

/** Where the navbar language toggle should point. Falls back to that
 *  locale's homepage when the current page has no translation yet.
 *  Untranslated blog posts fall back to the blog index in the target
 *  language, so the switcher never lands on a missing article URL. */
export function getSwitcherUrl(pathname: string, targetLocale: Locale): string {
  const bare = stripLocalePrefix(pathname);
  if (!isTranslatedPath(bare)) {
    const normalized = bare.length > 1 ? bare.replace(/\/$/, '') : bare;
    if (normalized.startsWith('/blog/')) {
      return targetLocale === 'es' ? getRelativeLocaleUrl('es', '/blog') : '/blog';
    }
    return targetLocale === 'es' ? getRelativeLocaleUrl('es', '/') : '/';
  }
  return targetLocale === 'es' ? getRelativeLocaleUrl('es', bare) : bare;
}

/** Locale-aware href that survives hash fragments and query strings.
 *
 *  `getRelativeLocaleUrl` treats its argument as a whole path and normalizes
 *  it, so '/#about' comes back as '/#about/' — a trailing slash *inside* the
 *  fragment, which is a dead anchor. Split the fragment/query off, localize
 *  only the path portion, then reattach it verbatim.
 *
 *  Bare fragments ('#contact') resolve against the locale home ('/es/#contact')
 *  so the link works from any page, not just the homepage. */
export function localizedHref(locale: Locale, href: string): string {
  const [, rawPath = '', suffix = ''] = href.match(/^([^?#]*)([?#].*)?$/) ?? [];
  const path = rawPath === '' ? '/' : rawPath;
  return getRelativeLocaleUrl(locale, path) + suffix;
}

export { getRelativeLocaleUrl };
