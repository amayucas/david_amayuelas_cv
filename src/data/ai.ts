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
      es: '17 insignias · dic. 2026 · verificadas en Credential.net',
      en: '17 badges · Dec 2026 · verified on Credential.net',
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
      ['Build with AI - Codex Pathway Completion', 'https://www.credential.net/5c38a992-82bb-4aab-ad69-3bb9cf79192f'],
      ['Extend Codex Workflows', 'https://www.credential.net/f3c3889a-d257-4f0a-a53d-a7619cf5467c'],
      ['Scale Codex Across Teams and Systems', 'https://www.credential.net/e19b65a5-5ef9-4e4c-9e62-cc44644a1218'],
      ['AI Leadership', 'https://www.credential.net/bfd50534-1cab-48f3-b978-5ae51427ca77'],
      ['AI for Educators', 'https://www.credential.net/d56b0b13-d28a-476f-b50d-66343e240b46'],
      ['AI for College Students', 'https://www.credential.net/f9352c52-35c7-4718-8af8-5bf082de192c'],
    ],
  },
  {
    id: 'anthropic',
    issuer: { es: 'Claude Academy (Anthropic)', en: 'Claude Academy (Anthropic)' },
    note: { es: '24 insignias · 2026', en: '24 badges · 2026' },
    badges: [
      ['Claude Code 101', 'https://academy.claude.com/badges/518434a8-0fbc-4fc3-8eeb-23c53687ba2c'],
      ['Teaching AI Fluency', 'https://academy.claude.com/badges/3e6f9db6-af39-4227-897a-96762b947719'],
      ['Claude 101', 'https://academy.claude.com/badges/c4a75400-6dbd-4088-b0eb-33ad0535f4ee'],
      ['Claude Code in action', 'https://academy.claude.com/badges/713d6cf6-f5f5-48da-8c45-568d0534a9cb'],
      ['Introduction to Claude Cowork', 'https://academy.claude.com/badges/3b6c4566-b9bc-4b0d-b95f-25c0eef71bda'],
      ['AI Capabilities and Limitations', 'https://academy.claude.com/badges/da82f6ad-8d2f-48ee-ac9b-80990594d3be'],
      ['AI Fluency for Builders', 'https://academy.claude.com/badges/5ff3f569-37c4-45ee-8980-988a28217993'],
      ['Give Claude the Right Context', 'https://academy.claude.com/badges/30c3b06f-a531-47b9-8c47-3f31f3f1ed57'],
      ['Introduction to Evaluations', 'https://academy.claude.com/badges/cfa4668a-6a4a-4e81-925f-bc872e3b0c00'],
      ['Tool Use with the Messages API', 'https://academy.claude.com/badges/1c9925d5-fa7d-4f84-916e-61e38903369e'],
      ['Claude Platform 101', 'https://academy.claude.com/badges/2dbc7b6e-b7fd-427b-a93c-1f33c5d48e92'],
      ['Build an MCP Server', 'https://academy.claude.com/badges/9ab778a2-ee48-42b2-81ab-bfee13be4a11'],
      ['MCP Advanced Topics', 'https://academy.claude.com/badges/2dfca68c-5f59-488a-b84e-ac593f3ec0f3'],
      ['Introduction to Model Context Protocol', 'https://academy.claude.com/badges/40710e20-de9b-426a-a924-1f2698045a81'],
      ['Building with the Claude API', 'https://academy.claude.com/badges/4840540f-4874-45ef-b1d4-4a0caaa303f2'],
      ['Claude on Google Cloud', 'https://academy.claude.com/badges/6bc59996-71c3-467e-af5f-d9f7e1c1741f'],
      ['Claude with Amazon Bedrock', 'https://academy.claude.com/badges/d8e7f3ac-9b5f-4c07-a716-a69706ab8798'],
      ['Introduction to Claude Tag', 'https://academy.claude.com/badges/b5980066-d825-4d62-a46c-8924a693e9b8'],
      ['AI Fluency for creative work', 'https://academy.claude.com/badges/5af47e20-d50e-4776-9e55-5c8930f1f3fb'],
      ['AI Fluency for educators', 'https://academy.claude.com/badges/706bc468-450e-470a-b1c8-920bad0f7970'],
      ['AI Fluency for nonprofits', 'https://academy.claude.com/badges/01289fa2-5bf0-4ec8-8f15-87f5ce5a72db'],
      ['AI Fluency for small businesses', 'https://academy.claude.com/badges/9a233a20-b962-4424-9e06-1cf73aea1f29'],
      ['AI Fluency for students', 'https://academy.claude.com/badges/5a9e4891-4198-42dc-9542-5db4281beebf'],
      ['Building effective human-agent teams (beta)', 'https://academy.claude.com/badges/e5c2d683-de9e-42ac-b750-6a37fa5dce84'],
    ],
  },
  {
    id: 'grok',
    issuer: { es: 'SpaceXSI - Grok University (Accredible)', en: 'SpaceXSI - Grok University (Accredible)' },
    note: {
      es: '4 credenciales · dic. 2026 · verificadas en grokcredentials.com',
      en: '4 credentials · Dec 2026 · verified on grokcredentials.com',
    },
    badges: [
      ['Directing Agents', 'https://grokcredentials.com/1c3f61b8-1165-4569-b9e4-28fecd81681f'],
      ['Introduction to Grok Bot', 'https://grokcredentials.com/5933067d-4b31-40d2-aab5-4a7f14c831c5'],
      ['Grok Bot for Marketing', 'https://grokcredentials.com/86c7525f-a317-4033-8f24-c3015335dcd2'],
      ['Getting Started With Grok Build', 'https://grokcredentials.com/5749e431-a147-45ba-8b8b-aca679974561'],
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
      ['Build a Secure Google Cloud Network Skill Badge', 'https://www.credly.com/badges/c4a1e8d5-32f6-4f4c-82e0-8c44bd49159b'],
      ['Implement Load Balancing on Compute Engine Skill Badge', 'https://www.credly.com/badges/7fe1aac8-e825-47f4-99af-3ad091aca313'],
      ['Prepare Data for ML APIs on Google Cloud Skill Badge', 'https://www.credly.com/badges/ed102c41-917c-4c5a-a402-459dcd575a7d'],
      ['Set Up an App Dev Environment on Google Cloud Skill Badge', 'https://www.credly.com/badges/47f99a4d-dc02-4e5e-a0bf-48ca150bfcd1'],
    ],
  },
  {
    id: 'microsoft',
    issuer: { es: 'Microsoft Learn', en: 'Microsoft Learn' },
    note: {
      es: 'Copilot e IA · dic. 2026 · 11 insignias, 2 trofeos, Applied Skills de Copilot Studio y GitHub Copilot Proficient (Credly)',
      en: 'Copilot and AI · Dec 2026 · 11 badges, 2 trophies, Copilot Studio Applied Skills and GitHub Copilot Proficient (Credly)',
    },
    badges: [
      [
        'Microsoft Learn — Copilot e IA',
        'https://learn.microsoft.com/es-es/users/davidamayuelas-7669/?username=DAVIDAMAYUELAS-7669&section=activity',
      ],
      ['Microsoft Pro Badge: GitHub Copilot - Proficient', 'https://www.credly.com/badges/c5080cd9-ffa8-4088-b3ba-14deaccecb67'],
      [
        'Microsoft Applied Skills: Build an agent in Microsoft Copilot Studio',
        'https://learn.microsoft.com/api/credentials/share/en-gb/DAVIDAMAYUELAS-7669/789E18EC4E640C3E?sharingId',
      ],
    ],
  },
  {
    id: 'linkedin-learning',
    issuer: { es: 'LinkedIn Learning', en: 'LinkedIn Learning' },
    note: {
      es: '2 cursos de IA para nonprofits · 2026 · Microsoft and NetHope',
      en: '2 AI courses for nonprofits · 2026 · Microsoft and NetHope',
    },
    badges: [
      [
        'Leveraging AI in Your Nonprofit Organization by Microsoft and NetHope',
        'https://www.linkedin.com/learning/certificates/4a111b25250e10aa09fafe952cf1df4b919ef1f6c801c4443fb1f9a594df96e0',
      ],
      [
        'Leveraging AI in Your Nonprofit Role by Microsoft and NetHope',
        'https://www.linkedin.com/learning/certificates/4c8f5a7ea7cf2c2d3d979ad75edce52e69dc2a5c2a920c1eae29ff775605f627',
      ],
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
      es: 'Implementación educativa en Python de orquestación, RAG, memoria y herramientas, sin frameworks de agentes.',
      en: 'Educational Python implementation of orchestration, RAG, memory and tools, without agent frameworks.',
    },
    href: '/portfolio/agents-from-scratch',
  },
];
