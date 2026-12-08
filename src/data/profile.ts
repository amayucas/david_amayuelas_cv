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
    es: 'Senior iOS & Mobile Developer',
    en: 'Senior iOS & Mobile Developer',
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
    es: 'Senior iOS & Mobile Developer con más de 7 años de experiencia construyendo apps nativas para millones de usuarios. Especializado en Swift 6, SwiftUI, Combine y Swift Concurrency, con 6 años de experiencia en producción en estas tecnologías, arquitectura MVVM/MVI y automatización de CI/CD. Actualmente en Carrefour España, donde trabajo principalmente en Swift y SwiftUI en la app Mi Carrefour.',
    en: 'Senior iOS & Mobile Developer with 7+ years of experience building native apps for millions of users. Specialised in Swift 6, SwiftUI, Combine and Swift Concurrency, with 6 years of production experience in these technologies, MVVM/MVI architecture and CI/CD automation. Currently at Carrefour Spain, working primarily in Swift and SwiftUI on the Mi Carrefour app.',
  },
  highlights: {
    es: [
      'Senior Mobile Developer en Carrefour España',
      'Apps iOS y Android con millones de usuarios activos',
      'Especialista en Swift, SwiftUI, Combine y Swift Concurrency',
      'CI/CD con Fastlane, GitHub Actions y SonarQube; testing con XCTest y Swift Testing',
    ],
    en: [
      'Senior Mobile Developer at Carrefour Spain',
      'iOS and Android apps with millions of active users',
      'Specialist in Swift, SwiftUI, Combine and Swift Concurrency',
      'CI/CD with Fastlane, GitHub Actions and SonarQube; testing with XCTest and Swift Testing',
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
