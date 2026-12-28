'use client';

import { useEffect } from 'react';
import { CalendarClock } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';

type CalApi = ((...args: unknown[]) => void) & {
  loaded?: boolean;
  ns?: Record<string, unknown>;
  q?: unknown[][];
};

declare global {
  interface Window {
    Cal?: CalApi;
  }
}

const rawCalLink = process.env.NEXT_PUBLIC_CAL_LINK?.trim() || 'amayucas/reunion-30-min';
const calLink = rawCalLink
  .replace(/^https?:\/\/(?:www\.)?cal\.com\//i, '')
  .replace(/^\/+|\/+$/g, '');

export function CalBookingButton() {
  const { t } = useLanguage();

  useEffect(() => {
    if (!calLink || window.Cal?.loaded) return;

    const cal: CalApi = (...args: unknown[]) => {
      cal.q = cal.q || [];
      cal.q.push(args);
    };
    cal.ns = {};
    cal.q = [];
    window.Cal = cal;

    const script = document.createElement('script');
    script.src = 'https://app.cal.com/embed/embed.js';
    script.async = true;
    script.onload = () => {
      window.Cal?.('init', { origin: 'https://cal.com' });
      window.Cal?.('ui', {
        hideEventTypeDetails: false,
        layout: 'month_view',
      });
    };
    document.head.appendChild(script);
  }, []);

  if (!calLink) return null;

  return (
    <div className="pt-4 border-t border-gray-200 dark:border-gray-800">
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
        {t('contact.bookMeetingDescription')}
      </p>
      <a
        href={`https://cal.com/${calLink}`}
        target="_blank"
        rel="noopener noreferrer"
        data-cal-link={calLink}
        data-cal-config='{"layout":"month_view"}'
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 font-medium text-white transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900"
      >
        <CalendarClock className="h-5 w-5" aria-hidden="true" />
        {t('contact.bookMeeting')}
      </a>
    </div>
  );
}
