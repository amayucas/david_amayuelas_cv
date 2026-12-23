'use client';

import { useSyncExternalStore } from 'react';
import { Moon, Sun } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';

type Theme = 'light' | 'dark';

const listeners = new Set<() => void>();
function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
function currentTheme(): Theme {
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}
function serverTheme(): Theme {
  return 'light';
}

export function ThemeToggle({ className = '' }: { className?: string }) {
  const { locale } = useLanguage();
  const theme = useSyncExternalStore(subscribe, currentTheme, serverTheme);

  const toggle = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.classList.toggle('dark', next === 'dark');
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {
      // The visual toggle still works if storage is unavailable.
    }
    listeners.forEach((listener) => listener());
  };

  const label =
    theme === 'dark'
      ? locale === 'es'
        ? 'Activar modo claro'
        : 'Switch to light mode'
      : locale === 'es'
        ? 'Activar modo oscuro'
        : 'Switch to dark mode';

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      aria-pressed={theme === 'dark'}
      title={label}
      className={`inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white ${className}`}
    >
      {theme === 'dark' ? (
        <Sun className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4" aria-hidden="true" />
      )}
      <span className="lg:sr-only">{theme === 'dark' ? (locale === 'es' ? 'Claro' : 'Light') : locale === 'es' ? 'Oscuro' : 'Dark'}</span>
    </button>
  );
}
