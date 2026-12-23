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

const badgeGroups = [
  {
    issuer: { es: 'OpenAI Academy', en: 'OpenAI Academy' },
    note: { es: '11 insignias · dic. 2026 · verificadas en Credential.net', en: '11 badges · Dec 2026 · verified on Credential.net' },
    badges: [
      ['AI Foundations', 'https://www.credential.net/27b4b376-7929-4cc7-9cd2-b1d767903bd3'],
      ['Applied AI Foundations', 'https://www.credential.net/462d4b01-99e3-4268-83e8-182edea0d29f'],
      ['Agents and Workflows', 'https://www.credential.net/2fc47793-78e9-4e89-aa54-f8fa6ac90834'],
      ['Get Started with Codex', 'https://www.credential.net/76d4212f-2246-4d4a-86d1-e4d94e1fbb07'],
      ['Scope AI Solutions', 'https://www.credential.net/b3df3c1d-9d70-4a02-9e35-52251da91cc7'],
      ['Evaluate AI Applications', 'https://www.credential.net/2da9bc14-5ce9-48ad-85cb-68c94bbd2199'],
      ['Design and Build Agentic Systems', 'https://www.credential.net/eab1e9b9-b268-4335-a990-c4a58e24b96c'],
      ['Build with Retrieval-Augmented Generation', 'https://www.credential.net/6052aea1-c5f9-4d98-9429-ef09286e19ee'],
      ['Optimize AI Application Performance', 'https://www.credential.net/5e24c271-846c-46fb-8e0d-1a3f85057191'],
      ['Apply AI at Work Pathway Completion', 'https://www.credential.net/8dabd2e1-7790-40cc-9e77-6512124d784c'],
      ['Build With AI - OpenAI API Pathway Completion', 'https://www.credential.net/2f1e1d14-7153-4d56-ab5b-6fda295858c8'],
    ],
  },
  {
    issuer: { es: 'Claude Academy (Anthropic)', en: 'Claude Academy (Anthropic)' },
    note: { es: '5 insignias · 2026', en: '5 badges · 2026' },
    badges: [
      ['Claude Code 101', 'https://academy.claude.com/badges/518434a8-0fbc-4fc3-8eeb-23c53687ba2c'],
      ['Teaching AI Fluency', 'https://academy.claude.com/badges/3e6f9db6-af39-4227-897a-96762b947719'],
      ['Claude 101', 'https://academy.claude.com/badges/c4a75400-6dbd-4088-b0eb-33ad0535f4ee'],
      ['Claude Code in action', 'https://academy.claude.com/badges/713d6cf6-f5f5-48da-8c45-568d0534a9cb'],
      ['Introduction to Claude Cowork', 'https://academy.claude.com/badges/3b6c4566-b9bc-4b0d-b95f-25c0eef71bda'],
    ],
  },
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
      {badgeGroups.map((g) => (
        <div key={g.issuer.en} className="mb-8">
          <h4 className="text-lg font-bold text-gray-900 dark:text-white">{localized(g.issuer, locale)}</h4>
          <p className="mb-3 text-sm text-gray-600 dark:text-gray-300">{localized(g.note, locale)}</p>
          <ul className="grid gap-3 sm:grid-cols-2" role="list">
            {g.badges.map(([name, href]) => (
              <li key={href} className="flex items-start gap-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                <Award className="mt-1 h-6 w-6 shrink-0 text-violet-700 dark:text-violet-300" aria-hidden="true" />
                <div>
                  <h5 className="font-semibold text-gray-900 dark:text-white">{name}</h5>
                  <a href={href} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-blue-700 dark:text-blue-300">{locale === 'es' ? 'Ver credencial' : 'View credential'} <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <h4 className="mb-3 text-lg font-bold text-gray-900 dark:text-white">{locale === 'es' ? 'BIG school, Google y Microsoft' : 'BIG school, Google and Microsoft'}</h4>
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
