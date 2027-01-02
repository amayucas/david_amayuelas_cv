'use client';

import Image from 'next/image';
import { Mail, Phone, MapPin, CalendarClock } from 'lucide-react';
import { profile } from '@/data/profile';
import { DownloadCvButton } from '@/components/ui/DownloadCvButton';
import { SocialLinks } from '@/components/contact/SocialLinks';
import { useLanguage } from '@/lib/LanguageContext';
import { getLocalizedValue } from '@/lib/localized';
import { CAL_BOOKING_URL } from '@/lib/localePath';

export function ProfileHeader() {
  const { t, locale } = useLanguage();
  const title = getLocalizedValue(profile.title, locale) ?? profile.name;
  const location = getLocalizedValue(profile.location, locale) ?? '';

  return (
    <header className="flex flex-col md:flex-row items-center gap-8 mb-12">
      <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-blue-600 shadow-lg flex-shrink-0 bg-gray-200 dark:bg-gray-700 relative">
        {profile.photo ? (
          <Image
            src={profile.photo}
            alt={profile.name}
            width={160}
            height={160}
            priority
            sizes="160px"
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-4xl font-bold text-gray-400 dark:text-gray-500">
            {profile.name.split(' ').map((n) => n[0]).join('')}
          </div>
        )}
      </div>

      <div className="flex-1 text-center md:text-left">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-2">
          {profile.name}
        </h1>
        <p className="text-xl md:text-2xl text-blue-600 dark:text-blue-400 font-medium mb-4">
          {title}
        </p>

        <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm text-gray-600 dark:text-gray-400 mb-6">
          <a
            href={`mailto:${profile.email}`}
            className="flex items-center gap-1.5 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            <Mail className="w-4 h-4" />
            {profile.email}
          </a>
          {profile.phone && (
            <span className="flex items-center gap-1.5">
              <Phone className="w-4 h-4" />
              {profile.phone}
            </span>
          )}
          <span className="flex items-center gap-1.5">
            <MapPin className="w-4 h-4" />
            {location}
          </span>
        </div>

        <div className="flex flex-wrap gap-4 justify-center md:justify-start">
          <SocialLinks />
          <DownloadCvButton label={t('profile.viewResume')} />
          <a
            href={CAL_BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 border border-gray-300 text-gray-700 hover:bg-gray-50 focus:ring-blue-500 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800 px-4 py-2 text-sm"
          >
            <CalendarClock className="w-4 h-4 mr-2" />
            {t('contact.bookMeeting')}
          </a>
        </div>
      </div>
    </header>
  );
}
