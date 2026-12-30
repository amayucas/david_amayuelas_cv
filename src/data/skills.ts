import type { Localized } from '@/lib/localized';

export type LocalizedText = Localized<string>;

export interface Skill {
  name: string | LocalizedText;
  level: number;
  category: string;
  icon?: string;
  yearsOfExperience?: number;
}

export interface Language {
  name: string | LocalizedText;
  level: 'Native' | 'Fluent' | 'Professional' | 'Intermediate' | 'Basic';
}

export const skillCategories: string[] = ['Móvil', 'Producto', 'Lenguajes', 'Testing y Calidad', 'DevOps', 'Backend', 'Cloud', 'IA (proyectos propios)'];

export const skills: Skill[] = [
  { name: 'iOS (Swift)', level: 95, category: 'Móvil', yearsOfExperience: 6 },
  { name: 'SwiftUI', level: 90, category: 'Móvil', yearsOfExperience: 6 },
  { name: 'Combine', level: 88, category: 'Móvil', yearsOfExperience: 6 },
  { name: 'Swift Concurrency (async/await)', level: 88, category: 'Móvil' },
  { name: 'UIKit', level: 88, category: 'Móvil' },
  { name: 'Clean Architecture / MVVM / MVI', level: 90, category: 'Móvil', yearsOfExperience: 5 },
  { name: 'Android (Kotlin)', level: 85, category: 'Móvil', yearsOfExperience: 7 },
  { name: 'Jetpack Compose', level: 80, category: 'Móvil', yearsOfExperience: 3 },
  { name: 'XCFramework', level: 85, category: 'Móvil' },
  { name: 'Swift Package Manager (SPM)', level: 85, category: 'Móvil' },
  { name: 'CocoaPods', level: 80, category: 'Móvil', yearsOfExperience: 5 },

  { name: 'GA4', level: 85, category: 'Producto' },
  { name: 'KPIs', level: 85, category: 'Producto' },
  { name: { es: 'Descubrimiento', en: 'Discovery' }, level: 85, category: 'Producto' },
  { name: { es: 'Gestión del backlog', en: 'Backlog management' }, level: 85, category: 'Producto' },
  { name: { es: 'Historias de usuario', en: 'User stories' }, level: 85, category: 'Producto' },

  { name: 'Swift', level: 95, category: 'Lenguajes', yearsOfExperience: 6 },
  { name: 'Kotlin', level: 85, category: 'Lenguajes', yearsOfExperience: 7 },
  { name: 'Java', level: 80, category: 'Lenguajes', yearsOfExperience: 5 },
  { name: 'JavaScript', level: 75, category: 'Lenguajes', yearsOfExperience: 4 },
  { name: 'Python', level: 65, category: 'Lenguajes', yearsOfExperience: 3 },

  { name: 'XCTest / Swift Testing', level: 85, category: 'Testing y Calidad' },
  { name: 'Firebase Test Lab', level: 80, category: 'Testing y Calidad' },
  { name: 'SonarQube', level: 85, category: 'Testing y Calidad' },
  { name: 'Firebase', level: 80, category: 'Testing y Calidad' },

  { name: 'Fastlane', level: 88, category: 'DevOps' },
  { name: 'GitHub Actions', level: 88, category: 'DevOps' },
  { name: 'CI/CD', level: 85, category: 'DevOps', yearsOfExperience: 4 },
  { name: 'Git', level: 92, category: 'DevOps', yearsOfExperience: 8 },
  { name: 'Atlassian suite', level: 88, category: 'DevOps' },
  { name: 'Agile / Scrum', level: 88, category: 'DevOps', yearsOfExperience: 6 },

  { name: 'REST APIs', level: 92, category: 'Backend', yearsOfExperience: 7 },
  { name: 'Node.js / Express', level: 72, category: 'Backend', yearsOfExperience: 3 },
  { name: 'Django / Python', level: 68, category: 'Backend', yearsOfExperience: 2 },
  { name: 'MongoDB', level: 70, category: 'Backend', yearsOfExperience: 3 },

  { name: 'Google Cloud (GCP)', level: 72, category: 'Cloud', yearsOfExperience: 3 },

  // Personal exploration and side projects with AI: trying the latest LLMs,
  // AI agents and AI tools, with RAG and AI-powered home automation.
  // Not professional AI/ML experience in mobile apps, and not work at
  // Carrefour. No years of experience and modest levels on purpose.
  { name: 'LLMs', level: 65, category: 'IA (proyectos propios)' },
  { name: 'AI agents', level: 65, category: 'IA (proyectos propios)' },
  { name: 'RAG', level: 65, category: 'IA (proyectos propios)' },
  { name: 'AI-powered home automation', level: 65, category: 'IA (proyectos propios)' },
];

export const languages: Language[] = [
  { name: { es: 'Español', en: 'Spanish' }, level: 'Native' },
  { name: { es: 'Inglés', en: 'English' }, level: 'Professional' },
  { name: { es: 'Chino', en: 'Chinese' }, level: 'Basic' },
];

export function getSkillName(skill: Skill, locale: 'es' | 'en' = 'es'): string {
  return typeof skill.name === 'string' ? skill.name : skill.name[locale];
}

export function getSkillsByCategory(category: string): Skill[] {
  return skills.filter((skill) => skill.category === category);
}

export function getTopSkills(count: number = 6): Skill[] {
  return [...skills].sort((a, b) => b.level - a.level).slice(0, count);
}

export function getUsedCategories(): string[] {
  const categories = new Set(skills.map((skill) => skill.category));
  return skillCategories.filter((cat) => categories.has(cat));
}

export function getSkillsGroupedByCategory(): Record<string, Skill[]> {
  const grouped: Record<string, Skill[]> = {};

  skillCategories.forEach((category) => {
    const categorySkills = getSkillsByCategory(category);
    if (categorySkills.length > 0) {
      grouped[category] = categorySkills;
    }
  });

  return grouped;
}

export function getAverageSkillLevel(): number {
  if (skills.length === 0) return 0;
  const total = skills.reduce((sum, skill) => sum + skill.level, 0);
  return Math.round(total / skills.length);
}

export function getSkillProficiencyLabel(level: number): string {
  if (level >= 90) return 'Experto';
  if (level >= 70) return 'Avanzado';
  if (level >= 50) return 'Intermedio';
  if (level >= 30) return 'Básico';
  return 'Principiante';
}
