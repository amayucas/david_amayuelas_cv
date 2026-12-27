import type { Metadata } from 'next';
import { profile } from '@/data/profile';
import { ogImage } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Inteligencia Artificial',
  description: `Conocimientos, certificaciones y proyectos propios de IA de ${profile.name}.`,
  alternates: { canonical: '/ia' },
  openGraph: {
    title: `Inteligencia Artificial | ${profile.name}`,
    description: `Conocimientos, certificaciones y proyectos propios de IA de ${profile.name}.`,
    url: '/ia',
    images: [ogImage],
  },
};

export default function IALayout({ children }: { children: React.ReactNode }) {
  return children;
}
