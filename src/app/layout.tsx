import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Header, Footer, SideNav } from '@/components/layout';
import { profile } from '@/data/profile';
import { LanguageProvider } from '@/lib/LanguageContext';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

const defaultTitle = typeof profile.title === 'string' ? profile.title : profile.title.es;
const defaultSummary = typeof profile.summary === 'string' ? profile.summary : profile.summary.es;

export const metadata: Metadata = {
  metadataBase: new URL('https://david-amayuelas-cv.vercel.app'),
  title: `${profile.name} | ${defaultTitle}`,
  description: defaultSummary,
  keywords: ['David Amayuelas', 'Senior iOS Developer', 'SwiftUI', 'Swift', 'Combine', 'Swift Concurrency', 'Mobile Developer', 'Mi Carrefour', 'Madrid'],
  authors: [{ name: profile.name }],
  creator: profile.name,
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
  openGraph: {
    title: `${profile.name} | ${defaultTitle}`,
    description: defaultSummary,
    type: 'profile',
    url: '/',
    locale: 'es_ES',
    siteName: profile.name,
    images: [{ url: '/images/profile.jpg', alt: profile.name }],
  },
  twitter: {
    card: 'summary',
    title: `${profile.name} | ${defaultTitle}`,
    description: defaultSummary,
    images: ['/images/profile.jpg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `(function(){try{var t=localStorage.getItem("theme");var dark=t?t==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.classList.toggle("dark",dark);document.documentElement.dataset.theme=dark?"dark":"light";}catch(e){}})();` }} />
      </head>
      <body className={`${inter.className} bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 antialiased`}>
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-gray-900 focus:shadow-lg">Saltar al contenido</a>
        <LanguageProvider>
          <Header />
          <SideNav />
          <main id="main-content" className="pt-16">{children}</main>
          <Footer />
        </LanguageProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
