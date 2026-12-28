import type { Metadata } from 'next';
import { profile } from '@/data/profile';
import { PortfolioContent } from '@/components/portfolio/PortfolioContent';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  locale: 'en',
  path: '/portfolio',
  title: 'Portfolio',
  description: `Projects and work by ${profile.name}: Mi Carrefour, personal apps and other development.`,
});

export default function EnglishPortfolioPage() {
  return <PortfolioContent />;
}
