'use client';

import { motion } from 'framer-motion';
import { Briefcase, Layers, Users, TrendingUp, Timer } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';

const stats = [
  { icon: Briefcase, valueKey: 'impact.years', labelKey: 'impact.yearsLabel' },
  { icon: Layers, valueKey: 'impact.swiftui', labelKey: 'impact.swiftuiLabel' },
  { icon: Users, valueKey: 'impact.users', labelKey: 'impact.usersLabel' },
  { icon: TrendingUp, valueKey: 'impact.stability', labelKey: 'impact.stabilityLabel' },
  { icon: Timer, valueKey: 'impact.deploy', labelKey: 'impact.deployLabel' },
];

export function ImpactBar() {
  const { t } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-16"
    >
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <div
            key={stat.valueKey}
            className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm p-5 text-center"
          >
            <Icon className="w-6 h-6 mx-auto mb-3 text-blue-600 dark:text-blue-400" />
            <p className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
              {t(stat.valueKey)}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              {t(stat.labelKey)}
            </p>
          </div>
        );
      })}
    </motion.div>
  );
}
