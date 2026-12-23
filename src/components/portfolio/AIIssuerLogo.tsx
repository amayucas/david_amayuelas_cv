'use client';

const issuers = [
  { id: 'openai', name: 'OpenAI', detail: { es: '11 insignias', en: '11 badges' } },
  { id: 'anthropic', name: 'Claude', detail: { es: 'Anthropic · 5 insignias', en: 'Anthropic · 5 badges' } },
  { id: 'google', name: 'Google', detail: { es: '6 certificaciones IA', en: '6 AI certifications' } },
  { id: 'microsoft', name: 'Microsoft', detail: { es: 'Copilot · 11 insignias', en: 'Copilot · 11 badges' } },
  { id: 'big-school', name: 'BIG school', detail: { es: 'Desarrollo con IA', en: 'AI Development' } },
];

function Mark({ id }: { id: string }) {
  if (id === 'microsoft') {
    return (
      <span className="grid h-9 w-9 shrink-0 grid-cols-2 gap-0.5" aria-hidden="true">
        <span className="bg-[#f25022]" />
        <span className="bg-[#7fba00]" />
        <span className="bg-[#00a4ef]" />
        <span className="bg-[#ffb900]" />
      </span>
    );
  }
  if (id === 'google') {
    return (
      <span className="flex h-10 w-10 shrink-0 items-center justify-center text-3xl font-bold" aria-hidden="true">
        <span className="text-[#4285f4]">G</span>
      </span>
    );
  }
  if (id === 'anthropic') {
    return (
      <span className="flex h-10 w-10 shrink-0 items-center justify-center text-3xl font-bold text-[#d97757]" aria-hidden="true">
        ✳
      </span>
    );
  }
  if (id === 'big-school') {
    return (
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gray-900 text-sm font-black tracking-tight text-white dark:bg-white dark:text-gray-900" aria-hidden="true">
        BIG
      </span>
    );
  }
  return (
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-[3px] border-gray-900 text-lg font-black text-gray-900 dark:border-white dark:text-white" aria-hidden="true">
      ◎
    </span>
  );
}

export function AIIssuerLogos({ locale }: { locale: 'es' | 'en' }) {
  return (
    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5" role="list">
      {issuers.map((issuer) => (
        <li key={issuer.id}>
          <a
            href={`/ia#${issuer.id}`}
            className="group flex h-full flex-col items-center gap-2 rounded-2xl border border-gray-200 bg-white p-5 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 motion-reduce:transform-none dark:border-gray-800 dark:bg-gray-900"
            aria-label={
              locale === 'es'
                ? `Ver certificaciones de IA de ${issuer.name}`
                : `View ${issuer.name} AI certifications`
            }
          >
            <Mark id={issuer.id} />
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
