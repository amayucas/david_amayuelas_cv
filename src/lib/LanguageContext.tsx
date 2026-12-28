'use client';

import { createContext, useContext, useCallback, useEffect, ReactNode } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Locale, t } from '@/lib/translations';
import { alternatePath, localeFromPathname, withLocale } from '@/lib/localePath';

interface LanguageContextType {
  locale: Locale;
  toggleLanguage: () => void;
  localePath: (path: string) => string;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const locale = localeFromPathname(pathname);

  useEffect(() => {
    document.documentElement.lang = locale;
    localStorage.setItem('locale', locale);
  }, [locale]);

  const toggleLanguage = useCallback(() => {
    const nextLocale: Locale = locale === 'es' ? 'en' : 'es';
    const hash = typeof window !== 'undefined' ? window.location.hash : '';
    localStorage.setItem('locale', nextLocale);
    router.push(`${alternatePath(pathname || '/', nextLocale)}${hash}`);
  }, [locale, pathname, router]);

  const localePath = useCallback((path: string) => withLocale(path, locale), [locale]);
  const translate = useCallback((key: string) => t(key, locale), [locale]);

  return (
    <LanguageContext.Provider value={{ locale, toggleLanguage, localePath, t: translate }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
