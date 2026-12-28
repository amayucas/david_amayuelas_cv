import type { Metadata } from 'next';
import { profile } from '@/data/profile';
import IAPage from '@/app/ia/page';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  locale: 'en',
  path: '/ia',
  title: 'Artificial Intelligence',
  description: `AI knowledge, certifications and personal projects by ${profile.name}.`,
});

export default function EnglishIAPage() {
  return <IAPage />;
}
