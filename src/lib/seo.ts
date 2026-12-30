import type { Metadata } from 'next';
import { profile } from '@/data/profile';
import type { Locale } from '@/lib/translations';
import { withLocale } from '@/lib/localePath';

export const siteUrl = 'https://david-amayuelas-cv.vercel.app';

export const titles = {
  es: 'David Amayuelas Díaz | Senior Mobile Developer (iOS/Android) · Producto e IA aplicada',
  en: 'David Amayuelas Díaz | Senior Mobile Developer (iOS/Android) · Product & Applied AI',
} as const;

export const descriptions = {
  es: 'Senior Mobile Developer (iOS/Android) · Producto e IA aplicada. Más de 7 años entregando producto, con resultados medibles en Mi Carrefour y proyectos propios de agentes de IA.',
  en: 'Senior Mobile Developer (iOS/Android) · Product & Applied AI. More than 7 years shipping product, with measurable results at Mi Carrefour and personal AI agent projects.',
} as const;

export const defaultTitle = titles.es;
export const defaultDescription = descriptions.es;

export const ogImages = {
  es: {
    url: '/images/og.png',
    width: 1200,
    height: 630,
    alt: 'David Amayuelas Díaz · Senior Mobile Developer (iOS/Android) · Producto e IA aplicada',
  },
  en: {
    url: '/images/og-en.png',
    width: 1200,
    height: 630,
    alt: 'David Amayuelas Díaz · Senior Mobile Developer (iOS/Android) · Product & Applied AI',
  },
} as const;

export const ogImage = ogImages.es;

export function languageAlternates(path: string) {
  const esPath = withLocale(path, 'es');
  const enPath = withLocale(path, 'en');
  return {
    canonical: esPath,
    languages: {
      es: esPath,
      en: enPath,
      'x-default': esPath,
    },
  };
}

export function localizedAlternates(path: string, locale: Locale) {
  const languages = languageAlternates(path).languages;
  return {
    canonical: withLocale(path, locale),
    languages,
  };
}

interface PageMetadataInput {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  image?: {
    url: string;
    width?: number;
    height?: number;
    alt?: string;
  };
  index?: boolean;
  absoluteTitle?: boolean;
}

export function pageMetadata({
  locale,
  path,
  title,
  description,
  image,
  index = true,
  absoluteTitle = false,
}: PageMetadataInput): Metadata {
  const localizedPath = withLocale(path, locale);
  const shareImage = image ?? ogImages[locale];
  const fullTitle = absoluteTitle ? title : `${title} | ${profile.name}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: localizedAlternates(path, locale),
    robots: index ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: {
      title: fullTitle,
      description,
      type: 'website',
      url: localizedPath,
      locale: locale === 'es' ? 'es_ES' : 'en_US',
      siteName: profile.name,
      images: [shareImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [shareImage.url],
    },
  };
}
