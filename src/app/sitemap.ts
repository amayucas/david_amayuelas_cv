import type { MetadataRoute } from 'next';
import { projects } from '@/data/projects';
import { siteUrl } from '@/lib/seo';
import { withLocale } from '@/lib/localePath';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const paths = [
    { path: '/', changeFrequency: 'monthly' as const, priority: 1 },
    { path: '/portfolio', changeFrequency: 'monthly' as const, priority: 0.8 },
    { path: '/ia', changeFrequency: 'monthly' as const, priority: 0.7 },
    { path: '/print', changeFrequency: 'monthly' as const, priority: 0.4 },
    ...projects.map((project) => ({
      path: `/portfolio/${project.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ];

  return paths.flatMap(({ path, changeFrequency, priority }) =>
    (['es', 'en'] as const).map((locale) => ({
      url: `${siteUrl}${withLocale(path, locale) === '/' ? '' : withLocale(path, locale)}`,
      lastModified,
      changeFrequency,
      priority,
      alternates: {
        languages: {
          es: `${siteUrl}${path === '/' ? '' : path}`,
          en: `${siteUrl}${withLocale(path, 'en')}`,
        },
      },
    })),
  );
}
