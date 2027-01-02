import type { Metadata } from 'next';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { pageCopy, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  locale: 'es',
  path: '/ia',
  title: pageCopy.ia.es.title,
  description: pageCopy.ia.es.description,
});

export default function IALayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BreadcrumbJsonLd
        locale="es"
        items={[
          { name: 'Inicio', path: '/' },
          { name: 'Inteligencia Artificial', path: '/ia' },
        ]}
      />
      {children}
    </>
  );
}
