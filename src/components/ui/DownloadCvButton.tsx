'use client';

import { Download } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';
import { cn } from '@/lib/utils';

const files = {
  es: '/cv/David_Amayuelas_Diaz_CV_ES.pdf',
  en: '/cv/David_Amayuelas_Diaz_CV_EN.pdf',
} as const;

interface DownloadCvButtonProps {
  label: string;
  className?: string;
  size?: 'sm' | 'md';
}

export function DownloadCvButton({ label, className, size = 'md' }: DownloadCvButtonProps) {
  const { locale } = useLanguage();
  const sizes = size === 'sm' ? 'px-3 py-1.5 text-sm' : 'px-4 py-2 text-sm';

  return (
    <a
      href={files[locale]}
      download
      className={cn(
        'inline-flex items-center justify-center font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500',
        sizes,
        className,
      )}
    >
      <Download className="w-4 h-4 mr-2" />
      {label}
    </a>
  );
}
