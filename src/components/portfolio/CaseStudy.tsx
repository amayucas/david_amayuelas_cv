'use client';

import { motion } from 'framer-motion';
import { Lock } from 'lucide-react';
import type { Project } from '@/data/projects';
import { useLanguage } from '@/lib/LanguageContext';
import { getLocalizedValue } from '@/lib/localized';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import { MetricsChart } from './MetricsChart';

interface CaseStudyProps {
  project: Project;
}

export function CaseStudy({ project }: CaseStudyProps) {
  const { t, locale } = useLanguage();
  const study = project.caseStudy;
  if (!study) return null;

  const intro = getLocalizedValue(study.intro, locale) ?? '';
  const context = getLocalizedValue(study.context, locale) ?? '';
  const challenge = getLocalizedValue(study.challenge, locale) ?? '';
  const architectureIntro = getLocalizedValue(study.architectureIntro, locale) ?? '';
  const pipelineIntro = getLocalizedValue(study.pipelineIntro, locale) ?? '';
  const architectureTitle = project.architecture
    ? getLocalizedValue(project.architecture.title, locale) ?? t('portfolio.architecture')
    : t('portfolio.architecture');
  const proprietaryNote = project.proprietaryNote
    ? getLocalizedValue(project.proprietaryNote, locale)
    : null;

  // Chart values are the same confirmed figures as the metric cards above:
  // app stability improved by 70%, deployment times reduced by 30%.
  const chartData = [
    {
      name: getLocalizedValue(study.metrics[0].label, locale) ?? '',
      value: 70,
    },
    {
      name: getLocalizedValue(study.metrics[1].label, locale) ?? '',
      value: 30,
    },
  ];

  return (
    <div className="mt-12 space-y-12">
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        viewport={{ once: true }}
        className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed"
      >
        {intro}
      </motion.p>

      <section>
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          {t('casestudy.context')}
        </h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{context}</p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          {t('casestudy.challenge')}
        </h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{challenge}</p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          {t('casestudy.results')}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          {study.metrics.map((metric) => {
            const label = getLocalizedValue(metric.label, locale) ?? '';
            const detail = getLocalizedValue(metric.detail, locale) ?? '';
            return (
              <div
                key={label}
                className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm p-5 text-center"
              >
                <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                  {metric.value}
                </p>
                <p className="font-medium text-gray-900 dark:text-white mt-1">{label}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">{detail}</p>
              </div>
            );
          })}
        </div>
        <MetricsChart data={chartData} />
      </section>

      <section>
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          {t('casestudy.architecture')}
        </h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
          {architectureIntro}
        </p>
        {project.architecture && (
          <ArchitectureDiagram title={architectureTitle} layers={project.architecture.layers} />
        )}
      </section>

      <section>
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          {t('casestudy.pipeline')}
        </h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
          {pipelineIntro}
        </p>
        <ol className="space-y-4">
          {study.pipelineSteps.map((step, index) => {
            const title = getLocalizedValue(step.title, locale) ?? '';
            const description = getLocalizedValue(step.description, locale) ?? '';
            return (
              <li key={title} className="flex items-start gap-4">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold text-sm">
                  {index + 1}
                </span>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">{title}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{description}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      {proprietaryNote && (
        <div className="flex items-start gap-3 rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 p-5">
          <Lock className="w-5 h-5 text-amber-600 dark:text-amber-400 mt-0.5 flex-shrink-0" />
          <div>
            <p className="font-medium text-gray-900 dark:text-white mb-1">
              {t('portfolio.proprietaryCode')}
            </p>
            <p className="text-sm text-gray-700 dark:text-gray-300">{proprietaryNote}</p>
          </div>
        </div>
      )}
    </div>
  );
}
