import type { MetadataRoute } from 'next';
import { projects } from '@/data/projects';
import { absoluteUrl } from '@/lib/seo';
import { withLocale } from '@/lib/localePath';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const paths = [
    { path: '/', changeFrequency: 'monthly' as const, priority: 1 },
    { path: '/portfolio', changeFrequency: 'monthly' as const, priority: 0.8 },
    { path: '/ia', changeFrequency: 'monthly' as const, priority: 0.7 },
    ...projects.map((project) => ({
      path: `/portfolio/${project.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ];

  return paths.flatMap(({ path, changeFrequency, priority }) =>
    (['es', 'en'] as const).map((locale) => ({
      url: absoluteUrl(withLocale(path, locale)),
      lastModified,
      changeFrequency,
      priority,
      alternates: {
        languages: {
          es: absoluteUrl(path === '/' ? '/' : path),
          en: absoluteUrl(withLocale(path, 'en')),
          'x-default': absoluteUrl(path === '/' ? '/' : path),
        },
      },
    })),
  );
}
