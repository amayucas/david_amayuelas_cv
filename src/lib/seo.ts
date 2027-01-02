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
  es: 'David Amayuelas Díaz, Senior Mobile Developer iOS/Android en Madrid. Producto, IA aplicada y apps con millones de usuarios. Abierto a roles en Madrid o remoto desde España.',
  en: 'David Amayuelas Díaz, Senior Mobile Developer (iOS/Android) in Madrid. Product, applied AI and apps used by millions. Open to roles in Madrid or remote from Spain.',
} as const;

export const pageCopy = {
  portfolio: {
    es: {
      title: 'Portfolio de apps móviles e IA',
      description:
        'Proyectos de David Amayuelas Díaz: Mi Carrefour, apps iOS y Android, y proyectos propios de agentes de IA y MCP.',
    },
    en: {
      title: 'Mobile and AI portfolio',
      description:
        'Projects by David Amayuelas Díaz: Mi Carrefour, iOS and Android apps, and personal AI agent and MCP projects.',
    },
  },
  ia: {
    es: {
      title: 'IA aplicada, certificaciones y proyectos',
      description:
        'Certificaciones de IA, conocimientos y proyectos propios de David Amayuelas Díaz: agentes, RAG, MCP y divulgación.',
    },
    en: {
      title: 'Applied AI, certifications and projects',
      description:
        'AI certifications, knowledge and personal projects by David Amayuelas Díaz: agents, RAG, MCP and outreach.',
    },
  },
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

export const twitterHandle = '@amayucas';

export function absoluteUrl(path: string): string {
  if (!path || path === '/') return siteUrl;
  return `${siteUrl}${path.startsWith('/') ? path : `/${path}`}`;
}

export function languageAlternates(path: string) {
  const esPath = withLocale(path, 'es');
  const enPath = withLocale(path, 'en');
  return {
    canonical: absoluteUrl(esPath),
    languages: {
      es: absoluteUrl(esPath),
      en: absoluteUrl(enPath),
      'x-default': absoluteUrl(esPath),
    },
  };
}

export function localizedAlternates(path: string, locale: Locale) {
  const languages = languageAlternates(path).languages;
  return {
    canonical: absoluteUrl(withLocale(path, locale)),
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
  ogType?: 'website' | 'profile' | 'article';
}

export function pageMetadata({
  locale,
  path,
  title,
  description,
  image,
  index = true,
  absoluteTitle = false,
  ogType = 'website',
}: PageMetadataInput): Metadata {
  const localizedPath = withLocale(path, locale);
  const shareImage = image ?? ogImages[locale];
  const fullTitle = absoluteTitle ? title : `${title} | ${profile.name}`;
  const pageUrl = absoluteUrl(localizedPath);

  return {
    metadataBase: new URL(siteUrl),
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: localizedAlternates(path, locale),
    robots: index ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: {
      title: fullTitle,
      description,
      type: ogType,
      url: pageUrl,
      locale: locale === 'es' ? 'es_ES' : 'en_US',
      alternateLocale: locale === 'es' ? ['en_US'] : ['es_ES'],
      siteName: profile.name,
      images: [shareImage],
    },
    twitter: {
      card: 'summary_large_image',
      site: twitterHandle,
      creator: twitterHandle,
      title: fullTitle,
      description,
      images: [
        {
          url: shareImage.url,
          alt: shareImage.alt ?? fullTitle,
        },
      ],
    },
  };
}
