import { profile } from '@/data/profile';
import { getLocalizedValue } from '@/lib/localized';
import { siteUrl, titles } from '@/lib/seo';
import type { Locale } from '@/lib/translations';

const SAME_AS = [
  'https://www.linkedin.com/in/amayuelas',
  'https://github.com/amayucas',
] as const;

export function ProfileJsonLd({ locale }: { locale: Locale }) {
  const pageUrl = locale === 'en' ? `${siteUrl}/en` : siteUrl;
  const jobTitle = getLocalizedValue(profile.title, locale) ?? profile.name;
  const description = getLocalizedValue(profile.summary, locale) ?? '';

  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${pageUrl}#profile`,
        url: pageUrl,
        name: titles[locale],
        inLanguage: locale,
        mainEntity: { '@id': `${siteUrl}/#person` },
      },
      {
        '@type': 'Person',
        '@id': `${siteUrl}/#person`,
        name: profile.name,
        url: siteUrl,
        image: `${siteUrl}${profile.photo}`,
        jobTitle,
        description,
        email: profile.email,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Madrid',
          addressCountry: 'ES',
        },
        sameAs: [...SAME_AS],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
