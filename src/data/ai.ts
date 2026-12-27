export type LocaleText = { es: string; en: string };

export const aiKnowledge: { title: LocaleText; desc: LocaleText }[] = [
  {
    title: { es: 'Uso diario de IA', en: 'Daily AI use' },
    desc: {
      es: 'Trabajo con modelos y agentes de IA a diario; en el trabajo con Google/Gemini y a nivel personal probando los últimos LLMs y agentes.',
      en: 'I work with AI models and agents daily; Google/Gemini at work and the latest LLMs and agents in my personal projects.',
    },
  },
  {
    title: { es: 'Agentes y RAG', en: 'Agents and RAG' },
    desc: {
      es: 'Proyectos propios con agentes de IA y sistemas RAG para automatizar tareas y trabajar con conocimiento propio.',
      en: 'Personal projects with AI agents and RAG systems to automate tasks and work with my own knowledge.',
    },
  },
  {
    title: { es: 'Domótica con IA', en: 'AI home automation' },
    desc: {
      es: 'Automatización del hogar integrada con asistentes y agentes de IA.',
      en: 'Home automation integrated with AI assistants and agents.',
    },
  },
  {
    title: { es: 'Divulgación IA', en: 'AI content' },
    desc: {
      es: 'Vídeos cortos sobre IA, agentes y noticias tech en TikTok, YouTube y X como @amayucas.',
      en: 'Short videos on AI, agents and tech news on TikTok, YouTube and X as @amayucas.',
    },
  },
];

export interface AIBadgeGroup {
  id: string;
  issuer: LocaleText;
  note: LocaleText;
  badges: [string, string][];
}

export const aiBadgeGroups: AIBadgeGroup[] = [
  {
    id: 'openai',
    issuer: { es: 'OpenAI Academy', en: 'OpenAI Academy' },
    note: {
      es: '11 insignias · dic. 2026 · verificadas en Credential.net',
      en: '11 badges · Dec 2026 · verified on Credential.net',
    },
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
    id: 'anthropic',
    issuer: { es: 'Claude Academy (Anthropic)', en: 'Claude Academy (Anthropic)' },
    note: { es: '17 insignias · 2026', en: '17 badges · 2026' },
    badges: [
      ['Claude Code 101', 'https://academy.claude.com/badges/518434a8-0fbc-4fc3-8eeb-23c53687ba2c'],
      ['Teaching AI Fluency', 'https://academy.claude.com/badges/3e6f9db6-af39-4227-897a-96762b947719'],
      ['Claude 101', 'https://academy.claude.com/badges/c4a75400-6dbd-4088-b0eb-33ad0535f4ee'],
      ['Claude Code in action', 'https://academy.claude.com/badges/713d6cf6-f5f5-48da-8c45-568d0534a9cb'],
      ['Introduction to Claude Cowork', 'https://academy.claude.com/badges/3b6c4566-b9bc-4b0d-b95f-25c0eef71bda'],
      ['AI Capabilities and Limitations', 'https://academy.claude.com/dashboard'],
      ['AI Fluency for Builders', 'https://academy.claude.com/dashboard'],
      ['Give Claude the Right Context', 'https://academy.claude.com/dashboard'],
      ['Introduction to Evaluations', 'https://academy.claude.com/dashboard'],
      ['Tool Use with the Messages API', 'https://academy.claude.com/dashboard'],
      ['Claude Platform 101', 'https://academy.claude.com/dashboard'],
      ['Build an MCP Server', 'https://academy.claude.com/dashboard'],
      ['MCP Advanced Topics', 'https://academy.claude.com/dashboard'],
      ['Introduction to Model Context Protocol', 'https://academy.claude.com/dashboard'],
      ['Building with the Claude API', 'https://academy.claude.com/dashboard'],
      ['Claude on Google Cloud', 'https://academy.claude.com/dashboard'],
      ['Claude with Amazon Bedrock', 'https://academy.claude.com/dashboard'],
    ],
  },
  {
    id: 'google',
    issuer: { es: 'Google', en: 'Google' },
    note: { es: '6 certificaciones de IA · 2026 · Coursera + 4 Skill Badges Google Cloud · Credly', en: '6 AI certifications · 2026 · Coursera + 4 Google Cloud Skill Badges · Credly' },
    badges: [
      ['AI for App Building', 'https://www.coursera.org/account/accomplishments/verify/Y7ASFRT7ZGJY'],
      ['AI for Data Analysis', 'https://www.coursera.org/account/accomplishments/verify/GT2A0EX9YLUD'],
      ['AI for Content Creation', 'https://www.coursera.org/account/accomplishments/verify/O5XJLCMV9LBH'],
      ['AI for Writing and Communicating', 'https://www.coursera.org/account/accomplishments/verify/66GQZZ7WAQXX'],
      ['AI for Research and Insights', 'https://www.coursera.org/account/accomplishments/verify/1AXB8CPMT0US'],
      ['AI for Brainstorming and Planning', 'https://www.coursera.org/account/accomplishments/verify/BMENNNGIRDEP'],
      ['Build a Secure Google Cloud Network Skill Badge', 'https://www.credly.com/users/david-amayuelas-diaz/badges'],
      ['Implement Load Balancing on Compute Engine Skill Badge', 'https://www.credly.com/users/david-amayuelas-diaz/badges'],
      ['Prepare Data for ML APIs on Google Cloud Skill Badge', 'https://www.credly.com/users/david-amayuelas-diaz/badges'],
      ['Set Up an App Dev Environment on Google Cloud Skill Badge', 'https://www.credly.com/users/david-amayuelas-diaz/badges'],
    ],
  },
  {
    id: 'microsoft',
    issuer: { es: 'Microsoft Learn', en: 'Microsoft Learn' },
    note: {
      es: 'Copilot e IA · dic. 2026 · 11 insignias, 2 trofeos y GitHub Copilot Proficient (Credly)',
      en: 'Copilot and AI · Dec 2026 · 11 badges and 2 trophies in Copilot Studio agent and Copilot Chat learning paths',
    },
    badges: [
      [
        'Microsoft Learn — Copilot e IA',
        'https://learn.microsoft.com/es-es/users/davidamayuelas-7669/?username=DAVIDAMAYUELAS-7669&section=activity',
      ],
      ['Microsoft Pro Badge: GitHub Copilot - Proficient', 'https://www.credly.com/users/david-amayuelas-diaz/badges'],
    ],
  },
  {
    id: 'big-school',
    issuer: { es: 'BIG school', en: 'BIG school' },
    note: { es: 'Certificado de Desarrollo con IA · mar. 2026', en: 'AI Development Certification · Mar 2026' },
    badges: [['Certificado de Desarrollo con IA', 'https://www.linkedin.com/in/amayuelas/details/certifications/']],
  },
];

export const aiProjects: { title: LocaleText; desc: LocaleText; href: string }[] = [
  {
    title: { es: 'Estudio de vídeos IA', en: 'AI video studio' },
    desc: {
      es: 'Flujo propio para crear vídeos verticales con escenas visuales, voz en off y subtítulos, y publicarlos en TikTok, YouTube y X.',
      en: 'My own workflow to create vertical videos with visual scenes, voiceover and subtitles, published to TikTok, YouTube and X.',
    },
    href: 'https://www.tiktok.com/@amayucas',
  },
  {
    title: { es: 'Canal @amayucas', en: '@amayucas channel' },
    desc: {
      es: 'Divulgación de IA y agentes en 30 segundos, sin humo.',
      en: 'AI and agents explained in 30 seconds, no hype.',
    },
    href: 'https://www.youtube.com/@amayucas',
  },
  {
    title: { es: 'Proyectos personales con agentes', en: 'Personal agent projects' },
    desc: {
      es: 'Experimentación continua con agentes, RAG y automatización doméstica.',
      en: 'Ongoing experimentation with agents, RAG and home automation.',
    },
    href: 'https://github.com/amayucas',
  },
];
