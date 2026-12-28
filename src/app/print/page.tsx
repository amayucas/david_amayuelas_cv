import type { Metadata } from 'next';
import { profile } from '@/data/profile';
import { PrintContent } from '@/components/print/PrintContent';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  locale: 'es',
  path: '/print',
  title: 'Currículum para imprimir',
  description: `Versión para imprimir del currículum de ${profile.name}.`,
  index: false,
});

export default function PrintPage() {
  return <PrintContent />;
}
