import type { Metadata } from 'next';
import { PortfolioContent } from '@/components/portfolio/PortfolioContent';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { pageCopy, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  locale: 'es',
  path: '/portfolio',
  title: pageCopy.portfolio.es.title,
  description: pageCopy.portfolio.es.description,
});

export default function PortfolioPage() {
  return (
    <>
      <BreadcrumbJsonLd
        locale="es"
        items={[
          { name: 'Inicio', path: '/' },
          { name: 'Portfolio', path: '/portfolio' },
        ]}
      />
      <PortfolioContent />
    </>
  );
}
