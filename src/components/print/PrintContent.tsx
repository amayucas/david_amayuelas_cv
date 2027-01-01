'use client';

import { profile } from '@/data/profile';
import { experience } from '@/data/experience';
import { skillCategories, getSkillsByCategory, getSkillName, languages } from '@/data/skills';
import { education, printCertificationGroups } from '@/data/education';
import { getProjectBySlug } from '@/data/projects';
import { PrintButton } from '@/components/ui/PrintButton';
import { useLanguage } from '@/lib/LanguageContext';
import { formatDateLocale } from '@/lib/date';
import { getLocalizedValue } from '@/lib/localized';

export function PrintContent() {
  const { t, locale } = useLanguage();
  const formatDate = (date: string) => formatDateLocale(date, locale);

  const levelLabels: Record<string, Record<string, string>> = {
    es: { Native: 'Nativo', Professional: 'Profesional', Basic: 'Básico' },
    en: { Native: 'Native', Professional: 'Professional', Basic: 'Basic' },
  };

  const title = getLocalizedValue(profile.title, locale) ?? profile.name;
  const location = getLocalizedValue(profile.location, locale) ?? '';
  const summary = getLocalizedValue(profile.summary, locale) ?? '';
  const cvProjects = ['agents-from-scratch', 'guia-servidor-mcp', 'ryanair-lab', 'mymeds']
    .map((slug) => getProjectBySlug(slug))
    .filter((project): project is NonNullable<typeof project> => Boolean(project));
  const printAchievements: Record<string, { es: string[]; en: string[] }> = {
    'exp-2': {
      es: ['Desarrollo y diseño de la aplicación Android de mensajería empresarial, coordinando con varios equipos.'],
      en: ['Design and development of the Android business-messaging app, coordinating with several teams.'],
    },
    'exp-3': {
      es: ['Ponencias y mentoría en las Escuelas Talentum de Telefónica.'],
      en: ['Talks and mentoring at Telefónica Talentum Schools.'],
    },
    'exp-4': {
      es: ['Cobertura, análisis y entrevistas sobre la industria mobile.'],
      en: ['Coverage, analysis and interviews about the mobile industry.'],
    },
  };

  return (
    <div className="print-resume max-w-4xl mx-auto p-8 bg-white text-black print:p-0">
      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-gray-600">{t('print.friendlyVersion')}</p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => {
              window.location.href = locale === 'es' ? '/en/print' : '/print';
            }}
            className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-700"
          >
            {locale === 'es' ? 'English' : 'Español'}
          </button>
          <PrintButton />
        </div>
      </div>
      <header className="print-header mb-3 border-b pb-2">
        <h1 className="text-2xl font-bold mb-0.5">{profile.name}</h1>
        <p className="text-base text-gray-600 mb-1">{title}</p>
        <p className="text-[10px] leading-tight text-gray-600">
          {profile.email} · {location} ·{' '}
          {profile.linkedin && (
            <a href={profile.linkedin} className="no-url-print">linkedin.com/in/amayuelas</a>
          )}{' '}
          ·{' '}
          {profile.github && (
            <a href={profile.github} className="no-url-print">github.com/amayucas</a>
          )}{' '}
          ·{' '}
          {profile.website && (
            <a href={profile.website} className="no-url-print">david-amayuelas-cv.vercel.app</a>
          )}
        </p>
      </header>

      <section className="mb-2">
        <h2 className="text-lg font-bold mb-1 uppercase tracking-wide">{t('print.summary')}</h2>
        <p className="text-xs text-gray-700 leading-snug">{summary}</p>
      </section>

      <section className="mb-2">
        <h2 className="text-lg font-bold mb-2 uppercase tracking-wide">{t('print.experience')}</h2>
        <div className="space-y-1">
          {experience.map((exp) => {
            const expTitle = getLocalizedValue(exp.title, locale) ?? exp.company;
            const expLocation = getLocalizedValue(exp.location, locale) ?? '';
            const achievements =
              printAchievements[exp.id]?.[locale] ?? getLocalizedValue(exp.achievements, locale) ?? [];

            return (
              <div key={exp.id}>
                <div className="flex justify-between items-start gap-3">
                  <div>
                    <h3 className="font-semibold text-sm">{expTitle} · {exp.company} · {expLocation}</h3>
                  </div>
                  <span className="text-xs text-gray-500 whitespace-nowrap">
                    {formatDate(exp.startDate)} – {exp.current ? t('experience.present') : formatDate(exp.endDate!)}
                  </span>
                </div>
                <ul className="list-disc list-inside mt-0.5 text-xs text-gray-700 space-y-0">
                  {achievements.map((achievement, i) => (
                    <li key={i}>{achievement}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mb-2">
        <h2 className="text-lg font-bold mb-1 uppercase tracking-wide">{t('print.skills')}</h2>
        {[
          ['Móvil', 'Producto'],
          ['Lenguajes', 'Testing y Calidad', 'DevOps'],
          ['Backend', 'Cloud', 'IA (proyectos propios)'],
        ].map((group) => {
          const names = group.flatMap((category) =>
            getSkillsByCategory(category).map((skill) => getSkillName(skill, locale)),
          );
          if (names.length === 0) return null;
          const label = group.map((category) => t(`category.${category}`)).join(' · ');
          return (
            <p key={group.join('-')} className="text-xs text-gray-700 mb-0.5 leading-snug">
              <span className="font-semibold">{label}: </span>
              {names.join(', ')}
            </p>
          );
        })}
      </section>

      <section className="mb-2">
        <h2 className="text-lg font-bold mb-1 uppercase tracking-wide">{t('print.education')}</h2>
        <p className="text-xs text-gray-700">
          {education.map((edu, index) => {
            const degree = getLocalizedValue(edu.degree, locale) ?? '';
            const school = getLocalizedValue(edu.school, locale) ?? '';
            return (
              <span key={edu.id}>
                {index > 0 ? ' · ' : ''}
                <span className="font-semibold">{degree}</span> — {school} ({edu.startYear}–{edu.endYear})
              </span>
            );
          })}
        </p>
      </section>

      <section className="mb-3 page-break">
        <h2 className="text-lg font-bold mb-1 uppercase tracking-wide">{t('print.projects')}</h2>
        {cvProjects.map((project) => {
          const projectTitle = getLocalizedValue(project.title, locale) ?? project.slug;
          const projectDescription = getLocalizedValue(project.description, locale) ?? '';
          const projectPath = locale === 'en' ? `/en/portfolio/${project.slug}` : `/portfolio/${project.slug}`;
          const projectUrl = `${profile.website}${projectPath}`;
          return (
            <p key={project.slug} className="text-xs text-gray-700 mb-1.5 leading-snug">
              <span className="font-semibold">{projectTitle}</span>
              {' — '}
              {projectDescription}{' '}
              <a href={projectUrl} className="no-url-print">{projectUrl.replace('https://', '')}</a>
            </p>
          );
        })}
      </section>

      <section className="mb-3">
        <h2 className="text-lg font-bold mb-1 uppercase tracking-wide">{t('print.certifications')}</h2>
        {printCertificationGroups.map((group) => (
          <p key={group.title.es} className="text-xs text-gray-700 mb-1 leading-snug">
            <span className="font-semibold">{group.title[locale]}: </span>
            {group.body[locale]}
          </p>
        ))}
      </section>

      <section className="mb-3">
        <h2 className="text-lg font-bold mb-1 uppercase tracking-wide">{t('print.languages')}</h2>
        <p className="text-xs text-gray-700">
          {languages.map((lang, index) => {
            const langName = getLocalizedValue(lang.name, locale) ?? '';
            const label =
              levelLabels[locale]?.[lang.level] ?? levelLabels.en[lang.level] ?? lang.level;
            return (
              <span key={langName}>
                {index > 0 ? ' · ' : ''}
                <span className="font-semibold">{langName}:</span> {label}
              </span>
            );
          })}
        </p>
      </section>
    </div>
  );
}
