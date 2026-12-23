'use client';

import { Mail, Phone, MapPin, Calendar, Heart, Coffee } from 'lucide-react';
import { profile } from '@/data/profile';
import { Section, Card, CardContent } from '@/components/ui';
import { ContactForm } from './ContactForm';
import { CalBookingButton } from './CalBookingButton';
import { SocialLinks } from './SocialLinks';
import { useLanguage } from '@/lib/LanguageContext';
import { getLocalizedValue } from '@/lib/localized';

export function ContactSection() {
  const { t, locale } = useLanguage();

  return (
    <Section id="contact" title={t('contact.title')} subtitle={t('contact.subtitle')}>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Contact Info */}
        <div className="lg:col-span-1">
          <Card>
            <CardContent className="p-6 space-y-6">
              <h3 className="font-semibold text-lg text-gray-900 dark:text-white">
                {t('contact.contactInfo')}
              </h3>

              <div className="space-y-4">
                {/* Email */}
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{t('contact.email')}</p>
                    <a href={`mailto:${profile.email}`} className="font-medium text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                      {profile.email}
                    </a>
                  </div>
                </div>

                {/* Phone */}
                {profile.phone && (
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{t('contact.phone')}</p>
                      <a href={`tel:${profile.phone}`} className="font-medium text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                        {profile.phone}
                      </a>
                    </div>
                  </div>
                )}

                {/* Location */}
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{t('contact.location')}</p>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {getLocalizedValue(profile.location, locale) ?? ''}
                    </p>
                  </div>
                </div>

                {/* Availability */}
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{t('contact.availability')}</p>
                    <p className="font-medium text-gray-900 dark:text-white">{t('contact.availabilityValue')}</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200 dark:border-gray-800">
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                  {t('contact.connectWith')}
                </p>
                <SocialLinks size="md" />
              </div>

              <CalBookingButton />

              <div className="pt-4 border-t border-gray-200 dark:border-gray-800">
                <h4 className="flex items-center gap-2 font-semibold text-gray-900 dark:text-white">
                  <Heart className="h-5 w-5 text-rose-500" aria-hidden="true" />
                  {t('support.title')}
                </h4>
                <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">
                  {t('support.description')}
                </p>
                <div className="mt-4 grid gap-3">
                  <a
                    href="https://www.paypal.com/paypalme/Amayu"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#003087] px-4 py-3 font-semibold text-white transition hover:bg-[#00205c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  >
                    <Heart className="h-5 w-5" aria-hidden="true" />
                    {t('support.paypal')}
                  </a>
                  <a
                    href="https://buymeacoffee.com/amayucas"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#ffdd00] px-4 py-3 font-semibold text-gray-900 transition hover:bg-[#f5d000] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500"
                  >
                    <Coffee className="h-5 w-5" aria-hidden="true" />
                    {t('support.coffee')}
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2">
          <ContactForm />
        </div>
      </div>
    </Section>
  );
}
