import type { Metadata } from 'next';
import { PortfolioContent } from '@/components/portfolio/PortfolioContent';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { pageCopy, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  locale: 'en',
  path: '/portfolio',
  title: pageCopy.portfolio.en.title,
  description: pageCopy.portfolio.en.description,
});

export default function EnglishPortfolioPage() {
  return (
    <>
      <BreadcrumbJsonLd
        locale="en"
        items={[
          { name: 'Home', path: '/' },
          { name: 'Portfolio', path: '/portfolio' },
        ]}
      />
      <PortfolioContent />
    </>
  );
}
