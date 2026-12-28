import type { Metadata } from 'next';
import { HomePage } from '@/components/home/HomePage';
import { descriptions, pageMetadata, titles } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  locale: 'es',
  path: '/',
  title: titles.es,
  description: descriptions.es,
  absoluteTitle: true,
});

export default function Page() {
  return <HomePage />;
}
