import type { Metadata } from 'next';
import IAPage from '@/app/ia/page';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { pageCopy, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  locale: 'en',
  path: '/ia',
  title: pageCopy.ia.en.title,
  description: pageCopy.ia.en.description,
});

export default function EnglishIAPage() {
  return (
    <>
      <BreadcrumbJsonLd
        locale="en"
        items={[
          { name: 'Home', path: '/' },
          { name: 'Artificial Intelligence', path: '/ia' },
        ]}
      />
      <IAPage />
    </>
  );
}
