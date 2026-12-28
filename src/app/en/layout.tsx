import type { Metadata } from 'next';
import { descriptions, languageAlternates, ogImages, titles } from '@/lib/seo';
import { profile } from '@/data/profile';

export const metadata: Metadata = {
  title: {
    default: titles.en,
    template: `%s | ${profile.name}`,
  },
  description: descriptions.en,
  alternates: {
    canonical: '/en',
    languages: languageAlternates('/').languages,
  },
  openGraph: {
    title: titles.en,
    description: descriptions.en,
    type: 'profile',
    url: '/en',
    locale: 'en_US',
    siteName: profile.name,
    images: [ogImages.en],
  },
  twitter: {
    card: 'summary_large_image',
    title: titles.en,
    description: descriptions.en,
    images: [ogImages.en.url],
  },
};

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return children;
}
