import { profile } from '@/data/profile';
import { getLocalizedValue } from '@/lib/localized';
import { absoluteUrl, siteUrl, titles } from '@/lib/seo';
import type { Locale } from '@/lib/translations';
import { JsonLd } from './JsonLd';

const SAME_AS = [
  'https://www.linkedin.com/in/amayuelas',
  'https://github.com/amayucas',
  'https://x.com/amayucas',
] as const;

export function ProfileJsonLd({ locale }: { locale: Locale }) {
  const pageUrl = locale === 'en' ? `${siteUrl}/en` : siteUrl;
  const jobTitle = getLocalizedValue(profile.title, locale) ?? profile.name;
  const description = getLocalizedValue(profile.summary, locale) ?? '';
  const location = getLocalizedValue(profile.location, locale) ?? 'Madrid, España';

  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: profile.name,
        inLanguage: ['es', 'en'],
        publisher: { '@id': `${siteUrl}/#person` },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${pageUrl}#profile`,
        url: pageUrl,
        name: titles[locale],
        inLanguage: locale,
        isPartOf: { '@id': `${siteUrl}/#website` },
        mainEntity: { '@id': `${siteUrl}/#person` },
        about: { '@id': `${siteUrl}/#person` },
      },
      {
        '@type': 'Person',
        '@id': `${siteUrl}/#person`,
        name: profile.name,
        alternateName: 'David Amayuelas',
        url: siteUrl,
        image: absoluteUrl(profile.photo),
        jobTitle,
        description,
        email: profile.email,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Madrid',
          addressCountry: 'ES',
        },
        homeLocation: {
          '@type': 'Place',
          name: location,
        },
        worksFor: {
          '@type': 'Organization',
          name: 'Carrefour España',
        },
        knowsLanguage: ['es', 'en'],
        sameAs: [...SAME_AS],
      },
    ],
  };

  return <JsonLd data={data} />;
}
