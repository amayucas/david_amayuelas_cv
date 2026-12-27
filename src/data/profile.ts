import type { Localized } from '@/lib/localized';

export type LocalizedText = Localized<string>;
export type LocalizedTextList = Localized<string[]>;

export interface Profile {
  name: string;
  title: string | LocalizedText;
  photo: string;
  email: string;
  phone?: string;
  location: string | LocalizedText;
  website?: string;
  linkedin?: string;
  github?: string;
  twitter?: string;
  summary: string | LocalizedText;
  highlights: string[] | LocalizedTextList;
}

export const profile: Profile = {
  name: 'David Amayuelas Díaz',
  title: {
    es: 'Forward Deployed Engineer · Senior Mobile Developer',
    en: 'Forward Deployed Engineer · Senior Mobile Developer',
  },
  photo: '/images/profile.jpg',
  email: 'amayudance@gmail.com',
  location: {
    es: 'Madrid, España',
    en: 'Madrid, Spain',
  },
  website: 'https://david-amayuelas-cv.vercel.app',
  linkedin: 'https://linkedin.com/in/amayuelas',
  github: 'https://github.com/amayucas',
  summary: {
    es: 'Forward Deployed Engineer con base senior mobile: más de 7 años construyendo y entregando producto con stakeholders para millones de usuarios en Carrefour España, actuando como Tech Product Owner de Mi Carrefour. Construyo con el cliente de principio a fin —descubrimiento, integración de SDKs/APIs, delivery, estabilidad (>95%) y mejora continua— en Swift/SwiftUI y Android. En proyectos propios exploro agentes IA y RAGs a diario; esa IA es exploración y divulgación, no IA/ML profesional en producción.',
    en: 'Forward Deployed Engineer with a senior mobile base: 7+ years building and shipping product with stakeholders for millions of users at Carrefour Spain, acting as Tech Product Owner of Mi Carrefour. I build with the customer end to end — discovery, SDK/API integration, delivery, stability (>95%) and continuous improvement — in Swift/SwiftUI and Android. In personal projects I explore AI agents and RAGs daily; that AI work is exploration and outreach, not professional AI/ML in production.',
  },
  highlights: {
    es: [
      'Forward Deployed Engineer: construir con el cliente, delivery end-to-end',
      'Tech Product Owner en funciones de Mi Carrefour (millones de usuarios)',
      'Apps iOS y Android con millones de usuarios activos',
      'Especialista en Swift, SwiftUI, Combine y Swift Concurrency',
      'CI/CD con Fastlane, GitHub Actions y SonarQube; testing con XCTest y Swift Testing',
      'Agentes IA y RAGs en proyectos propios y divulgación @amayucas',
    ],
    en: [
      'Forward Deployed Engineer: building with the customer, end-to-end delivery',
      'Acting Tech Product Owner of Mi Carrefour (millions of users)',
      'iOS and Android apps with millions of active users',
      'Specialist in Swift, SwiftUI, Combine and Swift Concurrency',
      'CI/CD with Fastlane, GitHub Actions and SonarQube; testing with XCTest and Swift Testing',
      'AI agents and RAGs in personal projects and @amayucas outreach',
    ],
  },
};

export function getProfileSocialLinks(): Array<{ platform: string; url: string }> {
  const links: Array<{ platform: string; url: string }> = [];

  if (profile.github) links.push({ platform: 'github', url: profile.github });
  if (profile.linkedin) links.push({ platform: 'linkedin', url: profile.linkedin });
  if (profile.twitter) links.push({ platform: 'twitter', url: profile.twitter });
  if (profile.website) links.push({ platform: 'website', url: profile.website });

  return links;
}

export function hasProfilePhoto(): boolean {
  return Boolean(profile.photo && profile.photo.length > 0);
}

export function getProfileInitials(): string {
  return profile.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}
