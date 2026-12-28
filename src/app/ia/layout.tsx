import type { Metadata } from 'next';
import { profile } from '@/data/profile';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  locale: 'es',
  path: '/ia',
  title: 'Inteligencia Artificial',
  description: `Conocimientos, certificaciones y proyectos propios de IA de ${profile.name}.`,
});

export default function IALayout({ children }: { children: React.ReactNode }) {
  return children;
}
