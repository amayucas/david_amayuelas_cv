'use client';

import { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, LabelList } from 'recharts';
import { useLanguage } from '@/lib/LanguageContext';

export interface MetricBar {
  name: string;
  value: number;
  display?: string;
}

interface MetricsChartProps {
  data: MetricBar[];
}

function ChartTick({
  x = 0,
  y = 0,
  payload,
}: {
  x?: number;
  y?: number;
  payload?: { value?: string };
}) {
  const words = (payload?.value ?? '').split(' ');
  return (
    <text x={x} y={y} textAnchor="middle" fill="#6b7280" fontSize={12}>
      {words.map((word, index) => (
        <tspan key={`${word}-${index}`} x={x} dy={index === 0 ? 12 : 14}>
          {word}
        </tspan>
      ))}
    </text>
  );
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
    return <div className="h-72 w-full mb-8" aria-hidden="true" />;
  }

  return (
    <div className="mb-8">
      <div className="h-72 w-full" role="img" aria-label={t('casestudy.results')}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 24, right: 16, left: 0, bottom: 28 }}>
            <XAxis
              dataKey="name"
              interval={0}
              tick={<ChartTick />}
              height={48}
            />
            <YAxis
              domain={[0, 100]}
              tick={{ fill: '#6b7280', fontSize: 13 }}
              tickFormatter={(value: number) => `${value}%`}
            />
            <Tooltip
              formatter={(value, _name, item) => {
                const display = (item?.payload as MetricBar | undefined)?.display;
                return [display ?? `${value}%`, t('casestudy.stability')];
              }}
            />
            <Bar dataKey="value" radius={[8, 8, 0, 0]}>
              {data.map((entry, index) => (
                <Cell key={entry.name} fill={index === 0 ? '#2563eb' : '#16a34a'} />
              ))}
              <LabelList
                dataKey="display"
                position="top"
                fill="#374151"
                fontSize={13}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
