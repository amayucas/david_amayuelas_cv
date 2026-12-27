'use client';

import { useLanguage } from '@/lib/LanguageContext';

export function PrintButton() {
  const { locale } = useLanguage();

  return (
    <button
      onClick={() => window.print()}
      className="print-button px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
    >
      {locale === 'es' ? 'Imprimir' : 'Print'}
    </button>
  );
}
