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
    es: 'Senior Mobile Developer (iOS/Android) · Producto e IA aplicada',
    en: 'Senior Mobile Developer (iOS/Android) · Product & Applied AI',
  },
  photo: '/images/profile.jpg',
  email: 'amayudance@gmail.com',
  location: {
    es: 'Madrid, España',
    en: 'Madrid, Spain',
  },
  website: 'https://david-amayuelas-cv.vercel.app',
  linkedin: 'https://www.linkedin.com/in/amayuelas',
  github: 'https://github.com/amayucas',
  twitter: 'https://x.com/amayucas',
  summary: {
    es: 'Llevo más de 7 años construyendo y entregando producto. En Mi Carrefour, una app con millones de usuarios, hago de Tech Product Owner y me ocupo del descubrimiento, la gestión del backlog y las historias de usuario, la integración de SDKs y APIs y la entrega. La estabilidad de la app pasó del 50% a cerca del 99%, y hago seguimiento de adopción y retención con GA4. Fuera del trabajo desarrollo agentes de IA y RAG en proyectos propios. Abierto a posiciones de Forward Deployed Engineer, Senior Mobile Developer, Tech Product Owner, iOS Developer y Android Developer, en Madrid o en remoto desde España.',
    en: 'I have spent more than 7 years building and shipping product. At Mi Carrefour, an app used by millions of people, I work as Tech Product Owner and handle discovery, backlog management and user stories, SDK and API integration, and delivery. App stability rose from 50% to around 99%, and I track adoption and retention with GA4. Outside of work I build AI agents and RAG systems in personal projects. Open to Forward Deployed Engineer, Senior Mobile Developer, Tech Product Owner, iOS Developer, and Android Developer roles, in Madrid or remote from Spain.',
  },
  highlights: {
    es: [
      'Delivery de producto de extremo a extremo: descubrimiento, integración de SDKs y APIs, y entrega',
      'Tech Product Owner en funciones de Mi Carrefour (millones de usuarios)',
      'Apps iOS y Android con millones de usuarios activos',
      'Especialista en Swift, SwiftUI, Combine y Swift Concurrency',
      'CI/CD con Fastlane, GitHub Actions y SonarQube; testing con XCTest y Swift Testing',
      'Agentes IA y RAGs en proyectos propios y divulgación @amayucas',
    ],
    en: [
      'End-to-end product delivery: discovery, SDK and API integration, and shipping',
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
