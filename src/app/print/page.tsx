import type { Metadata } from 'next';
import { profile } from '@/data/profile';
import { PrintContent } from '@/components/print/PrintContent';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  locale: 'es',
  path: '/print',
  title: 'David Amayuelas Díaz CV',
  description: `Versión para imprimir del currículum de ${profile.name}.`,
  absoluteTitle: true,
  index: false,
});

export default function PrintPage() {
  return <PrintContent />;
}
