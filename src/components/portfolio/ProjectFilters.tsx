'use client';

import { cn } from '@/lib/utils';
import { useLanguage } from '@/lib/LanguageContext';

interface ProjectFiltersProps {
  categories: string[];
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

const filterKeys: Record<string, string> = {
  All: 'portfolio.filter.all',
  'Mobile App': 'portfolio.filter.mobile',
  AI: 'portfolio.filter.ai',
  IoT: 'portfolio.filter.iot',
  'Personal Project': 'portfolio.filter.personal',
};

export function ProjectFilters({ categories, activeCategory, onCategoryChange }: ProjectFiltersProps) {
  const { t } = useLanguage();

  return (
    <div className="flex flex-wrap gap-2 mb-8">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onCategoryChange(category)}
          className={cn(
            'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
            category === activeCategory
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
          )}
        >
          {t(filterKeys[category] ?? category)}
        </button>
      ))}
    </div>
  );
}
