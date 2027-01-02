import type { Metadata } from 'next';
import { HomePage } from '@/components/home/HomePage';
import { ProfileJsonLd } from '@/components/seo/ProfileJsonLd';
import { descriptions, pageMetadata, titles } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  locale: 'es',
  path: '/',
  title: titles.es,
  description: descriptions.es,
  absoluteTitle: true,
  ogType: 'profile',
});

export default function Page() {
  return (
    <>
      <ProfileJsonLd locale="es" />
      <HomePage />
    </>
  );
}
