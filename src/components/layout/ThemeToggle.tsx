import { useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import type { ThemeMode } from '../../config/theme';

interface ThemeToggleProps {
  theme: ThemeMode;
  onToggle: () => void;
}

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const [announcement, setAnnouncement] = useState('');

  const isDark = theme === 'dark';
  const label = isDark ? 'Switch to light mode' : 'Switch to dark mode';

  function handleClick() {
    const nextLabel = isDark ? 'Switched to light mode' : 'Switched to dark mode';
    setAnnouncement(nextLabel);
    onToggle();
  }

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        aria-label={label}
        title={label}
        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--border-control)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-[var(--shadow-card)] transition-colors duration-150 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] active:scale-[0.94] md:h-10 md:w-10"
      >
        {isDark ? (
          <Sun className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
        ) : (
          <Moon className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
        )}
      </button>
      <span className="sr-only" aria-live="polite">
        {announcement}
      </span>
    </>
  );
}
