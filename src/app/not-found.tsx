import type { Metadata } from 'next';
import Link from 'next/link';
import { headers } from 'next/headers';
import { Container } from '@/components/ui';
import { localeFromPathname } from '@/lib/localePath';

export async function generateMetadata(): Promise<Metadata> {
  const pathname = (await headers()).get('x-pathname') ?? '/';
  const locale = localeFromPathname(pathname);
  return {
    title: locale === 'es' ? 'Página no encontrada' : 'Page not found',
    description:
      locale === 'es'
        ? 'Esta URL no existe en el CV de David Amayuelas Díaz.'
        : 'This URL is not part of David Amayuelas Díaz’s CV site.',
    robots: { index: false, follow: true },
    alternates: { canonical: pathname },
    openGraph: {
      title: locale === 'es' ? 'Página no encontrada' : 'Page not found',
      locale: locale === 'es' ? 'es_ES' : 'en_US',
    },
  };
}

export default async function NotFound() {
  const pathname = (await headers()).get('x-pathname') ?? '/';
  const locale = localeFromPathname(pathname);
  const es = locale === 'es';
  const homeHref = es ? '/' : '/en';
  const portfolioHref = es ? '/portfolio' : '/en/portfolio';

  return (
    <Container size="lg" className="py-24">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white md:text-4xl">
        {es ? 'Página no encontrada' : 'Page not found'}
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-gray-600 dark:text-gray-300">
        {es
          ? 'Esta URL no existe en el CV de David Amayuelas Díaz. Vuelve al inicio o consulta el portfolio.'
          : 'This URL is not part of David Amayuelas Díaz’s CV site. Go back home or browse the portfolio.'}
      </p>
      <div className="mt-8 flex flex-wrap gap-4">
        <Link
          href={homeHref}
          className="inline-flex items-center rounded-lg bg-blue-600 px-4 py-2.5 font-medium text-white hover:bg-blue-700"
        >
          {es ? 'Ir al inicio' : 'Go to homepage'}
        </Link>
        <Link
          href={portfolioHref}
          className="inline-flex items-center rounded-lg border border-gray-300 px-4 py-2.5 font-medium text-gray-800 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-100 dark:hover:bg-gray-800"
        >
          {es ? 'Ver portfolio' : 'View portfolio'}
        </Link>
      </div>
    </Container>
  );
}
