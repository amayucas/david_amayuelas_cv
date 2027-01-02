import type { Metadata } from 'next';
import { descriptions, languageAlternates, ogImages, titles, twitterHandle } from '@/lib/seo';
import { profile } from '@/data/profile';

export const metadata: Metadata = {
  title: {
    default: titles.en,
    template: `%s | ${profile.name}`,
  },
  description: descriptions.en,
  keywords: [
    'David Amayuelas',
    'David Amayuelas Díaz',
    'Senior Mobile Developer',
    'iOS Developer',
    'Android Developer',
    'Tech Product Owner',
    'Forward Deployed Engineer',
    'Madrid',
  ],
  alternates: {
    canonical: languageAlternates('/').languages.en,
    languages: languageAlternates('/').languages,
  },
  openGraph: {
    title: titles.en,
    description: descriptions.en,
    type: 'profile',
    url: languageAlternates('/').languages.en,
    locale: 'en_US',
    alternateLocale: ['es_ES'],
    siteName: profile.name,
    images: [ogImages.en],
  },
  twitter: {
    card: 'summary_large_image',
    site: twitterHandle,
    creator: twitterHandle,
    title: titles.en,
    description: descriptions.en,
    images: [{ url: ogImages.en.url, alt: ogImages.en.alt }],
  },
};

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return children;
}
