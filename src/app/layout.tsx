import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { Inter } from 'next/font/google';
import { LanguageProvider } from '@/lib/LanguageContext';
import { SiteChrome } from '@/components/layout/SiteChrome';
import { IntroCurtain } from '@/components/layout/IntroCurtain';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import {
  defaultDescription,
  defaultTitle,
  languageAlternates,
  ogImage,
  siteUrl,
  twitterHandle,
} from '@/lib/seo';
import { profile } from '@/data/profile';
import { localeFromPathname } from '@/lib/localePath';
import './globals.css';

const inter = Inter({ subsets: ['latin'], display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: `%s | ${profile.name}`,
  },
  description: defaultDescription,
  keywords: [
    'David Amayuelas',
    'David Amayuelas Díaz',
    'Senior Mobile Developer',
    'iOS Developer',
    'Android Developer',
    'Tech Product Owner',
    'Forward Deployed Engineer',
    'SwiftUI',
    'Swift',
    'Mi Carrefour',
    'Madrid',
  ],
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  alternates: languageAlternates('/'),
  robots: { index: true, follow: true },
  openGraph: {
    title: defaultTitle,
    description: defaultDescription,
    type: 'profile',
    url: siteUrl,
    locale: 'es_ES',
    alternateLocale: ['en_US'],
    siteName: profile.name,
    images: [ogImage],
  },
  twitter: {
    card: 'summary_large_image',
    site: twitterHandle,
    creator: twitterHandle,
    title: defaultTitle,
    description: defaultDescription,
    images: [{ url: ogImage.url, alt: ogImage.alt }],
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = (await headers()).get('x-pathname') ?? '/';
  const lang = localeFromPathname(pathname);

  return (
    <html lang={lang} className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `(function(){try{var p=location.pathname;document.documentElement.lang=(p==="/en"||p.indexOf("/en/")===0)?"en":"es";var t=localStorage.getItem("theme");var dark=t?t==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.classList.toggle("dark",dark);document.documentElement.dataset.theme=dark?"dark":"light";var home=p==="/"||p==="/en";var reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;if(home&&!reduce&&!sessionStorage.getItem("cv-intro"))document.documentElement.classList.add("has-intro");}catch(e){}})();` }} />
      </head>
      <body className={`${inter.className} bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 antialiased`}>
        <IntroCurtain />
        <LanguageProvider>
          <SiteChrome>{children}</SiteChrome>
        </LanguageProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
