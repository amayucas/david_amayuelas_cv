'use client';

import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, BrainCircuit } from 'lucide-react';
import { Container, Section } from '@/components/ui';
import { useLanguage } from '@/lib/LanguageContext';
import { aiBadgeGroups, aiKnowledge, aiProjects } from '@/data/ai';
import { AIIssuerLogos, AIIssuerMark } from '@/components/portfolio/AIIssuerLogo';

export default function IAPage() {
  const { locale, localePath } = useLanguage();
  const es = locale === 'es';

  return (
    <Container size="lg" className="py-12">
      <Link
        href={localePath('/#ia')}
        className="mb-8 inline-flex items-center gap-2 font-medium text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        {es ? 'Volver al CV' : 'Back to CV'}
      </Link>

      <Section
        id="ia-detalle"
        title={es ? 'Inteligencia Artificial' : 'Artificial Intelligence'}
        subtitle={
          es
            ? 'Certificaciones, conocimientos y proyectos propios con IA. Exploración y divulgación, no experiencia profesional de IA/ML en apps móviles.'
            : 'AI certifications, knowledge and personal projects. Exploration and content creation, not professional AI/ML experience in mobile apps.'
        }
        className="scroll-mt-20"
        headingLevel="h1"
      >
        <div className="mb-8 flex items-start gap-4 rounded-2xl border border-violet-200 bg-violet-50 p-5 dark:border-violet-900 dark:bg-violet-950/40">
          <BrainCircuit className="mt-1 h-8 w-8 shrink-0 text-violet-700 dark:text-violet-300" aria-hidden="true" />
          <p className="text-sm leading-6 text-gray-700 dark:text-gray-200">
            {es
              ? 'Me encanta probar los últimos LLMs, agentes e IAs y convertirlos en proyectos reales: automatización, RAG, domótica y divulgación en vídeo.'
              : 'I love testing the latest LLMs, agents and AI tools and turning them into real projects: automation, RAG, home automation and video content.'}
          </p>
        </div>

        <div className="mb-10">
          <AIIssuerLogos locale={locale} />
        </div>

        <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">{es ? 'Conocimientos' : 'Knowledge'}</h2>
        <ul className="mb-10 grid gap-5 sm:grid-cols-2" role="list">
          {aiKnowledge.map((item) => (
            <li
              key={item.title.en}
              className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900"
            >
              <h4 className="font-bold text-gray-900 dark:text-white">{item.title[locale]}</h4>
              <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">{item.desc[locale]}</p>
            </li>
          ))}
        </ul>

        <h2 className="mb-6 text-xl font-bold text-gray-900 dark:text-white">
          {es ? 'Certificaciones de IA' : 'AI certifications'}
        </h2>
        {aiBadgeGroups.map((group) => (
          <div key={group.id} id={group.id} className="mb-10 scroll-mt-24">
            <h3 className="flex items-center gap-3 text-lg font-bold text-gray-900 dark:text-white"><AIIssuerMark id={group.id} className="h-8 w-8" />{group.issuer[locale]}</h3>
            <p className="mb-5 mt-3 text-sm text-gray-600 dark:text-gray-300">{group.note[locale]}</p>
            <ul className="grid gap-3 sm:grid-cols-2" role="list">
              {group.badges.map(([name, href]) => (
                <li
                  key={href}
                  className="flex items-start gap-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900"
                >
                  <AIIssuerMark id={group.id} className="mt-0.5 h-7 w-7" />
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">{name}</h4>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-blue-700 dark:text-blue-300"
                    >
                      {es ? 'Ver credencial' : 'View credential'}
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">{es ? 'Proyectos IA' : 'AI projects'}</h2>
        <ul className="grid gap-5 sm:grid-cols-3" role="list">
          {aiProjects.map((project) => {
            const external = project.href.startsWith('http');
            const className =
              'group flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 motion-reduce:transform-none dark:border-gray-800 dark:bg-gray-900';
            const content = (
              <>
                <h3 className="font-bold text-gray-900 dark:text-white">{project.title[locale]}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-gray-600 dark:text-gray-300">{project.desc[locale]}</p>
                <span className="mt-4 text-sm font-semibold text-blue-700 dark:text-blue-300">
                  {es ? `Ver ${project.title.es}` : `View ${project.title.en}`} →
                </span>
              </>
            );

            return (
              <li key={project.title.en}>
                {external ? (
                  <a href={project.href} target="_blank" rel="noopener noreferrer" className={className}>
                    {content}
                  </a>
                ) : (
                  <Link href={localePath(project.href)} className={className}>
                    {content}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </Section>
    </Container>
  );
}
