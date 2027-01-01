import type { Localized } from '@/lib/localized';

export type LocalizedText = Localized<string>;
export type LocalizedTextList = Localized<string[]>;

export interface Education {
  id: string;
  degree: string | LocalizedText;
  field: string | LocalizedText;
  school: string | LocalizedText;
  schoolLogo?: string;
  location: string | LocalizedText;
  startYear: number;
  endYear: number;
  gpa?: string;
  honors?: string[] | LocalizedTextList;
  relevantCourses?: string[] | LocalizedTextList;
  description?: string | LocalizedText;
}

export interface Certification {
  id: string;
  name: string | LocalizedText;
  issuer: string | LocalizedText;
  issuerLogo?: string;
  date: string;
  expirationDate?: string;
  credentialId?: string;
  credentialUrl?: string;
  featured?: boolean;
}

export interface Award {
  id: string;
  title: string | LocalizedText;
  issuer: string | LocalizedText;
  date: string;
  description?: string | LocalizedText;
}

export const education: Education[] = [
  {
    id: 'edu-1',
    degree: {
      es: 'Grado en Ingeniería del Software',
      en: 'Bachelor’s Degree in Software Engineering',
    },
    field: {
      es: '',
      en: '',
    },
    school: {
      es: 'Universidad Politécnica de Madrid',
      en: 'Technical University of Madrid',
    },
    schoolLogo: '/logos/upm.png',
    location: {
      es: 'Madrid, España',
      en: 'Madrid, Spain',
    },
    description: {
      es: 'Asociación de estudiantes-Nostromus',
      en: 'Student association - Nostromus',
    },
    startYear: 2015,
    endYear: 2020,
    relevantCourses: {
      es: [
        'Programación Orientada a Objetos',
        'Sistemas Operativos',
        'Redes de Computadores',
        'Ingeniería del Software',
        'Bases de Datos',
      ],
      en: [
        'Object-Oriented Programming',
        'Operating Systems',
        'Computer Networks',
        'Software Engineering',
        'Databases',
      ],
    },
  },
  {
    id: 'edu-2',
    degree: {
      es: 'Becario',
      en: 'Scholar',
    },
    field: {
      es: 'Ingeniería de Software',
      en: 'Software Engineering',
    },
    school: {
      es: 'Tongji University',
      en: 'Tongji University',
    },
    schoolLogo: '/logos/tongji.svg',
    location: {
      es: 'Shanghai, China',
      en: 'Shanghai, China',
    },
    startYear: 2018,
    endYear: 2019,
    description: {
      es: 'Beca de un semestre en la Tongji University.',
      en: 'One-semester scholarship at Tongji University.',
    },
  },
];

export const certifications: Certification[] = [
  {
    id: 'cert-1',
    featured: true,
    name: {
      es: 'Certificado de Desarrollo con IA',
      en: 'AI Development Certification',
    },
    issuer: { es: 'BIG school', en: 'BIG school' },
    date: '2026-03',
  },
  {
    id: 'cert-2',
    name: { es: 'Open Water Diver', en: 'Open Water Diver' },
    issuer: { es: 'PADI', en: 'PADI' },
    date: '2025-05',
  },
  {
    id: 'cert-3',
    featured: true,
    name: {
      es: 'Google Cloud Fundamentals: Core Infrastructure en Español',
      en: 'Google Cloud Fundamentals: Core Infrastructure',
    },
    issuer: { es: 'Coursera', en: 'Coursera' },
    date: '2022-11',
    credentialId: '44LW6DYXEGKG',
    credentialUrl: 'https://www.coursera.org/account/accomplishments/verify/44LW6DYXEGKG',
  },
  {
    id: 'cert-4',
    featured: true,
    name: {
      es: 'Preparing for Your Professional Cloud Security Engineer Journey',
      en: 'Preparing for Your Professional Cloud Security Engineer Journey',
    },
    issuer: { es: 'Coursera', en: 'Coursera' },
    date: '2022-11',
    credentialId: 'C2M4U67L7C4V',
    credentialUrl: 'https://www.coursera.org/account/accomplishments/verify/C2M4U67L7C4V',
  },
  {
    id: 'cert-5',
    name: { es: 'Piloto de RPAS', en: 'RPAS Pilot' },
    issuer: {
      es: 'EASA - European Union Aviation Safety Agency',
      en: 'EASA - European Union Aviation Safety Agency',
    },
    date: '2020-12',
  },
  {
    id: 'cert-6',
    name: { es: 'Django + Python & REST', en: 'Django + Python & REST' },
    issuer: { es: 'KeepCoding®', en: 'KeepCoding®' },
    date: '2018-12',
    credentialId: 'cert_k5spg8s3',
  },
  {
    id: 'cert-7',
    featured: true,
    name: { es: 'Advanced Kotlin', en: 'Advanced Kotlin' },
    issuer: { es: 'KeepCoding®', en: 'KeepCoding®' },
    date: '2018-07',
    credentialId: 'cert_h1j7pz6w',
  },
  {
    id: 'cert-8',
    name: {
      es: 'JavaScript + Node.js + Express + MongoDB',
      en: 'JavaScript + Node.js + Express + MongoDB',
    },
    issuer: { es: 'KeepCoding®', en: 'KeepCoding®' },
    date: '2018-01',
    credentialId: 'cert_2j3cpjkx',
  },
  {
    id: 'cert-9',
    featured: true,
    name: { es: 'Mobile Apps', en: 'Mobile Apps' },
    issuer: { es: 'Actívate con Google', en: 'Actívate con Google' },
    date: '2017-02',
  },
  {
    id: 'cert-10',
    name: {
      es: 'Certificación B2 en Lengua Inglesa',
      en: 'B2 English Language Certification',
    },
    issuer: { es: 'TOEIC® Program', en: 'TOEIC® Program' },
    date: '2016-11',
    expirationDate: '2018-11',
  },
  {
    id: 'cert-11',
    featured: true,
    name: { es: 'AI for App Building', en: 'AI for App Building' },
    issuer: { es: 'Google', en: 'Google' },
    date: '2026-06',
    credentialId: 'Y7ASFRT7ZGJY',
    credentialUrl: 'https://www.coursera.org/account/accomplishments/verify/Y7ASFRT7ZGJY',
  },
  {
    id: 'cert-12',
    name: { es: 'AI for Data Analysis', en: 'AI for Data Analysis' },
    issuer: { es: 'Google', en: 'Google' },
    date: '2026-06',
    credentialId: 'GT2A0EX9YLUD',
    credentialUrl: 'https://www.coursera.org/account/accomplishments/verify/GT2A0EX9YLUD',
  },
  {
    id: 'cert-13',
    name: { es: 'AI for Content Creation', en: 'AI for Content Creation' },
    issuer: { es: 'Google', en: 'Google' },
    date: '2026-06',
    credentialId: 'O5XJLCMV9LBH',
    credentialUrl: 'https://www.coursera.org/account/accomplishments/verify/O5XJLCMV9LBH',
  },
  {
    id: 'cert-14',
    name: {
      es: 'AI for Writing and Communicating',
      en: 'AI for Writing and Communicating',
    },
    issuer: { es: 'Google', en: 'Google' },
    date: '2026-06',
    credentialId: '66GQZZ7WAQXX',
    credentialUrl: 'https://www.coursera.org/account/accomplishments/verify/66GQZZ7WAQXX',
  },
  {
    id: 'cert-15',
    name: { es: 'AI for Research and Insights', en: 'AI for Research and Insights' },
    issuer: { es: 'Google', en: 'Google' },
    date: '2026-06',
    credentialId: '1AXB8CPMT0US',
    credentialUrl: 'https://www.coursera.org/account/accomplishments/verify/1AXB8CPMT0US',
  },
  {
    id: 'cert-16',
    name: {
      es: 'AI for Brainstorming and Planning',
      en: 'AI for Brainstorming and Planning',
    },
    issuer: { es: 'Google', en: 'Google' },
    date: '2026-06',
    credentialId: 'BMENNNGIRDEP',
    credentialUrl: 'https://www.coursera.org/account/accomplishments/verify/BMENNNGIRDEP',
  },
  {
    id: 'cert-17',
    name: { es: 'AI Foundations', en: 'AI Foundations' },
    issuer: { es: 'OpenAI Academy', en: 'OpenAI Academy' },
    date: '2026-12',
    credentialUrl: 'https://www.credential.net/27b4b376-7929-4cc7-9cd2-b1d767903bd3',
  },
  {
    id: 'cert-18',
    name: { es: 'Applied AI Foundations', en: 'Applied AI Foundations' },
    issuer: { es: 'OpenAI Academy', en: 'OpenAI Academy' },
    date: '2026-12',
    credentialUrl: 'https://www.credential.net/462d4b01-99e3-4268-83e8-182edea0d29f',
  },
  {
    id: 'cert-19', featured: true,
    name: { es: 'Agents and Workflows', en: 'Agents and Workflows' },
    issuer: { es: 'OpenAI Academy', en: 'OpenAI Academy' },
    date: '2026-12',
    credentialUrl: 'https://www.credential.net/2fc47793-78e9-4e89-aa54-f8fa6ac90834',
  },
  {
    id: 'cert-20',
    name: { es: 'Get Started with Codex', en: 'Get Started with Codex' },
    issuer: { es: 'OpenAI Academy', en: 'OpenAI Academy' },
    date: '2026-12',
    credentialUrl: 'https://www.credential.net/76d4212f-2246-4d4a-86d1-e4d94e1fbb07',
  },
  {
    id: 'cert-21',
    name: { es: 'Scope AI Solutions', en: 'Scope AI Solutions' },
    issuer: { es: 'OpenAI Academy', en: 'OpenAI Academy' },
    date: '2026-12',
    credentialUrl: 'https://www.credential.net/b3df3c1d-9d70-4a02-9e35-52251da91cc7',
  },
  {
    id: 'cert-22',
    name: { es: 'Evaluate AI Applications', en: 'Evaluate AI Applications' },
    issuer: { es: 'OpenAI Academy', en: 'OpenAI Academy' },
    date: '2026-12',
    credentialUrl: 'https://www.credential.net/2da9bc14-5ce9-48ad-85cb-68c94bbd2199',
  },
  {
    id: 'cert-23', featured: true,
    name: { es: 'Design and Build Agentic Systems', en: 'Design and Build Agentic Systems' },
    issuer: { es: 'OpenAI Academy', en: 'OpenAI Academy' },
    date: '2026-12',
    credentialUrl: 'https://www.credential.net/eab1e9b9-b268-4335-a990-c4a58e24b96c',
  },
  {
    id: 'cert-24',
    name: { es: 'Build with Retrieval-Augmented Generation', en: 'Build with Retrieval-Augmented Generation' },
    issuer: { es: 'OpenAI Academy', en: 'OpenAI Academy' },
    date: '2026-12',
    credentialUrl: 'https://www.credential.net/6052aea1-c5f9-4d98-9429-ef09286e19ee',
  },
  {
    id: 'cert-25',
    name: { es: 'Optimize AI Application Performance', en: 'Optimize AI Application Performance' },
    issuer: { es: 'OpenAI Academy', en: 'OpenAI Academy' },
    date: '2026-12',
    credentialUrl: 'https://www.credential.net/5e24c271-846c-46fb-8e0d-1a3f85057191',
  },
  {
    id: 'cert-26',
    name: { es: 'Apply AI at Work Pathway Completion', en: 'Apply AI at Work Pathway Completion' },
    issuer: { es: 'OpenAI Academy', en: 'OpenAI Academy' },
    date: '2026-12',
    credentialUrl: 'https://www.credential.net/8dabd2e1-7790-40cc-9e77-6512124d784c',
  },
  {
    id: 'cert-27',
    name: { es: 'Build With AI - OpenAI API Pathway Completion', en: 'Build With AI - OpenAI API Pathway Completion' },
    issuer: { es: 'OpenAI Academy', en: 'OpenAI Academy' },
    date: '2026-12',
    credentialUrl: 'https://www.credential.net/2f1e1d14-7153-4d56-ab5b-6fda295858c8',
  },
  {
    id: 'cert-28', featured: true,
    name: { es: 'Claude Code 101', en: 'Claude Code 101' },
    issuer: { es: 'Claude Academy (Anthropic)', en: 'Claude Academy (Anthropic)' },
    date: '2026-12',
    credentialUrl: 'https://academy.claude.com/badges/518434a8-0fbc-4fc3-8eeb-23c53687ba2c',
  },
  {
    id: 'cert-29',
    name: { es: 'Teaching AI Fluency', en: 'Teaching AI Fluency' },
    issuer: { es: 'Claude Academy (Anthropic)', en: 'Claude Academy (Anthropic)' },
    date: '2026-12',
    credentialUrl: 'https://academy.claude.com/badges/3e6f9db6-af39-4227-897a-96762b947719',
  },
  {
    id: 'cert-30',
    name: { es: 'Claude 101', en: 'Claude 101' },
    issuer: { es: 'Claude Academy (Anthropic)', en: 'Claude Academy (Anthropic)' },
    date: '2026-12',
    credentialUrl: 'https://academy.claude.com/badges/c4a75400-6dbd-4088-b0eb-33ad0535f4ee',
  },
  {
    id: 'cert-31',
    name: { es: 'Claude Code in action', en: 'Claude Code in action' },
    issuer: { es: 'Claude Academy (Anthropic)', en: 'Claude Academy (Anthropic)' },
    date: '2026-04',
    credentialUrl: 'https://academy.claude.com/badges/713d6cf6-f5f5-48da-8c45-568d0534a9cb',
  },
  {
    id: 'cert-32',
    name: { es: 'Introduction to Claude Cowork', en: 'Introduction to Claude Cowork' },
    issuer: { es: 'Claude Academy (Anthropic)', en: 'Claude Academy (Anthropic)' },
    date: '2026-04',
    credentialUrl: 'https://academy.claude.com/badges/3b6c4566-b9bc-4b0d-b95f-25c0eef71bda',
  },
  {
    id: 'cert-33',
    name: { es: 'AI Capabilities and Limitations', en: 'AI Capabilities and Limitations' },
    issuer: { es: 'Claude Academy (Anthropic)', en: 'Claude Academy (Anthropic)' },
    date: '2026-12',
    credentialUrl: 'https://academy.claude.com/badges/da82f6ad-8d2f-48ee-ac9b-80990594d3be',
  },
  {
    id: 'cert-34',
    name: { es: 'AI Fluency for Builders', en: 'AI Fluency for Builders' },
    issuer: { es: 'Claude Academy (Anthropic)', en: 'Claude Academy (Anthropic)' },
    date: '2026-12',
    credentialUrl: 'https://academy.claude.com/badges/5ff3f569-37c4-45ee-8980-988a28217993',
  },
  {
    id: 'cert-35',
    name: { es: 'Give Claude the Right Context', en: 'Give Claude the Right Context' },
    issuer: { es: 'Claude Academy (Anthropic)', en: 'Claude Academy (Anthropic)' },
    date: '2026-12',
    credentialUrl: 'https://academy.claude.com/badges/30c3b06f-a531-47b9-8c47-3f31f3f1ed57',
  },
  {
    id: 'cert-36',
    name: { es: 'Introduction to Evaluations', en: 'Introduction to Evaluations' },
    issuer: { es: 'Claude Academy (Anthropic)', en: 'Claude Academy (Anthropic)' },
    date: '2026-12',
    credentialUrl: 'https://academy.claude.com/badges/cfa4668a-6a4a-4e81-925f-bc872e3b0c00',
  },
  {
    id: 'cert-37',
    name: { es: 'Tool Use with the Messages API', en: 'Tool Use with the Messages API' },
    issuer: { es: 'Claude Academy (Anthropic)', en: 'Claude Academy (Anthropic)' },
    date: '2026-12',
    credentialUrl: 'https://academy.claude.com/badges/1c9925d5-fa7d-4f84-916e-61e38903369e',
  },
  {
    id: 'cert-38',
    name: { es: 'Claude Platform 101', en: 'Claude Platform 101' },
    issuer: { es: 'Claude Academy (Anthropic)', en: 'Claude Academy (Anthropic)' },
    date: '2026-12',
    credentialUrl: 'https://academy.claude.com/badges/2dbc7b6e-b7fd-427b-a93c-1f33c5d48e92',
  },
  {
    id: 'cert-39',
    name: { es: 'Build an MCP Server', en: 'Build an MCP Server' },
    issuer: { es: 'Claude Academy (Anthropic)', en: 'Claude Academy (Anthropic)' },
    date: '2026-12',
    credentialUrl: 'https://academy.claude.com/badges/9ab778a2-ee48-42b2-81ab-bfee13be4a11',
  },
  {
    id: 'cert-40',
    name: { es: 'MCP Advanced Topics', en: 'MCP Advanced Topics' },
    issuer: { es: 'Claude Academy (Anthropic)', en: 'Claude Academy (Anthropic)' },
    date: '2026-12',
    credentialUrl: 'https://academy.claude.com/badges/2dfca68c-5f59-488a-b84e-ac593f3ec0f3',
  },
  {
    id: 'cert-41',
    name: { es: 'Introduction to Model Context Protocol', en: 'Introduction to Model Context Protocol' },
    issuer: { es: 'Claude Academy (Anthropic)', en: 'Claude Academy (Anthropic)' },
    date: '2026-12',
    credentialUrl: 'https://academy.claude.com/badges/40710e20-de9b-426a-a924-1f2698045a81',
  },
  {
    id: 'cert-42',
    name: { es: 'Building with the Claude API', en: 'Building with the Claude API' },
    issuer: { es: 'Claude Academy (Anthropic)', en: 'Claude Academy (Anthropic)' },
    date: '2026-12',
    credentialUrl: 'https://academy.claude.com/badges/4840540f-4874-45ef-b1d4-4a0caaa303f2',
  },
  {
    id: 'cert-43',
    name: { es: 'Claude on Google Cloud', en: 'Claude on Google Cloud' },
    issuer: { es: 'Claude Academy (Anthropic)', en: 'Claude Academy (Anthropic)' },
    date: '2026-12',
    credentialUrl: 'https://academy.claude.com/badges/6bc59996-71c3-467e-af5f-d9f7e1c1741f',
  },
  {
    id: 'cert-44',
    name: { es: 'Claude with Amazon Bedrock', en: 'Claude with Amazon Bedrock' },
    issuer: { es: 'Claude Academy (Anthropic)', en: 'Claude Academy (Anthropic)' },
    date: '2026-12',
    credentialUrl: 'https://academy.claude.com/badges/d8e7f3ac-9b5f-4c07-a716-a69706ab8798',
  },
  {
    id: 'cert-45',
    name: { es: 'Build a Secure Google Cloud Network Skill Badge', en: 'Build a Secure Google Cloud Network Skill Badge' },
    issuer: { es: 'Google Cloud (Credly)', en: 'Google Cloud (Credly)' },
    date: '2026-12',
    credentialUrl: 'https://www.credly.com/badges/c4a1e8d5-32f6-4f4c-82e0-8c44bd49159b',
  },
  {
    id: 'cert-46',
    name: { es: 'Implement Load Balancing on Compute Engine Skill Badge', en: 'Implement Load Balancing on Compute Engine Skill Badge' },
    issuer: { es: 'Google Cloud (Credly)', en: 'Google Cloud (Credly)' },
    date: '2026-12',
    credentialUrl: 'https://www.credly.com/badges/7fe1aac8-e825-47f4-99af-3ad091aca313',
  },
  {
    id: 'cert-47',
    name: { es: 'Prepare Data for ML APIs on Google Cloud Skill Badge', en: 'Prepare Data for ML APIs on Google Cloud Skill Badge' },
    issuer: { es: 'Google Cloud (Credly)', en: 'Google Cloud (Credly)' },
    date: '2026-12',
    credentialUrl: 'https://www.credly.com/badges/ed102c41-917c-4c5a-a402-459dcd575a7d',
  },
  {
    id: 'cert-48',
    name: { es: 'Set Up an App Dev Environment on Google Cloud Skill Badge', en: 'Set Up an App Dev Environment on Google Cloud Skill Badge' },
    issuer: { es: 'Google Cloud (Credly)', en: 'Google Cloud (Credly)' },
    date: '2026-12',
    credentialUrl: 'https://www.credly.com/badges/47f99a4d-dc02-4e5e-a0bf-48ca150bfcd1',
  },
  {
    id: 'cert-49',
    name: { es: 'Microsoft Pro Badge: GitHub Copilot - Proficient', en: 'Microsoft Pro Badge: GitHub Copilot - Proficient' },
    issuer: { es: 'Microsoft (Credly)', en: 'Microsoft (Credly)' },
    date: '2026-12',
    credentialUrl: 'https://www.credly.com/badges/c5080cd9-ffa8-4088-b3ba-14deaccecb67',
    expirationDate: '2027-05',
  },
  {
    id: 'cert-50',
    featured: true,
    name: { es: 'Directing Agents', en: 'Directing Agents' },
    issuer: { es: 'SpaceXSI - Grok University (Accredible)', en: 'SpaceXSI - Grok University (Accredible)' },
    date: '2026-12',
    credentialId: '1c3f61b8-1165-4569-b9e4-28fecd81681f',
    credentialUrl: 'https://grokcredentials.com/1c3f61b8-1165-4569-b9e4-28fecd81681f',
  },
  {
    id: 'cert-51',
    name: { es: 'Introduction to Grok Bot', en: 'Introduction to Grok Bot' },
    issuer: { es: 'SpaceXSI - Grok University (Accredible)', en: 'SpaceXSI - Grok University (Accredible)' },
    date: '2026-12',
    credentialId: '5933067d-4b31-40d2-aab5-4a7f14c831c5',
    credentialUrl: 'https://grokcredentials.com/5933067d-4b31-40d2-aab5-4a7f14c831c5',
  },
  {
    id: 'cert-52',
    name: { es: 'Grok Bot for Marketing', en: 'Grok Bot for Marketing' },
    issuer: { es: 'SpaceXSI - Grok University (Accredible)', en: 'SpaceXSI - Grok University (Accredible)' },
    date: '2026-12',
    credentialId: '86c7525f-a317-4033-8f24-c3015335dcd2',
    credentialUrl: 'https://grokcredentials.com/86c7525f-a317-4033-8f24-c3015335dcd2',
  },
  {
    id: 'cert-53',
    name: { es: 'Introduction to Claude Tag', en: 'Introduction to Claude Tag' },
    issuer: { es: 'Claude Academy (Anthropic)', en: 'Claude Academy (Anthropic)' },
    date: '2026-12',
    credentialId: 'b5980066-d825-4d62-a46c-8924a693e9b8',
    credentialUrl: 'https://academy.claude.com/badges/b5980066-d825-4d62-a46c-8924a693e9b8',
  },
  {
    id: 'cert-54',
    name: { es: 'AI Fluency for creative work', en: 'AI Fluency for creative work' },
    issuer: { es: 'Claude Academy (Anthropic)', en: 'Claude Academy (Anthropic)' },
    date: '2026-12',
    credentialId: '5af47e20-d50e-4776-9e55-5c8930f1f3fb',
    credentialUrl: 'https://academy.claude.com/badges/5af47e20-d50e-4776-9e55-5c8930f1f3fb',
  },
  {
    id: 'cert-55',
    name: { es: 'AI Fluency for educators', en: 'AI Fluency for educators' },
    issuer: { es: 'Claude Academy (Anthropic)', en: 'Claude Academy (Anthropic)' },
    date: '2026-12',
    credentialId: '706bc468-450e-470a-b1c8-920bad0f7970',
    credentialUrl: 'https://academy.claude.com/badges/706bc468-450e-470a-b1c8-920bad0f7970',
  },
  {
    id: 'cert-56',
    name: { es: 'AI Fluency for nonprofits', en: 'AI Fluency for nonprofits' },
    issuer: { es: 'Claude Academy (Anthropic)', en: 'Claude Academy (Anthropic)' },
    date: '2026-12',
    credentialId: '01289fa2-5bf0-4ec8-8f15-87f5ce5a72db',
    credentialUrl: 'https://academy.claude.com/badges/01289fa2-5bf0-4ec8-8f15-87f5ce5a72db',
  },
  {
    id: 'cert-57',
    name: { es: 'Build with AI - Codex Pathway Completion', en: 'Build with AI - Codex Pathway Completion' },
    issuer: { es: 'OpenAI Academy', en: 'OpenAI Academy' },
    date: '2026-12',
    credentialId: '5c38a992-82bb-4aab-ad69-3bb9cf79192f',
    credentialUrl: 'https://www.credential.net/5c38a992-82bb-4aab-ad69-3bb9cf79192f',
  },
  {
    id: 'cert-58',
    name: { es: 'Extend Codex Workflows', en: 'Extend Codex Workflows' },
    issuer: { es: 'OpenAI Academy', en: 'OpenAI Academy' },
    date: '2026-12',
    credentialId: 'f3c3889a-d257-4f0a-a53d-a7619cf5467c',
    credentialUrl: 'https://www.credential.net/f3c3889a-d257-4f0a-a53d-a7619cf5467c',
  },
  {
    id: 'cert-59',
    name: { es: 'Scale Codex Across Teams and Systems', en: 'Scale Codex Across Teams and Systems' },
    issuer: { es: 'OpenAI Academy', en: 'OpenAI Academy' },
    date: '2026-12',
    credentialId: 'e19b65a5-5ef9-4e4c-9e62-cc44644a1218',
    credentialUrl: 'https://www.credential.net/e19b65a5-5ef9-4e4c-9e62-cc44644a1218',
  },
  {
    id: 'cert-60',
    name: { es: 'AI Leadership', en: 'AI Leadership' },
    issuer: { es: 'OpenAI Academy', en: 'OpenAI Academy' },
    date: '2026-12',
    credentialId: 'bfd50534-1cab-48f3-b978-5ae51427ca77',
    credentialUrl: 'https://www.credential.net/bfd50534-1cab-48f3-b978-5ae51427ca77',
  },
  {
    id: 'cert-61',
    name: { es: 'AI for Educators', en: 'AI for Educators' },
    issuer: { es: 'OpenAI Academy', en: 'OpenAI Academy' },
    date: '2026-12',
    credentialId: 'd56b0b13-d28a-476f-b50d-66343e240b46',
    credentialUrl: 'https://www.credential.net/d56b0b13-d28a-476f-b50d-66343e240b46',
  },
  {
    id: 'cert-62',
    name: { es: 'AI for College Students', en: 'AI for College Students' },
    issuer: { es: 'OpenAI Academy', en: 'OpenAI Academy' },
    date: '2026-12',
    credentialId: 'f9352c52-35c7-4718-8af8-5bf082de192c',
    credentialUrl: 'https://www.credential.net/f9352c52-35c7-4718-8af8-5bf082de192c',
  },
  {
    id: 'cert-63',
    name: { es: 'Getting Started With Grok Build', en: 'Getting Started With Grok Build' },
    issuer: { es: 'SpaceXSI - Grok University (Accredible)', en: 'SpaceXSI - Grok University (Accredible)' },
    date: '2026-12',
    credentialId: '5749e431-a147-45ba-8b8b-aca679974561',
    credentialUrl: 'https://grokcredentials.com/5749e431-a147-45ba-8b8b-aca679974561',
  },
  {
    id: 'cert-64',
    name: { es: 'AI Fluency for small businesses', en: 'AI Fluency for small businesses' },
    issuer: { es: 'Claude Academy (Anthropic)', en: 'Claude Academy (Anthropic)' },
    date: '2026-12',
    credentialId: '9a233a20-b962-4424-9e06-1cf73aea1f29',
    credentialUrl: 'https://academy.claude.com/badges/9a233a20-b962-4424-9e06-1cf73aea1f29',
  },
  {
    id: 'cert-65',
    name: { es: 'AI Fluency for students', en: 'AI Fluency for students' },
    issuer: { es: 'Claude Academy (Anthropic)', en: 'Claude Academy (Anthropic)' },
    date: '2026-12',
    credentialId: '5a9e4891-4198-42dc-9542-5db4281beebf',
    credentialUrl: 'https://academy.claude.com/badges/5a9e4891-4198-42dc-9542-5db4281beebf',
  },
  {
    id: 'cert-66',
    name: { es: 'Building effective human-agent teams (beta)', en: 'Building effective human-agent teams (beta)' },
    issuer: { es: 'Claude Academy (Anthropic)', en: 'Claude Academy (Anthropic)' },
    date: '2026-12',
    credentialId: 'e5c2d683-de9e-42ac-b750-6a37fa5dce84',
    credentialUrl: 'https://academy.claude.com/badges/e5c2d683-de9e-42ac-b750-6a37fa5dce84',
  },
  {
    id: 'cert-67',
    name: {
      es: 'Microsoft Applied Skills: Build an agent in Microsoft Copilot Studio',
      en: 'Microsoft Applied Skills: Build an agent in Microsoft Copilot Studio',
    },
    issuer: { es: 'Microsoft', en: 'Microsoft' },
    date: '2026-12',
    credentialId: '789E18EC4E640C3E',
    credentialUrl: 'https://learn.microsoft.com/api/credentials/share/en-gb/DAVIDAMAYUELAS-7669/789E18EC4E640C3E?sharingId',
  },
  {
    id: 'cert-68',
    name: {
      es: 'Gestión de proyectos con Microsoft 365',
      en: 'Gestión de proyectos con Microsoft 365',
    },
    issuer: { es: 'LinkedIn Learning', en: 'LinkedIn Learning' },
    date: '2026-10',
    credentialUrl: 'https://www.linkedin.com/learning/certificates/61fc0b5b402820aa25679a0f106e3e0a7a7154fa5e47a87820cd36c223b6703c',
  },
  {
    id: 'cert-69',
    name: { es: 'Dev Challenge', en: 'Dev Challenge' },
    issuer: { es: 'Samsung Innovation Campus', en: 'Samsung Innovation Campus' },
    date: '2026-10',
    credentialId: '9acee1ef-8689-4ba3-91a1-b2e37831430c',
    credentialUrl: 'https://credsverse.com/credentials/9acee1ef-8689-4ba3-91a1-b2e37831430c',
  },
  {
    id: 'cert-70',
    name: {
      es: 'Leveraging AI in Your Nonprofit Organization by Microsoft and NetHope',
      en: 'Leveraging AI in Your Nonprofit Organization by Microsoft and NetHope',
    },
    issuer: { es: 'LinkedIn Learning', en: 'LinkedIn Learning' },
    date: '2026-10',
    credentialUrl: 'https://www.linkedin.com/learning/certificates/4a111b25250e10aa09fafe952cf1df4b919ef1f6c801c4443fb1f9a594df96e0',
  },
  {
    id: 'cert-71',
    name: {
      es: 'Leveraging AI in Your Nonprofit Role by Microsoft and NetHope',
      en: 'Leveraging AI in Your Nonprofit Role by Microsoft and NetHope',
    },
    issuer: { es: 'LinkedIn Learning', en: 'LinkedIn Learning' },
    date: '2026-09',
    credentialUrl: 'https://www.linkedin.com/learning/certificates/4c8f5a7ea7cf2c2d3d979ad75edce52e69dc2a5c2a920c1eae29ff775605f627',
  },
];

export const awards: Award[] = [];

/** Grouped certification copy used by the downloadable CV PDFs and the print page. */
export const printCertificationGroups: Array<{
  title: LocalizedText;
  body: LocalizedText;
}> = [
  {
    title: { es: 'Móvil y desarrollo', en: 'Mobile and development' },
    body: {
      es: 'Advanced Kotlin (KeepCoding, 2018); Mobile Apps (Actívate con Google, 2017); Django + Python & REST (KeepCoding, 2018); JavaScript + Node.js + Express + MongoDB (KeepCoding, 2018); Microsoft Pro Badge: GitHub Copilot – Proficient (2026); Microsoft Applied Skills: Build an agent in Microsoft Copilot Studio (2026); Gestión de proyectos con Microsoft 365 (LinkedIn Learning, 2026); Dev Challenge (Samsung Innovation Campus, 2026).',
      en: 'Advanced Kotlin (KeepCoding, 2018); Mobile Apps (Actívate con Google, 2017); Django + Python & REST (KeepCoding, 2018); JavaScript + Node.js + Express + MongoDB (KeepCoding, 2018); Microsoft Pro Badge: GitHub Copilot – Proficient (2026); Microsoft Applied Skills: Build an agent in Microsoft Copilot Studio (2026); Gestión de proyectos con Microsoft 365 (LinkedIn Learning, 2026); Dev Challenge (Samsung Innovation Campus, 2026).',
    },
  },
  {
    title: { es: 'Cloud', en: 'Cloud' },
    body: {
      es: 'Google Cloud Fundamentals: Core Infrastructure (Coursera, 2022); Preparing for Your Professional Cloud Security Engineer Journey (Coursera, 2022); skill badges de Google Cloud en Credly: red segura, balanceo de carga, datos para APIs de ML y entorno de desarrollo de apps (2026).',
      en: 'Google Cloud Fundamentals: Core Infrastructure (Coursera, 2022); Preparing for Your Professional Cloud Security Engineer Journey (Coursera, 2022); Google Cloud Credly skill badges: secure network, load balancing, data for ML APIs and app development environment (2026).',
    },
  },
  {
    title: { es: 'IA', en: 'AI' },
    body: {
      es: 'Certificado de Desarrollo con IA (BIG school, 2026); Google AI: AI for App Building y certificados asociados (2026); OpenAI Academy: 17 insignias, entre ellas AI Foundations, Agents and Workflows, Codex y Design and Build Agentic Systems (2026); Claude Academy: 24 insignias, entre ellas Claude Code 101, Claude 101 y AI Fluency (2026); Grok University: 4 credenciales, entre ellas Directing Agents e Introduction to Grok Bot (2026); LinkedIn Learning: Leveraging AI in Your Nonprofit Organization y Leveraging AI in Your Nonprofit Role, by Microsoft and NetHope (2026).',
      en: 'AI Development Certification (BIG school, 2026); Google AI: AI for App Building and related certificates (2026); OpenAI Academy: 17 badges, including AI Foundations, Agents and Workflows, Codex and Design and Build Agentic Systems (2026); Claude Academy: 24 badges, including Claude Code 101, Claude 101 and AI Fluency (2026); Grok University: 4 credentials, including Directing Agents and Introduction to Grok Bot (2026); LinkedIn Learning: Leveraging AI in Your Nonprofit Organization and Leveraging AI in Your Nonprofit Role, by Microsoft and NetHope (2026).',
    },
  },
  {
    title: { es: 'Idiomas', en: 'Languages' },
    body: {
      es: 'Certificación B2 en Lengua Inglesa — TOEIC (2016).',
      en: 'B2 English Language Certification — TOEIC (2016).',
    },
  },
];

export function getLatestEducation(): Education | undefined {
  return education.length > 0 ? education[0] : undefined;
}

export function getActiveCertifications(): Certification[] {
  const now = new Date();
  return certifications.filter((cert) => {
    if (!cert.expirationDate) return true;
    const expDate = new Date(cert.expirationDate + '-01');
    return expDate > now;
  });
}

export function getExpiredCertifications(): Certification[] {
  const now = new Date();
  return certifications.filter((cert) => {
    if (!cert.expirationDate) return false;
    const expDate = new Date(cert.expirationDate + '-01');
    return expDate <= now;
  });
}

export function hasCertifications(): boolean {
  return certifications.length > 0;
}

export function hasAwards(): boolean {
  return awards.length > 0;
}

export function formatEducation(edu: Education, locale: 'es' | 'en' = 'es'): string {
  const degree = typeof edu.degree === 'string' ? edu.degree : edu.degree[locale];
  const field = typeof edu.field === 'string' ? edu.field : edu.field[locale];
  const school = typeof edu.school === 'string' ? edu.school : edu.school[locale];
  const inWord = locale === 'es' ? 'en' : 'in';
  const ofWord = locale === 'es' ? 'de' : 'at';
  return `${degree}${field ? ` ${inWord} ${field}` : ''} ${ofWord} ${school} (${edu.endYear})`;
}

export function isCertificationExpiringSoon(cert: Certification): boolean {
  if (!cert.expirationDate) return false;

  const now = new Date();
  const expDate = new Date(cert.expirationDate + '-01');
  const sixMonthsFromNow = new Date(now.getTime() + 180 * 24 * 60 * 60 * 1000);

  return expDate <= sixMonthsFromNow && expDate > now;
}
