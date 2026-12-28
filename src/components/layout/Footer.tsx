'use client';

import Link from 'next/link';
import { Github, Linkedin, Mail, Heart } from 'lucide-react';
import { profile } from '@/data/profile';
import { useLanguage } from '@/lib/LanguageContext';
import { getLocalizedValue } from '@/lib/localized';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { t, locale, localePath } = useLanguage();

  const socialLinks = [
    { href: profile.github, icon: Github, label: 'GitHub' },
    { href: profile.linkedin, icon: Linkedin, label: 'LinkedIn' },
    { href: `mailto:${profile.email}`, icon: Mail, label: 'Email' },
  ];

  const footerLinks = [
    { href: localePath('/'), label: t('footer.home') },
    { href: localePath('/portfolio'), label: t('nav.portfolio') },
    { href: localePath('/#contact'), label: t('nav.contact') },
    { href: localePath('/print'), label: t('footer.printVersion') },
  ];

  return (
    <footer className="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-4">
              {profile.name}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
              {getLocalizedValue(profile.title, locale) ?? ''}
            </p>
            <p className="text-gray-500 dark:text-gray-500 text-sm">
              {getLocalizedValue(profile.location, locale) ?? ''}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
              {t('footer.quickLinks')}
            </h3>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
              {t('footer.connect')}
            </h3>
            <div className="flex gap-4">
              {socialLinks.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                  aria-label={label}
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 dark:text-gray-500 text-sm">
              &copy; {currentYear} {profile.name}. {t('footer.allRightsReserved')}
            </p>
            <p className="text-gray-500 dark:text-gray-500 text-sm flex items-center gap-1">
              {t('footer.builtWith')} <Heart className="w-4 h-4 text-red-500" /> {t('footer.usingNext')}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
