import type { MetadataRoute } from 'next';
import { projects } from '@/data/projects';
import { siteUrl } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    { url: siteUrl, lastModified, changeFrequency: 'monthly', priority: 1 },
    { url: `${siteUrl}/portfolio`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteUrl}/ia`, lastModified, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/print`, lastModified, changeFrequency: 'monthly', priority: 0.4 },
    ...projects.map((project) => ({
      url: `${siteUrl}/portfolio/${project.slug}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ];
}
