import { useEffect, useState, type RefObject } from 'react';
import { Download, Menu } from 'lucide-react';
import type { ThemeMode } from '../../config/theme';
import { profile } from '../../data/profile';
import { ThemeToggle } from './ThemeToggle';

export const NAV_ITEMS = [
  { id: 'about', index: '01', label: 'About', href: '#about' },
  { id: 'projects', index: '02', label: 'Projects', href: '#projects' },
  { id: 'skills', index: '03', label: 'Skills', href: '#skills' },
  { id: 'contact', index: '04', label: 'Contact', href: '#contact' },
] as const;

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  drawerOpen: boolean;
  onOpenDrawer: () => void;
  menuButtonRef: RefObject<HTMLButtonElement | null>;
}

export function Navbar({
  theme,
  onToggleTheme,
  drawerOpen,
  onOpenDrawer,
  menuButtonRef,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 8);
    }
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 h-[60px] w-full transition-colors duration-200 md:h-16 ${
        scrolled
          ? 'border-b border-[var(--border-subtle)] bg-[var(--bg-glass)] backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-3 px-4 min-[375px]:px-5 md:px-8 lg:px-10">
        <a
          href="#hero"
          className="whitespace-nowrap rounded-lg py-1 font-display text-base font-extrabold tracking-[-0.02em] text-[var(--text-primary)] transition-colors duration-150 hover:text-[var(--accent-primary)] sm:text-lg"
        >
          {profile.brandMark}
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-5 md:flex lg:gap-7">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="rounded-lg px-2 py-1.5 text-sm font-medium text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--accent-primary)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          {profile.resume.enabled && profile.resume.url && (
            <a
              href={profile.resume.url}
              download={profile.resume.fileName}
              className="hidden min-h-[40px] items-center gap-1.5 rounded-xl bg-[var(--accent-primary)] px-3.5 py-2 text-sm font-medium text-[var(--accent-primary-fg)] transition-colors duration-150 hover:bg-[var(--accent-primary-hover)] active:scale-[0.97] md:inline-flex"
            >
              <Download className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>Resume</span>
            </a>
          )}

          <ThemeToggle theme={theme} onToggle={onToggleTheme} />

          <button
            ref={menuButtonRef}
            type="button"
            onClick={onOpenDrawer}
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
            aria-label="Open navigation menu"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-control)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-[var(--shadow-card)] transition-colors duration-150 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] active:scale-[0.95] md:hidden"
          >
            <Menu className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
