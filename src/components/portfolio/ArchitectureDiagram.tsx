'use client';

import { motion } from 'framer-motion';
import { ArrowDown, Code2 } from 'lucide-react';
import { Badge } from '@/components/ui';
import type { ArchitectureLayer, CodeSample } from '@/data/projects';
import { useLanguage } from '@/lib/LanguageContext';
import { getLocalizedValue } from '@/lib/localized';

interface ArchitectureDiagramProps {
  title: string;
  layers: ArchitectureLayer[];
}

export function ArchitectureDiagram({ title, layers }: ArchitectureDiagramProps) {
  const { t, locale } = useLanguage();

  return (
    <div className="mb-8">
      <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
        {title}
      </h2>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
        {t('portfolio.architectureDiagramNote')}
      </p>
      <div className="flex flex-col items-stretch">
        {layers.map((layer, index) => {
          const description = getLocalizedValue(layer.description, locale) ?? '';
          return (
            <div key={layer.name}>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm p-5"
              >
                <p className="font-semibold text-gray-900 dark:text-white mb-1">
                  {layer.name}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                  {description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {layer.items.map((item) => (
                    <Badge key={item} variant="default" size="sm">
                      {item}
                    </Badge>
                  ))}
                </div>
              </motion.div>
              {index < layers.length - 1 && (
                <div className="flex justify-center py-1" aria-hidden="true">
                  <ArrowDown className="w-5 h-5 text-blue-500" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

interface CodeSamplesProps {
  samples: CodeSample[];
}

export function CodeSamples({ samples }: CodeSamplesProps) {
  const { t, locale } = useLanguage();

  return (
    <div className="mb-8">
      <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
        {t('portfolio.codeFromProject')}
      </h2>
      <div className="space-y-6">
        {samples.map((sample) => {
          const title = getLocalizedValue(sample.title, locale) ?? '';
          return (
            <div
              key={sample.file}
              className="rounded-xl overflow-hidden border border-gray-200 dark:border-gray-800"
            >
              <div className="flex items-center gap-2 px-4 py-2.5 bg-gray-100 dark:bg-gray-800">
                <Code2 className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {title}
                </span>
                <span className="ml-auto text-xs font-mono text-gray-500 dark:text-gray-400">
                  {sample.file}
                </span>
              </div>
              <pre className="overflow-x-auto bg-gray-900 dark:bg-black p-4 text-sm leading-relaxed">
                <code className="text-gray-100 font-mono">{sample.code}</code>
              </pre>
            </div>
          );
        })}
      </div>
    </div>
  );
}
