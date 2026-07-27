'use client';

import { Moon, Sun } from 'lucide-react';
import { useApp } from '@/lib/store';

/**
 * Round icon button that flips between light and dark. Always sets an explicit
 * mode (never leaves it on "system"), so the choice is predictable.
 */
export function ThemeToggle({ className = '' }: { className?: string }) {
  const { isDark, toggleTheme, ready } = useApp();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`inline-flex h-9 w-9 items-center justify-center rounded-full text-muted transition-colors duration-200 hover:bg-ink/5 hover:text-ink ${className}`}
    >
      {/* Until hydrated we don't know the real theme; render a stable icon. */}
      {ready && isDark ? (
        <Sun className="h-[18px] w-[18px] text-accent" />
      ) : (
        <Moon className="h-[18px] w-[18px]" />
      )}
    </button>
  );
}
