'use client';
import { Bot, BrainCircuit, Clapperboard, Home, Sparkles, Award, ArrowUpRight } from 'lucide-react';
import { Section } from '@/components/ui';
import { useLanguage } from '@/lib/LanguageContext';
import { certifications } from '@/data/education';
import { getLocalizedValue } from '@/lib/localized';
const localized=(v:string|{es:string;en:string},l:'es'|'en')=>getLocalizedValue(v,l)??'';

const knowledge = [
  { icon: Sparkles, es: ['Uso diario de IA', 'Trabajo con modelos y agentes de IA a diario; en el trabajo con Google/Gemini y a nivel personal probando los últimos LLMs y agentes.'], en: ['Daily AI use', 'I work with AI models and agents daily; Google/Gemini at work and the latest LLMs and agents in my personal projects.'] },
  { icon: Bot, es: ['Agentes y RAG', 'Proyectos propios con agentes de IA y sistemas RAG para automatizar tareas y trabajar con conocimiento propio.'], en: ['Agents and RAG', 'Personal projects with AI agents and RAG systems to automate tasks and work with my own knowledge.'] },
  { icon: Home, es: ['Domótica con IA', 'Automatización del hogar integrada con asistentes y agentes de IA.'], en: ['AI home automation', 'Home automation integrated with AI assistants and agents.'] },
  { icon: Clapperboard, es: ['Divulgación IA', 'Vídeos cortos sobre IA, agentes y noticias tech en TikTok, YouTube y X como @amayucas.'], en: ['AI content', 'Short videos on AI, agents and tech news on TikTok, YouTube and X as @amayucas.'] },
];

const verifiedProfiles = [
  { es: ['Microsoft Learn — Copilot e IA', 'Microsoft · dic. 2026 · 11 insignias y 2 trofeos en rutas de agentes con Copilot Studio y Copilot Chat'], en: ['Microsoft Learn — Copilot and AI', 'Microsoft · Dec 2026 · 11 badges and 2 trophies in Copilot Studio agent and Copilot Chat learning paths'], href: 'https://learn.microsoft.com/es-es/users/davidamayuelas-7669/?username=DAVIDAMAYUELAS-7669&section=activity' },
];

const projects = [
  { es: ['Estudio de vídeos IA', 'Flujo propio para crear vídeos verticales con escenas visuales, voz en off y subtítulos, y publicarlos en TikTok, YouTube y X.'], en: ['AI video studio', 'My own workflow to create vertical videos with visual scenes, voiceover and subtitles, published to TikTok, YouTube and X.'], href: 'https://www.tiktok.com/@amayucas' },
  { es: ['Canal @amayucas', 'Divulgación de IA y agentes en 30 segundos, sin humo.'], en: ['@amayucas channel', 'AI and agents explained in 30 seconds, no hype.'], href: 'https://www.youtube.com/@amayucas' },
  { es: ['Proyectos personales con agentes', 'Experimentación continua con agentes, RAG y automatización doméstica.'], en: ['Personal agent projects', 'Ongoing experimentation with agents, RAG and home automation.'], href: 'https://github.com/amayucas' },
];

export function AISection() {
  const { locale } = useLanguage();
  const aiCerts = certifications.filter((c) => {
    const name = localized(c.name, locale).toLowerCase();
    return name.includes(' ia') || name.startsWith('ai ') || name.includes('ai for');
  });
  return (
    <Section id="ia" title={locale === 'es' ? 'Inteligencia Artificial' : 'Artificial Intelligence'} subtitle={locale === 'es' ? 'Certificaciones, conocimientos y proyectos propios con IA. Exploración y divulgación, no experiencia profesional de IA/ML en apps móviles.' : 'AI certifications, knowledge and personal projects. Exploration and content creation, not professional AI/ML experience in mobile apps.'} className="scroll-mt-20">
      <div className="mb-8 flex items-start gap-4 rounded-2xl border border-violet-200 bg-violet-50 p-5 dark:border-violet-900 dark:bg-violet-950/40">
        <BrainCircuit className="mt-1 h-8 w-8 shrink-0 text-violet-700 dark:text-violet-300" aria-hidden="true" />
        <p className="text-sm leading-6 text-gray-700 dark:text-gray-200">{locale === 'es' ? 'Me encanta probar los últimos LLMs, agentes e IAs y convertirlos en proyectos reales: automatización, RAG, domótica y divulgación en vídeo.' : 'I love testing the latest LLMs, agents and AI tools and turning them into real projects: automation, RAG, home automation and video content.'}</p>
      </div>

      <h3 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">{locale === 'es' ? 'Conocimientos' : 'Knowledge'}</h3>
      <ul className="mb-10 grid gap-5 sm:grid-cols-2" role="list">
        {knowledge.map((k) => { const Icon = k.icon; const [title, desc] = locale === 'es' ? k.es : k.en; return (
          <li key={title} className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
            <Icon className="mb-3 h-7 w-7 text-violet-700 dark:text-violet-300" aria-hidden="true" />
            <h4 className="font-bold text-gray-900 dark:text-white">{title}</h4>
            <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">{desc}</p>
          </li>); })}
      </ul>

      <h3 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">{locale === 'es' ? 'Certificaciones de IA' : 'AI certifications'}</h3>
      <ul className="mb-10 grid gap-4 sm:grid-cols-2" role="list">
        {aiCerts.map((c) => (
          <li key={c.id} className="flex items-start gap-3 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
            <Award className="mt-1 h-6 w-6 shrink-0 text-violet-700 dark:text-violet-300" aria-hidden="true" />
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white">{localized(c.name, locale)}</h4>
              <p className="text-sm text-gray-600 dark:text-gray-300">{localized(c.issuer, locale)} · {c.date}</p>
              {c.credentialUrl && <a href={c.credentialUrl} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-blue-700 dark:text-blue-300">{locale === 'es' ? 'Ver credencial' : 'View credential'} <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></a>}
            </div>
          </li>
        ))}
        {verifiedProfiles.map((c) => { const [title, desc] = locale === 'es' ? c.es : c.en; return (
          <li key={title} className="flex items-start gap-3 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
            <Award className="mt-1 h-6 w-6 shrink-0 text-violet-700 dark:text-violet-300" aria-hidden="true" />
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white">{title}</h4>
              <p className="text-sm text-gray-600 dark:text-gray-300">{desc}</p>
              <a href={c.href} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-blue-700 dark:text-blue-300">{locale === 'es' ? 'Ver perfil' : 'View profile'} <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></a>
            </div>
          </li>); })}
      </ul>

      <h3 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">{locale === 'es' ? 'Proyectos IA' : 'AI projects'}</h3>
      <ul className="grid gap-5 sm:grid-cols-3" role="list">
        {projects.map((p) => { const [title, desc] = locale === 'es' ? p.es : p.en; return (
          <li key={title}><a href={p.href} target="_blank" rel="noopener noreferrer" className="group flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 motion-reduce:transform-none dark:border-gray-800 dark:bg-gray-900">
            <h4 className="font-bold text-gray-900 dark:text-white">{title}</h4>
            <p className="mt-2 flex-1 text-sm leading-6 text-gray-600 dark:text-gray-300">{desc}</p>
            <span className="mt-4 text-sm font-semibold text-blue-700 dark:text-blue-300">{locale === 'es' ? 'Ver' : 'View'} →</span>
          </a></li>); })}
      </ul>
    </Section>
  );
}
