import { profile } from '@/data/profile';
import type { Project } from '@/data/projects';
import { getLocalizedValue } from '@/lib/localized';
import { absoluteUrl, siteUrl } from '@/lib/seo';
import { withLocale } from '@/lib/localePath';
import type { Locale } from '@/lib/translations';
import { JsonLd } from './JsonLd';

export function ProjectJsonLd({ project, locale }: { project: Project; locale: Locale }) {
  const title = getLocalizedValue(project.title, locale) ?? project.slug;
  const description =
    getLocalizedValue(project.longDescription, locale) ??
    getLocalizedValue(project.description, locale) ??
    '';
  const pageUrl = absoluteUrl(withLocale(`/portfolio/${project.slug}`, locale));
  const image = project.ogImage || project.thumbnail || profile.photo;
  const isSoftware = Boolean(project.githubUrl);

  const data = {
    '@context': 'https://schema.org',
    '@type': isSoftware ? 'SoftwareSourceCode' : 'CreativeWork',
    '@id': `${pageUrl}#project`,
    name: title,
    description,
    url: pageUrl,
    image: absoluteUrl(image),
    inLanguage: locale,
    author: { '@id': `${siteUrl}/#person` },
    creator: { '@id': `${siteUrl}/#person` },
    ...(isSoftware
      ? {
          codeRepository: project.githubUrl,
          programmingLanguage: project.technologies,
        }
      : {}),
    ...(project.liveUrl ? { sameAs: project.liveUrl } : {}),
  };

  return <JsonLd data={data} />;
}
