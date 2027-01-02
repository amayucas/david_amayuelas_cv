'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Menu, X, Globe } from 'lucide-react';
import { DownloadCvButton } from '@/components/ui/DownloadCvButton';
import { profile } from '@/data/profile';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/lib/LanguageContext';
import { ThemeToggle } from './ThemeToggle';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t, locale, toggleLanguage, localePath } = useLanguage();

  // Order matches the home page scroll order:
  // experience -> projects -> social -> ia -> skills -> education -> portfolio -> contact
  const navItems = [
    { href: localePath('/#experience'), label: t('nav.experience') },
    { href: localePath('/#apps'), label: t('nav.apps') },
    { href: localePath('/#social'), label: t('nav.social') },
    { href: localePath('/#ia'), label: t('nav.ai') },
    { href: localePath('/#skills'), label: t('nav.skills') },
    { href: localePath('/#education'), label: t('nav.education') },
    { href: localePath('/portfolio'), label: t('nav.portfolio') },
    { href: localePath('/#contact'), label: t('nav.contact') },
  ];

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 border-b border-gray-200 dark:border-gray-800',
        isMenuOpen
          ? 'bg-white dark:bg-gray-900'
          : 'bg-white/80 dark:bg-gray-900/80 backdrop-blur-md',
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href={localePath('/')} className="shrink-0 whitespace-nowrap font-bold text-lg text-gray-900 dark:text-white">
            {profile.name}
          </Link>

          <nav className="hidden xl:flex items-center gap-3 2xl:gap-5">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="whitespace-nowrap text-sm font-medium text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <DownloadCvButton label={t('nav.resume')} size="sm" />
            <ThemeToggle />
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white border border-gray-300 dark:border-gray-700 rounded-lg transition-colors hover:bg-gray-100 dark:hover:bg-gray-800"
              aria-label={locale === 'es' ? 'Cambiar idioma' : 'Switch language'}
            >
              <Globe className="w-4 h-4" />
              {locale === 'es' ? 'EN' : 'ES'}
            </button>
          </nav>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="xl:hidden p-2 text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
            aria-label={isMenuOpen ? (locale === 'es' ? 'Cerrar menú' : 'Close menu') : locale === 'es' ? 'Abrir menú' : 'Open menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation"
        className={cn(
          'xl:hidden fixed inset-x-0 top-16 bottom-0 z-50 overflow-y-auto bg-white dark:bg-gray-900 transition-opacity duration-200',
          isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none',
        )}
        hidden={!isMenuOpen}
      >
        <nav className="flex flex-col gap-2 px-4 py-4">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsMenuOpen(false)}
              className="px-4 py-3 text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 dark:text-gray-200 dark:hover:text-white dark:hover:bg-gray-800 rounded-lg transition-colors"
            >
              {item.label}
            </Link>
          ))}
          <div className="px-4 pt-2 flex flex-col gap-2">
            <DownloadCvButton label={t('nav.downloadResume')} size="sm" className="w-full" />
            <ThemeToggle className="w-full py-2" />
            <button
              onClick={toggleLanguage}
              className="flex items-center justify-center gap-1 px-3 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white border border-gray-300 dark:border-gray-700 rounded-lg transition-colors hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <Globe className="w-4 h-4" />
              {locale === 'es' ? 'English' : 'Español'}
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
