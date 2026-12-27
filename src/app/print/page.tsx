import type { Metadata } from 'next';
import { profile } from '@/data/profile';
import { PrintContent } from '@/components/print/PrintContent';
import { ogImage } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Currículum para imprimir',
  description: `Versión para imprimir del currículum de ${profile.name}.`,
  alternates: { canonical: '/print' },
  robots: { index: false, follow: true },
  openGraph: {
    title: `Currículum para imprimir | ${profile.name}`,
    description: `Versión para imprimir del currículum de ${profile.name}.`,
    url: '/print',
    images: [ogImage],
  },
};

export default function PrintPage() {
  return <PrintContent />;
}
