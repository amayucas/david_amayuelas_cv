'use client';

import Link from 'next/link';
import { Bot, BrainCircuit, Clapperboard, Home, Sparkles, ArrowRight } from 'lucide-react';
import { Section } from '@/components/ui';
import { useLanguage } from '@/lib/LanguageContext';
import { aiKnowledge } from '@/data/ai';
import { AIIssuerLogos } from './AIIssuerLogo';

const icons = [Sparkles, Bot, Home, Clapperboard];

export function AISection() {
  const { locale, localePath } = useLanguage();
  const es = locale === 'es';

  return (
    <Section
      id="ia"
      title={es ? 'Inteligencia Artificial' : 'Artificial Intelligence'}
      subtitle={
        es
          ? 'Conocimientos y certificaciones de IA. Exploración y divulgación, no experiencia profesional de IA/ML en apps móviles.'
          : 'AI knowledge and certifications. Exploration and content creation, not professional AI/ML experience in mobile apps.'
      }
      className="scroll-mt-20"
    >
      <div className="mb-8 flex items-start gap-4 rounded-2xl border border-violet-200 bg-violet-50 p-5 dark:border-violet-900 dark:bg-violet-950/40">
        <BrainCircuit className="mt-1 h-8 w-8 shrink-0 text-violet-700 dark:text-violet-300" aria-hidden="true" />
        <p className="text-sm leading-6 text-gray-700 dark:text-gray-200">
          {es
            ? 'Me encanta probar los últimos LLMs, agentes e IAs y convertirlos en proyectos reales: automatización, RAG, domótica y divulgación en vídeo.'
            : 'I love testing the latest LLMs, agents and AI tools and turning them into real projects: automation, RAG, home automation and video content.'}
        </p>
      </div>

      <h3 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">{es ? 'Conocimientos' : 'Knowledge'}</h3>
      <ul className="mb-10 grid gap-5 sm:grid-cols-2" role="list">
        {aiKnowledge.map((item, index) => {
          const Icon = icons[index] ?? Sparkles;
          return (
            <li
              key={item.title.en}
              className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900"
            >
              <Icon className="mb-3 h-7 w-7 text-violet-700 dark:text-violet-300" aria-hidden="true" />
              <h4 className="font-bold text-gray-900 dark:text-white">{item.title[locale]}</h4>
              <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">{item.desc[locale]}</p>
            </li>
          );
        })}
      </ul>

      <h3 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">
        {es ? 'Certificaciones de IA por empresa' : 'AI certifications by company'}
      </h3>
      <AIIssuerLogos locale={locale} />

      <div className="mt-8 text-center">
        <Link
          href={localePath('/ia')}
          className="inline-flex items-center gap-2 font-medium text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
        >
          {es ? 'Ver todas las certificaciones y proyectos de IA' : 'View all AI certifications and projects'}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </Section>
  );
}
