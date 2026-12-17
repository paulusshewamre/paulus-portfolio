import { ArrowRight, ArrowUpRight, Download } from 'lucide-react';
import { m, useReducedMotion } from 'motion/react';
import { profile } from '../data/profile';
import { SocialIcon } from '../components/ui/SocialIcon';

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const configuredSocials = profile.socials.filter((item) => Boolean(item.href));
  const showResume = profile.resume.enabled && Boolean(profile.resume.url);
  const education = profile.about.education;

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pt-10 pb-14 md:pt-16 md:pb-20 lg:pt-20 lg:pb-24"
    >
      {/* Static atmospheric depth layer (ANIM-08) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: 'var(--hero-glow)' }}
      />
      <div
        aria-hidden="true"
        className="hero-dot-grid pointer-events-none absolute inset-0 -z-10"
      />

      <div className="mx-auto max-w-6xl px-4 min-[375px]:px-5 md:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Primary Hero Copy & CTAs: immediately visible & usable on first paint (ANIM-01) */}
          <div className="min-w-0 lg:col-span-7">
            <p className="inline-flex max-w-full items-start gap-2 rounded-md bg-[var(--accent-primary-tint)] px-3 py-1.5 font-mono text-xs font-medium leading-relaxed text-[var(--accent-primary)]">
              <span
                aria-hidden="true"
                className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]"
              />
              <span className="min-w-0">{profile.headline}</span>
            </p>

            <h1
              id="hero-heading"
              className="mt-5 font-display text-[clamp(2rem,4.2vw+0.65rem,3.5rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[var(--text-primary)]"
            >
              {profile.fullName}
            </h1>

            <p className="mt-4 max-w-[58ch] text-[clamp(1.0625rem,0.7vw+0.85rem,1.1875rem)] leading-[1.6] text-[var(--text-secondary)]">
              {profile.heroIntro}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#projects"
                className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[var(--accent-primary)] px-6 py-3 text-sm font-semibold text-[var(--accent-primary-fg)] transition-colors duration-150 hover:bg-[var(--accent-primary-hover)] active:scale-[0.97]"
              >
                <span>View My Projects</span>
                <ArrowRight
                  className="arrow-shift-right h-4 w-4 shrink-0"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[var(--border-control)] bg-[var(--bg-surface)] px-6 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] active:scale-[0.97]"
              >
                <span>Contact Me</span>
              </a>
            </div>

            {(configuredSocials.length > 0 || showResume) && (
              <div className="mt-5 flex flex-wrap gap-3">
                {configuredSocials.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.label} profile (opens in a new tab)`}
                    className="group inline-flex min-h-[44px] min-w-[44px] items-center gap-2 rounded-xl border border-[var(--border-control)] bg-[var(--bg-surface-subtle)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent-primary)] hover:bg-[var(--accent-primary-tint)] active:scale-[0.97]"
                  >
                    <SocialIcon icon={social.icon} className="h-4 w-4 shrink-0" />
                    <span>{social.label}</span>
                    <ArrowUpRight
                      className="arrow-shift-up-right h-4 w-4 shrink-0 text-[var(--text-muted)]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </a>
                ))}

                {showResume && (
                  <a
                    href={profile.resume.url}
                    download={profile.resume.fileName}
                    className="inline-flex min-h-[44px] min-w-[44px] items-center gap-2 rounded-xl border border-[var(--border-control)] bg-[var(--bg-surface-subtle)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent-primary)] hover:bg-[var(--accent-primary-tint)] active:scale-[0.97]"
                  >
                    <Download className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span>Download Resume</span>
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Support Focus Card: technical interests & education (never implies current employment) */}
          <m.aside
            aria-label="Current technical focus and academic background"
            initial={shouldReduceMotion ? false : { y: 6 }}
            animate={{ y: 0 }}
            transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.26, ease: EASE_OUT }}
            className="studio-surface min-w-0 rounded-2xl p-5 sm:p-6 lg:col-span-5 lg:p-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-4">
              <span className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-[var(--text-muted)]">
                Current Focus
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent-primary-tint)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--accent-primary)]">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]"
                />
                <span>{profile.availability}</span>
              </span>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-1">
              <div className="studio-subtle rounded-xl p-3.5">
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.05em] text-[var(--text-muted)]">
                  Technical Interests
                </p>
                <ul className="mt-2 flex flex-wrap gap-1.5" aria-label="Technical focus areas">
                  {profile.currentFocus.map((area) => (
                    <li
                      key={area}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)]"
                    >
                      {area}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="studio-subtle rounded-xl p-3.5">
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.05em] text-[var(--text-muted)]">
                  Academic
                </p>
                <p className="mt-1 font-display text-sm font-bold text-[var(--text-primary)]">
                  {education.degree}
                </p>
                <p className="mt-0.5 text-xs text-[var(--text-secondary)] tabular-nums">
                  {education.institution} &middot; {education.period}
                </p>
              </div>
            </div>

            <p className="mt-4 border-t border-[var(--border-subtle)] pt-3.5 font-mono text-xs text-[var(--text-muted)]">
              {profile.location}
            </p>
          </m.aside>
        </div>
      </div>
    </section>
  );
}
