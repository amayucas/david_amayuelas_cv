import type { Metadata } from 'next';
import { profile } from '@/data/profile';
import { PortfolioContent } from '@/components/portfolio/PortfolioContent';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  locale: 'es',
  path: '/portfolio',
  title: 'Portfolio',
  description: `Proyectos y trabajos de ${profile.name}: Mi Carrefour, apps propias y otros desarrollos.`,
});

export default function PortfolioPage() {
  return <PortfolioContent />;
}
