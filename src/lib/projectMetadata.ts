import type { Metadata } from 'next';
import { getProjectBySlug } from '@/data/projects';
import { getLocalizedValue } from '@/lib/localized';
import { pageMetadata } from '@/lib/seo';
import type { Locale } from '@/lib/translations';

export function projectPageMetadata(slug: string, locale: Locale): Metadata {
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: locale === 'es' ? 'Proyecto no encontrado' : 'Project Not Found',
    };
  }

  const projectTitle = getLocalizedValue(project.title, locale) ?? 'Project';
  const projectDesc = getLocalizedValue(project.description, locale) ?? '';
  const imageUrl = project.ogImage ?? project.thumbnail;

  return pageMetadata({
    locale,
    path: `/portfolio/${project.slug}`,
    title: projectTitle,
    description: projectDesc,
    image: {
      url: imageUrl,
      width: 1200,
      height: 630,
      alt: projectTitle,
    },
  });
}
