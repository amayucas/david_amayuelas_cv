import type { Metadata } from 'next';
import { getProjectBySlug } from '@/data/projects';
import { getLocalizedValue } from '@/lib/localized';
import { ogImages, pageMetadata } from '@/lib/seo';
import type { Locale } from '@/lib/translations';

export function projectPageMetadata(slug: string, locale: Locale): Metadata {
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: locale === 'es' ? 'Proyecto no encontrado' : 'Project Not Found',
      robots: { index: false, follow: true },
    };
  }

  const projectTitle = getLocalizedValue(project.title, locale) ?? 'Project';
  const projectDesc = getLocalizedValue(project.description, locale) ?? '';
  const imageUrl = project.ogImage;
  const fallback = ogImages[locale];

  return pageMetadata({
    locale,
    path: `/portfolio/${project.slug}`,
    title: projectTitle,
    description: projectDesc,
    image: imageUrl
      ? {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `${projectTitle} · David Amayuelas Díaz`,
        }
      : fallback,
  });
}
