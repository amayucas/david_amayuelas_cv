'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Building2, Cpu, ExternalLink, HeartPulse, Plane, ShoppingBag, Truck, Users } from 'lucide-react';
import { Section } from '@/components/ui';
import { useLanguage } from '@/lib/LanguageContext';

type AppItem = {
  name: { es: string; en: string };
  kind: 'production' | 'internal' | 'own' | 'academic';
  icon: typeof ShoppingBag;
  logo?: string;
  image?: string;
  accent: string;
  es: string;
  en: string;
  tags: { es: string[]; en: string[] };
  href?: string;
  external?: boolean;
  cta: 'viewCase' | 'viewProject' | 'visit';
};

const apps: AppItem[] = [
  {
    name: { es: 'Mi Carrefour', en: 'Mi Carrefour' },
    kind: 'production',
    icon: ShoppingBag,
    logo: '/logos/carrefour.png',
    image: '/projects/carrefour-thumb.png',
    accent: 'from-blue-600 to-cyan-500',
    es: 'App de Carrefour España para millones de usuarios. Desarrollo iOS principalmente con Swift y SwiftUI; estabilidad en torno al 99%.',
    en: 'Carrefour Spain app for millions of users. iOS development mainly with Swift and SwiftUI; stability around 99%.',
    tags: { es: ['SwiftUI', 'Combine', 'MVVM/MVI', 'CI/CD', 'GA4'], en: ['SwiftUI', 'Combine', 'MVVM/MVI', 'CI/CD', 'GA4'] },
    href: '/portfolio/app-carrefour-espana',
    cta: 'viewCase',
  },
  {
    name: { es: 'App interna de RR. HH. · Carrefour', en: 'Internal HR app · Carrefour' },
    kind: 'internal',
    icon: Users,
    accent: 'from-indigo-600 to-blue-500',
    es: 'App creada desde cero para una plantilla de 50.000 empleados.',
    en: 'App built from scratch for a 50,000-employee workforce.',
    tags: { es: ['iOS', 'Android', 'Producto interno'], en: ['iOS', 'Android', 'Internal product'] },
    href: '/portfolio/carrefour-hr-app',
    cta: 'viewProject',
  },
  {
    name: { es: 'App de transporte · Carrefour', en: 'Transport app · Carrefour' },
    kind: 'internal',
    icon: Truck,
    accent: 'from-amber-500 to-orange-600',
    es: 'Colaboración en la app de transporte de Carrefour.',
    en: 'Collaboration on the Carrefour transport app.',
    tags: { es: ['Carrefour', 'Transporte'], en: ['Carrefour', 'Transport'] },
    href: '/portfolio/carrefour-transport-app',
    cta: 'viewProject',
  },
  {
    name: { es: 'IMbox.me', en: 'IMbox.me' },
    kind: 'production',
    icon: Building2,
    logo: '/logos/imbox.png',
    accent: 'from-violet-600 to-fuchsia-500',
    es: 'Aplicación Android de mensajería empresarial: desarrollo y diseño, coordinando con varios equipos.',
    en: 'Android business-messaging app: development and design, coordinating with several teams.',
    tags: { es: ['Android', 'Java', 'Mensajería empresarial'], en: ['Android', 'Java', 'Business messaging'] },
    href: 'https://www.imbox.me',
    external: true,
    cta: 'visit',
  },
  {
    name: { es: 'Ryanair Finder', en: 'Ryanair Finder' },
    kind: 'own',
    icon: Plane,
    logo: '/projects/ryanair-icon.png',
    image: '/projects/ryanair-thumb.png',
    accent: 'from-sky-500 to-blue-700',
    es: 'App iOS propia para buscar vuelos con SwiftUI, async/await y arquitectura MVVM.',
    en: 'My own iOS flight-search app with SwiftUI, async/await and MVVM architecture.',
    tags: { es: ['SwiftUI', 'async/await', 'MVVM'], en: ['SwiftUI', 'async/await', 'MVVM'] },
    href: '/portfolio/ryanair-lab',
    cta: 'viewProject',
  },
  {
    name: { es: 'MyMeds', en: 'MyMeds' },
    kind: 'own',
    icon: HeartPulse,
    logo: '/projects/mymeds-icon.png',
    image: '/projects/mymeds-thumb.png',
    accent: 'from-emerald-500 to-teal-600',
    es: 'App iOS propia para registrar la toma de medicamentos, con SwiftUI, MVVM y persistencia local con Core Data.',
    en: 'My own iOS medication-log app with SwiftUI, MVVM and local Core Data persistence.',
    tags: { es: ['SwiftUI', 'Core Data', 'MVVM'], en: ['SwiftUI', 'Core Data', 'MVVM'] },
    href: '/portfolio/mymeds',
    cta: 'viewProject',
  },
  {
    name: { es: 'Agents from Scratch', en: 'Agents from Scratch' },
    kind: 'own',
    icon: Cpu,
    accent: 'from-violet-600 to-indigo-600',
    es: 'Proyecto educativo en Python: agentes de IA desde cero, con orquestación, RAG, memoria y herramientas.',
    en: 'Educational Python project: AI agents from scratch, with orchestration, RAG, memory and tools.',
    tags: { es: ['Python', 'RAG', 'Agentes'], en: ['Python', 'RAG', 'Agents'] },
    href: '/portfolio/agents-from-scratch',
    cta: 'viewCase',
  },
  {
    name: { es: 'Guía servidor MCP', en: 'MCP Server Guide' },
    kind: 'own',
    icon: Cpu,
    image: '/projects/guia-servidor-mcp-thumb.png',
    accent: 'from-indigo-600 to-violet-600',
    es: 'Guía práctica en español para construir un servidor MCP desde cero, con el mismo cuaderno en Python y TypeScript sobre SQLite.',
    en: 'Practical Spanish guide to building an MCP server from scratch, with the same notebook in Python and TypeScript over SQLite.',
    tags: { es: ['MCP', 'Python', 'TypeScript'], en: ['MCP', 'Python', 'TypeScript'] },
    href: '/portfolio/guia-servidor-mcp',
    cta: 'viewProject',
  },
  {
    name: { es: 'IoT Energy Efficiency Monitoring', en: 'IoT Energy Efficiency Monitoring' },
    kind: 'academic',
    icon: Cpu,
    image: '/projects/iot-thumb.png',
    accent: 'from-slate-700 to-cyan-700',
    es: 'Sistema IoT de monitorización ambiental y energética con Arduino, XBee y Raspberry Pi.',
    en: 'IoT environmental and energy monitoring system with Arduino, XBee and Raspberry Pi.',
    tags: { es: ['Arduino', 'Raspberry Pi', 'MQTT'], en: ['Arduino', 'Raspberry Pi', 'MQTT'] },
    href: '/portfolio/iot-energy-monitoring',
    cta: 'viewProject',
  },
  {
    name: { es: 'Be Real Talent App', en: 'Be Real Talent App' },
    kind: 'production',
    icon: Users,
    logo: '/logos/berealtalent.svg',
    image: '/projects/beretalent-thumb.png',
    accent: 'from-blue-700 to-indigo-600',
    es: 'Plataforma mobile para conectar empresas con talento tecnológico. Mar 2017 – Nov 2018.',
    en: 'Mobile platform connecting companies with technology talent. Mar 2017 – Nov 2018.',
    tags: { es: ['Android', 'iOS', 'REST APIs'], en: ['Android', 'iOS', 'REST APIs'] },
    href: '/portfolio/be-real-talent-app',
    cta: 'viewProject',
  },
];

const homepageAppNames = [
  'Mi Carrefour',
  'Agents from Scratch',
  'Guía servidor MCP',
  'App interna de RR. HH. · Carrefour',
  'IMbox.me',
];

const homepageApps = homepageAppNames
  .map((name) => apps.find((app) => app.name.es === name))
  .filter((app): app is AppItem => Boolean(app));

export function AppsSection() {
  const { t, locale, localePath } = useLanguage();

  return (
    <Section id="apps" title={t('apps.title')} subtitle={t('apps.subtitle')} className="scroll-mt-20">
      <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3" role="list">
        {homepageApps.map((app, i) => {
          const Icon = app.icon;
          const name = app.name[locale];
          const tags = app.tags[locale];
          const card = (
            <>
              <div className={`flex items-center justify-between bg-gradient-to-br ${app.accent} p-5 text-white`}>
                <span className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl bg-white shadow-md">
                  {app.logo ? (
                    <Image
                      src={app.logo}
                      alt=""
                      width={64}
                      height={64}
                      unoptimized={app.logo.endsWith('.svg')}
                      className="h-full w-full object-contain p-2"
                    />
                  ) : app.image ? (
                    <Image src={app.image} alt="" width={64} height={64} className="h-full w-full object-cover" />
                  ) : (
                    <Icon className="h-8 w-8 text-gray-800" aria-hidden="true" />
                  )}
                </span>
                <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur">
                  {t(`apps.${app.kind}`)}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">{name}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-gray-600 dark:text-gray-300">
                  {locale === 'es' ? app.es : app.en}
                </p>
                <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={locale === 'es' ? 'Tecnologías' : 'Technologies'}>
                  {tags.map((tag) => (
                    <li key={tag} className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-700 dark:bg-gray-800 dark:text-gray-200">
                      {tag}
                    </li>
                  ))}
                </ul>
                {app.href && (
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 dark:text-blue-300">
                    {t(`apps.${app.cta}`)}
                    {app.external ? (
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
                    )}
                  </span>
                )}
              </div>
            </>
          );
          const cls =
            'group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 motion-reduce:transform-none motion-reduce:transition-none dark:border-gray-800 dark:bg-gray-900';
          return (
            <li key={name} className={i === 0 || i === 1 ? 'sm:col-span-2 xl:col-span-1' : ''}>
              {app.href ? (
                app.external ? (
                  <a href={app.href} target="_blank" rel="noopener noreferrer" className={cls} aria-label={`${name}: ${t(`apps.${app.cta}`)}`}>
                    {card}
                  </a>
                ) : (
                  <Link href={localePath(app.href)} className={cls} aria-label={`${name}: ${t(`apps.${app.cta}`)}`}>
                    {card}
                  </Link>
                )
              ) : (
                <article className={cls}>{card}</article>
              )}
            </li>
          );
        })}
      </ul>
      <div className="mt-8 text-center">
        <Link
          href={localePath('/portfolio')}
          className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:underline dark:text-blue-300"
        >
          {t('portfolio.viewAll')}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </Section>
  );
}
