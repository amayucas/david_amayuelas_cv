'use client';

import Image from 'next/image';

const issuers = [
  { id: 'openai', name: 'OpenAI', detail: { es: '17 insignias', en: '17 badges' } },
  { id: 'anthropic', name: 'Claude', detail: { es: 'Anthropic · 24 insignias', en: 'Anthropic · 24 badges' } },
  { id: 'grok', name: 'Grok', detail: { es: 'University · 4 credenciales', en: 'University · 4 credentials' } },
  { id: 'google', name: 'Google', detail: { es: '10 certificaciones IA', en: '10 AI certifications' } },
  { id: 'microsoft', name: 'Microsoft', detail: { es: 'Copilot · 11 insignias + Studio', en: 'Copilot · 11 badges + Studio' } },
  { id: 'big-school', name: 'BIG school', detail: { es: 'Desarrollo con IA', en: 'AI Development' } },
];

const OPENAI_PATH = 'M22.282 9.821a6 6 0 0 0-.516-4.91a6.05 6.05 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a6 6 0 0 0-3.998 2.9a6.05 6.05 0 0 0 .743 7.097a5.98 5.98 0 0 0 .51 4.911a6.05 6.05 0 0 0 6.515 2.9A6 6 0 0 0 13.26 24a6.06 6.06 0 0 0 5.772-4.206a6 6 0 0 0 3.997-2.9a6.06 6.06 0 0 0-.747-7.073M13.26 22.43a4.48 4.48 0 0 1-2.876-1.04l.141-.081l4.779-2.758a.8.8 0 0 0 .392-.681v-6.737l2.02 1.168a.07.07 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494M3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085l4.783 2.759a.77.77 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646M2.34 7.896a4.5 4.5 0 0 1 2.366-1.973V11.6a.77.77 0 0 0 .388.677l5.815 3.354l-2.02 1.168a.08.08 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.872zm16.597 3.855l-5.833-3.387L15.119 7.2a.08.08 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667m2.01-3.023l-.141-.085l-4.774-2.782a.78.78 0 0 0-.785 0L9.409 9.23V6.897a.07.07 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zm-12.64 4.135l-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.453l-.142.08L8.704 5.46a.8.8 0 0 0-.393.681zm1.097-2.365l2.602-1.5l2.607 1.5v2.999l-2.597 1.5l-2.607-1.5Z';
const CLAUDE_PATH = 'M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 0 1-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z';
const GROK_PATH_A = 'M210.484 312.759L343.465 210.383C349.984 205.364 359.302 207.322 362.408 215.117C378.758 256.231 371.454 305.64 338.925 339.563C306.397 373.487 261.137 380.927 219.768 363.983L174.577 385.803C239.394 432.008 318.104 420.581 367.289 369.251C406.303 328.564 418.386 273.104 407.088 223.091L407.19 223.198C390.807 149.726 411.218 120.359 453.03 60.3072C454.02 58.8833 455.01 57.4595 456 56L400.978 113.382V113.204L210.45 312.794';
const GROK_PATH_B = 'M183.042 337.641C136.519 291.294 144.54 219.567 184.236 178.203C213.59 147.59 261.683 135.096 303.666 153.464L348.755 131.75C340.632 125.627 330.221 119.042 318.275 114.414C264.277 91.2407 199.63 102.774 155.735 148.516C113.513 192.549 100.236 260.254 123.036 318.027C140.069 361.206 112.148 391.748 84.0229 422.575C74.0561 433.503 64.0553 444.431 56 456L183.007 337.677';

const FAVICONS: Record<string,string> = { coursera:'coursera.org', padi:'padi.com', easa:'easa.europa.eu', keepcoding:'keepcoding.io', toeic:'ets.org', credly:'credly.com', 'linkedin-learning':'linkedin.com', samsung:'samsung.com' };
export function AIIssuerMark({ id, className = 'h-10 w-10', onLight = false }: { id: string; className?: string; onLight?: boolean }) {
  if (FAVICONS[id]) return (<Image src={`https://www.google.com/s2/favicons?domain=${FAVICONS[id]}&sz=128`} alt="" width={40} height={40} unoptimized className={`${className} shrink-0 rounded-md object-contain`} />);
  if (id === 'microsoft') return (<svg viewBox="0 0 24 24" className={`${className} shrink-0`} aria-hidden="true"><rect x="2" y="2" width="9.5" height="9.5" fill="#f25022" /><rect x="12.5" y="2" width="9.5" height="9.5" fill="#7fba00" /><rect x="2" y="12.5" width="9.5" height="9.5" fill="#00a4ef" /><rect x="12.5" y="12.5" width="9.5" height="9.5" fill="#ffb900" /></svg>);
  if (id === 'google') return (<svg viewBox="0 0 24 24" className={`${className} shrink-0`} aria-hidden="true"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.53 5.53 0 0 1-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" /><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09A11.99 11.99 0 0 0 12 24z" /><path fill="#FBBC05" d="M5.27 14.29A7.2 7.2 0 0 1 4.89 12c0-.8.14-1.57.38-2.29V6.62H1.29a12 12 0 0 0 0 10.76l3.98-3.09z" /><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42A11.98 11.98 0 0 0 12 0 11.99 11.99 0 0 0 1.29 6.62l3.98 3.09C6.22 6.86 8.87 4.75 12 4.75z" /></svg>);
  if (id === 'anthropic' || id === 'claude') return (<svg viewBox="0 0 24 24" className={`${className} shrink-0`} aria-hidden="true"><path fill="#D97757" d={CLAUDE_PATH} /></svg>);
  if (id === 'grok') return (<svg viewBox="0 0 512 512" className={`${className} shrink-0 rounded-md`} aria-hidden="true"><rect width="512" height="512" rx="112" fill="#050505" /><path fill="#FCFCFC" d={GROK_PATH_A} /><path fill="#FCFCFC" d={GROK_PATH_B} /></svg>);
  if (id === 'big-school') return (<svg viewBox="0 0 110 108" className={`${className} shrink-0 rounded-md`} aria-hidden="true"><rect width="110" height="108" fill="#0019fc" /><text x="55" y="72" textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontSize="44" fontWeight="700" fill="#ffffff">BIG</text></svg>);
  return (<svg viewBox="0 0 24 24" className={`${className} shrink-0 text-gray-900 dark:text-white`} aria-hidden="true"><path fill={onLight ? '#000000' : 'currentColor'} d={OPENAI_PATH} /></svg>);
}

export function issuerIdFor(name: string): string | null {
  const text = name.toLowerCase();
  if (text.includes('openai')) return 'openai';
  if (text.includes('claude') || text.includes('anthropic')) return 'anthropic';
  if (text.includes('grok') || text.includes('spacexsi')) return 'grok';
  if (text.includes('google')) return 'google';
  if (text.includes('microsoft')) return 'microsoft';
  if (text.includes('linkedin')) return 'linkedin-learning';
  if (text.includes('samsung')) return 'samsung';
  if (text.includes('big school')) return 'big-school';
  if (text.includes('coursera')) return 'coursera';
  if (text.includes('padi')) return 'padi';
  if (text.includes('easa')) return 'easa';
  if (text.includes('keepcoding')) return 'keepcoding';
  if (text.includes('toeic')) return 'toeic';
  return null;
}

export function AIIssuerLogos({ locale }: { locale: 'es' | 'en' }) {
  return (
    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6" role="list">
      {issuers.map((issuer) => (
        <li key={issuer.id}>
          <a
            href={`${locale === 'en' ? '/en' : ''}/ia#${issuer.id}`}
            className="group flex h-full flex-col items-center gap-2 rounded-2xl border border-gray-200 bg-white p-5 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 motion-reduce:transform-none dark:border-gray-800 dark:bg-gray-900"
            aria-label={
              locale === 'es'
                ? `Ver certificaciones de IA de ${issuer.name}`
                : `View ${issuer.name} AI certifications`
            }
          >
            <AIIssuerMark id={issuer.id} />
            <span className="text-lg font-bold text-gray-900 dark:text-white">{issuer.name}</span>
            <span className="text-xs text-gray-500 dark:text-gray-400">{issuer.detail[locale]}</span>
            <span className="mt-auto text-sm font-semibold text-blue-700 group-hover:underline dark:text-blue-300">
              {locale === 'es' ? 'Ver certificaciones →' : 'View certifications →'}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
