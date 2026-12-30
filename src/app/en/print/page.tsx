import type { Metadata } from 'next';
import { profile } from '@/data/profile';
import { PrintContent } from '@/components/print/PrintContent';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  locale: 'en',
  path: '/print',
  title: 'David Amayuelas Díaz CV',
  description: `Print-friendly resume of ${profile.name}.`,
  absoluteTitle: true,
  index: false,
});

export default function EnglishPrintPage() {
  return <PrintContent />;
}
