'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink, Github, Calendar, User, CheckCircle, Lock, CalendarClock, Mail } from 'lucide-react';
import { Badge, Button, Card, CardContent } from '@/components/ui';
import type { Project } from '@/data/projects';
import { useLanguage } from '@/lib/LanguageContext';
import { getLocalizedValue } from '@/lib/localized';
import { ArchitectureDiagram, CodeSamples } from './ArchitectureDiagram';
import { CaseStudy } from './CaseStudy';
import { CAL_BOOKING_URL } from '@/lib/localePath';

interface ProjectDetailProps {
  project: Project;
}

export function ProjectDetail({ project }: ProjectDetailProps) {
  const { t, locale, localePath } = useLanguage();

  const title = getLocalizedValue(project.title, locale) ?? 'Project';
  const description = getLocalizedValue(project.longDescription, locale) ?? getLocalizedValue(project.description, locale) ?? '';
  const highlights = getLocalizedValue(project.highlights, locale) ?? [];
  const category = getLocalizedValue(project.category, locale) ?? project.category;
  const role = getLocalizedValue(project.role, locale) ?? project.role;
  const duration = getLocalizedValue(project.duration, locale) ?? project.duration;

  return (
    <div>
      <Link
        href={localePath('/portfolio')}
        className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-8 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        {t('portfolio.backToPortfolio')}
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            className="relative h-64 md:h-96 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl overflow-hidden mb-8"
          >
            {project.thumbnail ? (
              <Image
                src={project.thumbnail}
                alt={title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-white/30 text-6xl font-bold">
                  {title.substring(0, 2).toUpperCase()}
                </span>
              </div>
            )}
          </motion.div>

          <motion.h1
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4"
          >
            {title}
          </motion.h1>

          <motion.p
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-600 dark:text-gray-400 mb-6"
          >
            {description}
          </motion.p>

          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-8"
          >
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              {t('portfolio.keyHighlights')}
            </h2>
            <ul className="space-y-3">
              {highlights.map((highlight, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700 dark:text-gray-300">{highlight}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mb-8"
          >
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              {t('portfolio.technologiesUsed')}
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <Badge key={tech} variant="default" size="md">
                  {tech}
                </Badge>
              ))}
            </div>
          </motion.div>

          {project.caseStudy ? (
            <CaseStudy project={project} />
          ) : (
            <>
              {project.architecture && (
                <ArchitectureDiagram
                  title={
                    getLocalizedValue(project.architecture.title, locale) ??
                    t('portfolio.architecture')
                  }
                  layers={project.architecture.layers}
                />
              )}
              {project.codeSamples && <CodeSamples samples={project.codeSamples} />}
            </>
          )}

          {!project.caseStudy && project.proprietaryNote && (
            <div className="flex items-start gap-3 rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 p-5 mb-8">
              <Lock className="w-5 h-5 text-amber-600 dark:text-amber-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium text-gray-900 dark:text-white mb-1">
                  {t('portfolio.proprietaryCode')}
                </p>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  {getLocalizedValue(project.proprietaryNote, locale)}
                </p>
              </div>
            </div>
          )}
        </div>

        <motion.div
          initial={false}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-1"
        >
          <Card className="sticky top-24">
            <CardContent className="p-6 space-y-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <User className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{t('portfolio.role')}</p>
                    <p className="font-medium text-gray-900 dark:text-white">{String(role)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{t('portfolio.duration')}</p>
                    <p className="font-medium text-gray-900 dark:text-white">{String(duration)}</p>
                  </div>
                </div>
              </div>

              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">{t('portfolio.category')}</p>
                <Badge variant="secondary" size="md">{String(category)}</Badge>
              </div>

              <div className="space-y-3 pt-4 border-t border-gray-200 dark:border-gray-800">
                {project.liveUrl && (
                  <Button href={project.liveUrl} className="w-full">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    {t('portfolio.viewLiveSite')}
                  </Button>
                )}
                {project.githubUrl && (
                  <Button href={project.githubUrl} variant="outline" className="w-full">
                    <Github className="w-4 h-4 mr-2" />
                    {t('portfolio.viewSource')}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <section className="mt-12 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 md:p-8">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
          {t('portfolio.contactCtaTitle')}
        </h2>
        <p className="mt-2 text-gray-600 dark:text-gray-300">
          {t('portfolio.contactCtaBody')}
        </p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <Link
            href={localePath('/#contact')}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 font-medium text-white transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            {t('portfolio.contactCtaContact')}
          </Link>
          <a
            href={CAL_BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 px-4 py-2.5 font-medium text-gray-800 transition-colors hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:border-gray-700 dark:text-gray-100 dark:hover:bg-gray-800"
          >
            <CalendarClock className="h-4 w-4" aria-hidden="true" />
            {t('contact.bookMeeting')}
          </a>
        </div>
      </section>
    </div>
  );
}
