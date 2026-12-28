import type { Metadata } from 'next';
import { HomePage } from '@/components/home/HomePage';
import { descriptions, pageMetadata, titles } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  locale: 'en',
  path: '/',
  title: titles.en,
  description: descriptions.en,
  absoluteTitle: true,
});

export default function EnglishHomePage() {
  return <HomePage />;
}
