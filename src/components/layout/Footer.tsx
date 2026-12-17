import { profile } from '../../data/profile';
import { NAV_ITEMS } from './Navbar';

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-subtle)] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 min-[375px]:px-5 md:flex-row md:px-8 lg:px-10">
        <p className="text-center font-display text-sm font-semibold text-[var(--text-primary)] md:text-left">
          {profile.fullName}
        </p>
        <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-2 sm:gap-5">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="inline-flex min-h-[44px] items-center rounded-lg px-2.5 text-sm font-medium text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--accent-primary)] md:min-h-0 md:px-1.5 md:py-1"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
