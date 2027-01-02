import type { Metadata } from 'next';
import { HomePage } from '@/components/home/HomePage';
import { ProfileJsonLd } from '@/components/seo/ProfileJsonLd';
import { descriptions, pageMetadata, titles } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  locale: 'en',
  path: '/',
  title: titles.en,
  description: descriptions.en,
  absoluteTitle: true,
  ogType: 'profile',
});

export default function EnglishHomePage() {
  return (
    <>
      <ProfileJsonLd locale="en" />
      <HomePage />
    </>
  );
}
