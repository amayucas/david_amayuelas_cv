import type { Localized } from '@/lib/localized';

export type LocalizedText = Localized<string>;
export type LocalizedTextList = Localized<string[]>;

export interface Experience {
  id: string;
  title: string | LocalizedText;
  company: string;
  companyLogo?: string;
  location: string | LocalizedText;
  type: 'full-time' | 'part-time' | 'contract' | 'freelance';
  startDate: string;
  endDate?: string;
  current: boolean;
  description: string | LocalizedText;
  achievements: string[] | LocalizedTextList;
  technologies: string[];
  /** Slug of the portfolio project page with the full case study, if any. */
  caseStudySlug?: string;
}

export const experience: Experience[] = [
  {
    id: 'exp-1',
    title: {
      es: 'Mobile Developer — iOS y Android',
      en: 'Mobile Developer — iOS and Android',
    },
    company: 'Carrefour España',
    companyLogo: '/logos/carrefour.png',
    location: {
      es: 'Madrid, España',
      en: 'Madrid, Spain',
    },
    type: 'full-time',
    startDate: '2021-10',
    current: true,
    description: {
      es: 'Desarrollo y mantenimiento de la app Mi Carrefour para iOS y Android, trabajando principalmente en Swift y SwiftUI en iOS, dentro de una arquitectura modular MVVM/MVI.',
      en: 'Development and maintenance of the Mi Carrefour app for iOS and Android, working primarily in Swift and SwiftUI on iOS, within a modular MVVM/MVI architecture.',
    },
    achievements: {
      es: [
        'Desarrollo de funcionalidades clave en la app Mi Carrefour, con millones de usuarios activos',
        'Tech Product Owner en funciones de Mi Carrefour: descubrimiento, integración de SDKs y APIs, entrega, gestión de KPIs, comprensión de necesidades de negocio y asunción de requisitos',
        'Métricas de adopción de producto con GA4, incluida la retención',
        'App interna de RR. HH. creada desde cero para una plantilla de 50.000 empleados',
        'Colaboración en la app de transporte de Carrefour',
        'Estabilidad de la app: partía de un 50% y ahora está en torno al 99%, con rediseño, nuevas funciones que antes no existían, desarrollo nativo Swift/SwiftUI, CI/CD automatizado y controles de calidad con SonarQube',
        'Reducción de los tiempos de despliegue en un 30% con pipelines de CI/CD en Fastlane y GitHub Actions',
        'Componentes reutilizables empaquetados como XCFrameworks y distribuidos con Swift Package Manager (SPM)',
        'Testing con XCTest y Swift Testing, y Firebase Test Lab; revisiones de código y guías de estilo en el equipo',
      ],
      en: [
        'Development of key features in the Mi Carrefour app, with millions of active users',
        'Acting Tech Product Owner of Mi Carrefour: discovery, SDK and API integration, delivery, KPI management, understanding business needs, and taking on requirements',
        'Product adoption metrics with GA4, including retention',
        'Internal HR app built from scratch for a 50,000-employee workforce',
        'Collaboration on the Carrefour transport app',
        'App stability started at 50% and is now around 99%, with a redesign, new features that did not exist before, native Swift/SwiftUI development, automated CI/CD pipelines and SonarQube quality checks',
        'Reduced deployment times by 30% with CI/CD pipelines in Fastlane and GitHub Actions',
        'Reusable components packaged as XCFrameworks and distributed with Swift Package Manager (SPM)',
        'Testing with XCTest and Swift Testing, and Firebase Test Lab; code reviews and style guides within the team',
      ],
    },
    technologies: ['Swift', 'SwiftUI', 'UIKit', 'Combine', 'Swift Concurrency', 'XCFramework', 'Swift Package Manager', 'MVVM', 'MVI', 'Fastlane', 'GitHub Actions', 'SonarQube', 'XCTest', 'Firebase', 'GA4', 'Kotlin', 'Jetpack Compose', 'CI/CD'],
    caseStudySlug: 'app-carrefour-espana',
  },
  {
    id: 'exp-2',
    title: {
      es: 'Android Developer',
      en: 'Android Developer',
    },
    company: 'IMbox.me',
    companyLogo: '/logos/imbox.png',
    location: {
      es: 'Madrid, España',
      en: 'Madrid, Spain',
    },
    type: 'full-time',
    startDate: '2020-02',
    endDate: '2021-10',
    current: false,
    description: {
      es: 'Desarrollador y diseñador de la aplicación Android. Coordinación con varios equipos de desarrolladores.',
      en: 'Android developer and designer for the company’s application, coordinating with several development teams.',
    },
    achievements: {
      es: [
        'Desarrollo y diseño completo de la aplicación Android de mensajería empresarial',
        'Coordinación con múltiples equipos de desarrollo en un entorno ágil',
        'Más información sobre el servicio y enlaces a apps de clientes en https://www.imbox.me',
      ],
      en: [
        'Complete design and development of the company’s Android messaging application',
        'Coordination with multiple development teams in an agile environment',
        'More information about the service and links to client apps at https://www.imbox.me',
      ],
    },
    technologies: ['Android SDK', 'Java', 'Android'],
  },
  {
    id: 'exp-3',
    title: {
      es: 'Mentor',
      en: 'Mentor',
    },
    company: 'Telefónica',
    companyLogo: '/logos/telefonica.png',
    location: {
      es: 'Madrid y alrededores, España',
      en: 'Madrid area, Spain',
    },
    type: 'part-time',
    startDate: '2019-10',
    endDate: '2020-02',
    current: false,
    description: {
      es: 'Ponente en las Escuelas Talentum de Telefónica, compartiendo mi experiencia y visión sobre el futuro de la innovación en las escuelas.',
      en: 'Speaker at Telefónica Talentum Schools, sharing my experience and vision about the future of innovation in education.',
    },
    achievements: {
      es: [
        'Ponencias en Escuelas Talentum de Telefónica',
        'Mentoría a jóvenes talentos en innovación y tecnología',
        'Divulgación sobre el futuro de la innovación en la educación',
      ],
      en: [
        'Talks at Telefónica Talentum Schools',
        'Mentoring young talent in innovation and technology',
        'Dissemination of innovation trends in education',
      ],
    },
    technologies: ['Mentoring', 'Innovation', 'Education'],
  },
  {
    id: 'exp-4',
    title: {
      es: 'Creador de Contenido',
      en: 'Content Creator',
    },
    company: 'TechGround',
    companyLogo: '/logos/techground.png',
    location: {
      es: 'Área metropolitana de Madrid',
      en: 'Madrid metropolitan area',
    },
    type: 'freelance',
    startDate: '2014-11',
    endDate: '2019-09',
    current: false,
    description: {
      es: 'Periodista / Analista de la industria cubriendo eventos, noticias y entrevistas sobre el mundo mobile.',
      en: 'Journalist / industry analyst covering events, news, and interviews about the mobile world.',
    },
    achievements: {
      es: [
        'Cobertura de eventos y conferencias del sector mobile',
        'Análisis de la industria y tendencias tecnológicas',
        'Entrevistas a profesionales y líderes del sector tecnológico',
      ],
      en: [
        'Coverage of mobile industry events and conferences',
        'Analysis of industry trends and technological developments',
        'Interviews with professionals and leaders from the tech sector',
      ],
    },
    technologies: ['Tech journalism', 'Industry analysis', 'Digital content'],
  },
  {
    id: 'exp-5',
    title: {
      es: 'Programador de Software',
      en: 'Software Developer',
    },
    company: 'Be Real Talent',
    companyLogo: '/logos/berealtalent.svg',
    location: {
      es: 'Madrid, España',
      en: 'Madrid, Spain',
    },
    type: 'full-time',
    startDate: '2017-03',
    endDate: '2018-11',
    current: false,
    description: {
      es: 'Desarrollo de funcionalidades e interfaces de la plataforma. Trabajando en una amplia variedad de proyectos.',
      en: 'Development of platform features and interfaces across a wide variety of projects.',
    },
    achievements: {
      es: [
        'Desarrollo de funcionalidades e interfaces de la plataforma',
        'Trabajo en una amplia variedad de proyectos',
        'Contribución al desarrollo de la plataforma de conexión entre empresas y talento',
      ],
      en: [
        'Development of platform features and interfaces',
        'Work across a wide range of projects',
        'Contribution to the platform connecting companies with talent',
      ],
    },
    technologies: ['REST APIs', 'Git', 'JavaScript'],
  },
];

export function getTotalYearsOfExperience(): number {
  if (experience.length === 0) return 0;

  const sortedByDate = [...experience].sort(
    (a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime(),
  );

  const earliestStart = new Date(sortedByDate[0].startDate);
  const latestEnd = sortedByDate.some((exp) => exp.current)
    ? new Date()
    : new Date(
        Math.max(
          ...sortedByDate.map((exp) => (exp.endDate ? new Date(exp.endDate).getTime() : 0)),
        ),
      );

  const years = Math.floor(
    (latestEnd.getTime() - earliestStart.getTime()) / (1000 * 60 * 60 * 24 * 365),
  );
  return years;
}

export function getCurrentPosition(): Experience | undefined {
  return experience.find((exp) => exp.current);
}

export function getAllTechnologies(): string[] {
  const techSet = new Set<string>();
  experience.forEach((exp) => {
    exp.technologies.forEach((tech) => techSet.add(tech));
  });
  return Array.from(techSet).sort();
}

export function formatExperienceDate(dateString: string): string {
  const date = new Date(dateString + '-01');
  return date.toLocaleDateString('es-ES', { month: 'short', year: 'numeric' });
}

export function getExperienceDuration(exp: Experience): string {
  const start = new Date(exp.startDate);
  const end = exp.current ? new Date() : new Date(exp.endDate + '-01');

  const months =
    (end.getFullYear() - start.getFullYear()) * 12 +
    (end.getMonth() - start.getMonth());

  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;

  if (years === 0) {
    return `${remainingMonths} mes${remainingMonths !== 1 ? 'es' : ''}`;
  } else if (remainingMonths === 0) {
    return `${years} año${years !== 1 ? 's' : ''}`;
  } else {
    return `${years} año${years !== 1 ? 's' : ''} ${remainingMonths} mes${remainingMonths !== 1 ? 'es' : ''}`;
  }
}
