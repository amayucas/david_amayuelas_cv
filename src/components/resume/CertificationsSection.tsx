'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  Bot,
  Calendar,
  ChevronDown,
  Cloud,
  Code2,
  ExternalLink,
  Languages,
  Plane,
  ShieldCheck,
  Smartphone,
  Waves,
} from 'lucide-react';
import { certifications, type Certification } from '@/data/education';
import { Section } from '@/components/ui';
import { useLanguage } from '@/lib/LanguageContext';
import { formatDateLocale } from '@/lib/date';
import { getLocalizedValue } from '@/lib/localized';
import { AIIssuerMark, issuerIdFor } from '@/components/portfolio/AIIssuerLogo';

const accents = [
  'from-violet-600 to-fuchsia-500',
  'from-blue-600 to-cyan-500',
  'from-emerald-600 to-teal-500',
  'from-amber-500 to-orange-500',
  'from-rose-600 to-pink-500',
  'from-indigo-600 to-blue-500',
];

function iconFor(cert: Certification, className: string) {
  const text = `${getLocalizedValue(cert.name, 'es') ?? ''} ${getLocalizedValue(cert.issuer, 'es') ?? ''}`.toLowerCase();
  if (text.includes('ia') || text.includes('ai ')) return <Bot className={className} aria-hidden="true" />;
  if (text.includes('cloud')) return <Cloud className={className} aria-hidden="true" />;
  if (text.includes('security')) return <ShieldCheck className={className} aria-hidden="true" />;
  if (text.includes('mobile') || text.includes('kotlin')) return <Smartphone className={className} aria-hidden="true" />;
  if (text.includes('diver')) return <Waves className={className} aria-hidden="true" />;
  if (text.includes('rpas')) return <Plane className={className} aria-hidden="true" />;
  if (text.includes('lengua') || text.includes('english')) return <Languages className={className} aria-hidden="true" />;
  if (text.includes('django') || text.includes('javascript')) return <Code2 className={className} aria-hidden="true" />;
  return <Award className={className} aria-hidden="true" />;
}

function CertificationCard({
  cert,
  index,
  featured = false,
}: {
  cert: Certification;
  index: number;
  featured?: boolean;
}) {
  const { t, locale } = useLanguage();
  const name = getLocalizedValue(cert.name, locale) ?? '';
  const issuer = getLocalizedValue(cert.issuer, locale) ?? '';
  const accent = accents[index % accents.length];

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: Math.min(index, 5) * 0.06 }}
      viewport={{ once: true }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl motion-reduce:transform-none dark:border-gray-800 dark:bg-gray-900"
    >
      <div className={`relative overflow-hidden bg-gradient-to-br ${accent} ${featured ? 'p-6' : 'p-4'} text-white`}>
        <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-white/15" aria-hidden="true" />
        <div className="relative flex items-start justify-between gap-3">
          <span className={`flex ${featured ? 'h-16 w-16' : 'h-12 w-12'} items-center justify-center rounded-2xl bg-white shadow-md`}>
            {issuerIdFor(issuer) ? (<AIIssuerMark onLight id={issuerIdFor(issuer) as string} className={featured ? 'h-9 w-9' : 'h-7 w-7'} />) : (iconFor(cert, `${featured ? 'h-8 w-8' : 'h-6 w-6'} text-gray-900`))}
          </span>
          {featured && (
            <span className="rounded-full bg-white/20 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide backdrop-blur">
              {t('certifications.featured')}
            </span>
          )}
        </div>
        <p className="relative mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-white/85">{issuer}</p>
      </div>

      <div className={`flex flex-1 flex-col ${featured ? 'p-6' : 'p-5'}`}>
        <h3 className={`${featured ? 'text-lg' : 'text-base'} font-bold leading-snug text-gray-900 dark:text-white`}>
          {name}
        </h3>
        <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-gray-500 dark:text-gray-400">
          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
          <span>
            {t('certifications.issued')} {formatDateLocale(cert.date, locale)}
          </span>
          {cert.expirationDate && (
            <span>
              · {t('certifications.expires')} {formatDateLocale(cert.expirationDate, locale)}
            </span>
          )}
        </p>
        {cert.credentialId && (
          <p className="mt-2 break-all font-mono text-[11px] text-gray-400 dark:text-gray-500">
            ID: {cert.credentialId}
          </p>
        )}
        {cert.credentialUrl && (
          <a
            href={cert.credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-blue-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:text-blue-300"
          >
            {t('certifications.viewCredential')}
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        )}
      </div>
    </motion.article>
  );
}

export function CertificationsSection() {
  const { t } = useLanguage();
  const [showAll, setShowAll] = useState(false);

  const sorted = useMemo(
    () => [...certifications].sort((a, b) => b.date.localeCompare(a.date)),
    [],
  );
  const featured = sorted.filter((cert) => cert.featured).slice(0, 6);
  const rest = sorted.filter((cert) => !featured.some((item) => item.id === cert.id));

  return (
    <Section
      id="certifications"
      title={t('certifications.title')}
      subtitle={t('certifications.subtitle')}
      className="scroll-mt-20"
    >
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((cert, index) => (
          <CertificationCard key={cert.id} cert={cert} index={index} featured />
        ))}
      </div>

      {rest.length > 0 && (
        <>
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setShowAll((value) => !value)}
              aria-expanded={showAll}
              aria-controls="all-certifications"
              className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-5 py-2.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-blue-800 dark:bg-blue-950/50 dark:text-blue-300 dark:hover:bg-blue-900/50"
            >
              {showAll ? t('certifications.showLess') : `${t('certifications.viewAll')} (${sorted.length})`}
              <ChevronDown
                className={`h-4 w-4 transition-transform motion-reduce:transition-none ${showAll ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>
          </div>

          {showAll && (
            <div id="all-certifications" className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((cert, index) => (
                <CertificationCard key={cert.id} cert={cert} index={index + featured.length} />
              ))}
            </div>
          )}
        </>
      )}
    </Section>
  );
}
