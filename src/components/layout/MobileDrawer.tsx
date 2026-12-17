import { useEffect, useRef, type RefObject } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import { ArrowUpRight, ChevronRight, Download, X } from 'lucide-react';
import type { ThemeMode } from '../../config/theme';
import { profile } from '../../data/profile';
import { NAV_ITEMS } from './Navbar';
import { ThemeToggle } from './ThemeToggle';

const EASE_DRAWER: [number, number, number, number] = [0.32, 0.72, 0, 1];

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  returnFocusRef: RefObject<HTMLButtonElement | null>;
}

export function MobileDrawer({
  isOpen,
  onClose,
  theme,
  onToggleTheme,
  returnFocusRef,
}: MobileDrawerProps) {
  const shouldReduceMotion = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  const configuredSocials = profile.socials.filter((item) => Boolean(item.href));

  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';

      const rafId = window.requestAnimationFrame(() => {
        closeButtonRef.current?.focus();
      });

      function handleKeyDown(event: KeyboardEvent) {
        if (event.key === 'Escape') {
          event.preventDefault();
          onClose();
          return;
        }
        if (event.key !== 'Tab' || !panelRef.current) {
          return;
        }
        const focusables = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        );
        if (focusables.length === 0) {
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }

      document.addEventListener('keydown', handleKeyDown);
      return () => {
        window.cancelAnimationFrame(rafId);
        document.body.style.overflow = previousOverflow;
        document.removeEventListener('keydown', handleKeyDown);
      };
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      returnFocusRef.current?.focus();
    }
  }, [isOpen, onClose, returnFocusRef]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 flex justify-end md:hidden"
        >
          <m.div
            aria-hidden="true"
            onClick={onClose}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.18 }}
            className="fixed inset-0 bg-[var(--bg-scrim)] backdrop-blur-[4px]"
          />

          <m.div
            ref={panelRef}
            initial={shouldReduceMotion ? { x: 0 } : { x: '100%' }}
            animate={{ x: 0 }}
            exit={
              shouldReduceMotion
                ? { x: 0 }
                : { x: '100%', transition: { duration: 0.19, ease: EASE_DRAWER } }
            }
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.22, ease: EASE_DRAWER }
            }
            style={{
              paddingTop: 'env(safe-area-inset-top)',
              paddingBottom: 'env(safe-area-inset-bottom)',
            }}
            className="relative z-10 flex h-[100dvh] w-[min(84vw,320px)] flex-col overscroll-contain border-l border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-2xl"
          >
            <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] px-4 py-3.5">
              <span className="min-w-0 truncate font-display text-sm font-bold text-[var(--text-primary)]">
                {profile.brandMark}
              </span>
              <div className="flex shrink-0 items-center gap-2">
                <ThemeToggle theme={theme} onToggle={onToggleTheme} />
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close navigation menu"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-control)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] active:scale-[0.94]"
                >
                  <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>
            </div>

            <nav aria-label="Mobile sections" className="flex-1 overflow-y-auto px-4 py-5">
              <ul className="space-y-1.5">
                {NAV_ITEMS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={onClose}
                      className="flex min-h-[48px] items-center justify-between rounded-xl px-3 py-2.5 text-base font-medium text-[var(--text-primary)] transition-colors duration-150 hover:bg-[var(--bg-surface-subtle)] hover:text-[var(--accent-primary)]"
                    >
                      <span className="flex items-center gap-3">
                        <span className="font-mono text-xs font-medium text-[var(--accent-primary)] tabular-nums">
                          {item.index}
                        </span>
                        <span>{item.label}</span>
                      </span>
                      <ChevronRight
                        className="h-4 w-4 text-[var(--text-muted)]"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>

              {profile.resume.enabled && profile.resume.url && (
                <div className="mt-5 border-t border-[var(--border-subtle)] pt-5">
                  <a
                    href={profile.resume.url}
                    download={profile.resume.fileName}
                    onClick={onClose}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 py-3 text-sm font-semibold text-[var(--accent-primary-fg)] transition-colors duration-150 hover:bg-[var(--accent-primary-hover)] active:scale-[0.97]"
                  >
                    <Download className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span>Download Resume</span>
                  </a>
                </div>
              )}
            </nav>

            <div className="border-t border-[var(--border-subtle)] px-4 py-4">
              {configuredSocials.length > 0 && (
                <div className="mb-3 grid grid-cols-2 gap-2.5">
                  {configuredSocials.map((social) => (
                    <a
                      key={social.id}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${social.label} profile (opens in a new tab)`}
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[var(--border-control)] bg-[var(--bg-surface-subtle)] px-3 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent-primary)]"
                    >
                      <span>{social.label}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              )}
              <p className="truncate text-center font-mono text-xs text-[var(--text-muted)]">
                {profile.email.address}
              </p>
            </div>
          </m.div>
        </div>
      )}
    </AnimatePresence>
  );
}
