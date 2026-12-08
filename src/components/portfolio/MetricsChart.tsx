'use client';

import { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { useLanguage } from '@/lib/LanguageContext';

export interface MetricBar {
  name: string;
  value: number;
}

interface MetricsChartProps {
  data: MetricBar[];
}

export function MetricsChart({ data }: MetricsChartProps) {
  const { t } = useLanguage();
  // ResponsiveContainer cannot measure its size during SSR, so render the
  // chart only after mount to avoid a 0-size chart and hydration mismatch.
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const raf = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  if (!mounted) {
    return <div className="h-64 w-full mb-8" aria-hidden="true" />;
  }

  return (
    <div className="mb-8">
      <div className="h-64 w-full" role="img" aria-label={t('casestudy.results')}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 16, left: 0, bottom: 8 }}>
            <XAxis
              dataKey="name"
              tick={{ fill: '#6b7280', fontSize: 13 }}
              interval={0}
            />
            <YAxis
              domain={[0, 100]}
              tick={{ fill: '#6b7280', fontSize: 13 }}
              tickFormatter={(value: number) => `${value}%`}
            />
            <Tooltip
              formatter={(value) => [`${value}%`, t('casestudy.improvement')]}
            />
            <Bar dataKey="value" radius={[8, 8, 0, 0]}>
              {data.map((entry, index) => (
                <Cell key={entry.name} fill={index === 0 ? '#2563eb' : '#16a34a'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
