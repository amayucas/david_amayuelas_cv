import { absoluteUrl } from '@/lib/seo';
import { withLocale } from '@/lib/localePath';
import type { Locale } from '@/lib/translations';
import { JsonLd } from './JsonLd';

interface Crumb {
  name: string;
  path: string;
}

export function BreadcrumbJsonLd({ locale, items }: { locale: Locale; items: Crumb[] }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(withLocale(item.path, locale)),
    })),
  };

  return <JsonLd data={data} />;
}
