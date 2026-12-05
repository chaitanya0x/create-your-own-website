import { Moon, Sun } from 'lucide-react';
import type { ThemeMode } from '../utils/theme';

interface ThemeToggleProps {
  theme: ThemeMode;
  onToggle: () => void;
}

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const isDark = theme === 'dark';

  return (
    <div className="fixed bottom-4 left-4 z-50 sm:bottom-6 sm:left-6">
      <button
        type="button"
        data-testid="theme-toggle"
        onClick={onToggle}
        aria-pressed={isDark}
        aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
        className="inline-flex h-11 items-center gap-2 rounded-full border border-slate-300/90 bg-white/95 px-3.5 text-xs font-semibold text-slate-800 shadow-lg backdrop-blur-md transition-all duration-150 hover:scale-105 hover:border-blue-400 hover:text-blue-700 active:scale-95 dark:border-slate-700 dark:bg-slate-900/95 dark:text-slate-100 dark:hover:border-blue-500 dark:hover:text-blue-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
      >
        {isDark ? (
          <>
            <Sun className="h-4 w-4 text-amber-400 shrink-0" />
            <span className="hidden sm:inline whitespace-nowrap">Light Mode</span>
          </>
        ) : (
          <>
            <Moon className="h-4 w-4 text-blue-600 shrink-0" />
            <span className="hidden sm:inline whitespace-nowrap">Dark Mode</span>
          </>
        )}
      </button>
    </div>
  );
}
