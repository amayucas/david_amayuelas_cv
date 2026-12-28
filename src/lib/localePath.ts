import type { Locale } from '@/lib/translations';

export const CAL_BOOKING_URL = 'https://cal.com/amayucas/reunion-30-min';

export function localeFromPathname(pathname: string | null | undefined): Locale {
  if (!pathname) return 'es';
  return pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'es';
}

export function stripLocalePrefix(pathname: string): string {
  if (pathname === '/en') return '/';
  if (pathname.startsWith('/en/')) {
    const stripped = pathname.slice(3);
    return stripped.length > 0 ? stripped : '/';
  }
  return pathname || '/';
}

export function withLocale(path: string, locale: Locale): string {
  const hashIndex = path.indexOf('#');
  const hash = hashIndex >= 0 ? path.slice(hashIndex) : '';
  const rawPath = hashIndex >= 0 ? path.slice(0, hashIndex) : path;
  const normalized = rawPath.startsWith('/') ? rawPath : `/${rawPath}`;
  const unprefixed = stripLocalePrefix(normalized);

  let localized = unprefixed;
  if (locale === 'en') {
    localized = unprefixed === '/' ? '/en' : `/en${unprefixed}`;
  }

  return `${localized}${hash}`;
}

export function alternatePath(pathname: string, target: Locale): string {
  return withLocale(stripLocalePrefix(pathname), target);
}

export function isPrintPath(pathname: string | null | undefined): boolean {
  if (!pathname) return false;
  return stripLocalePrefix(pathname) === '/print';
}
