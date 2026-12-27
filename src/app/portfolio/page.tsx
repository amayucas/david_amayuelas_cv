import type { Metadata } from 'next';
import { profile } from '@/data/profile';
import { PortfolioContent } from '@/components/portfolio/PortfolioContent';
import { defaultDescription, ogImage } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Portfolio',
  description: `Proyectos y trabajos de ${profile.name}: Mi Carrefour, apps propias y otros desarrollos.`,
  alternates: { canonical: '/portfolio' },
  openGraph: {
    title: `Portfolio | ${profile.name}`,
    description: defaultDescription,
    url: '/portfolio',
    images: [ogImage],
  },
};

export default function PortfolioPage() {
  return <PortfolioContent />;
}
