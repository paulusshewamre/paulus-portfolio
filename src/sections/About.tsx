import { Award, Briefcase, GraduationCap, Languages } from 'lucide-react';
import { profile } from '../data/profile';
import { Reveal } from '../components/motion/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';

export function About() {
  const { certificates, education, experienceHighlights, languages, paragraphs } = profile.about;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-14 md:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 min-[375px]:px-5 md:px-8 lg:px-10">
        <Reveal>
          <SectionHeading index="01 / ABOUT ME" title="About Me" id="about-heading" />

          <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-12 lg:gap-10">
            {/* Left column: Bio + Certificates + Languages */}
            <div className="min-w-0 space-y-6 md:col-span-6">
              <div className="space-y-4">
                {paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="max-w-[65ch] text-base leading-[1.65] text-[var(--text-secondary)]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="studio-surface rounded-2xl p-5 sm:p-6">
                <div className="flex items-start gap-3.5">
                  <span className="studio-subtle flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[var(--accent-primary)]">
                    <Award className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-mono text-xs font-medium uppercase tracking-[0.05em] text-[var(--text-muted)]">
                      Certificates
                    </h3>
                    <ul
                      aria-label="Certificates"
                      className="mt-3 space-y-2.5 text-sm leading-snug text-[var(--text-primary)]"
                    >
                      {certificates.map((title) => (
                        <li key={title} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]"
                          />
                          <span>{title}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="studio-surface rounded-2xl p-5 sm:p-6">
                <div className="flex items-start gap-3.5">
                  <span className="studio-subtle flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[var(--accent-primary)]">
                    <Languages className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-mono text-xs font-medium uppercase tracking-[0.05em] text-[var(--text-muted)]">
                      Languages
                    </h3>
                    <ul aria-label="Languages" className="mt-3 flex flex-wrap gap-2">
                      {languages.map((language) => (
                        <li
                          key={language}
                          className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)] px-3 py-1.5 text-sm font-medium text-[var(--text-primary)]"
                        >
                          {language}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Right column: Education + Experience (newest-first) */}
            <div className="studio-surface min-w-0 rounded-2xl p-5 sm:p-7 md:col-span-6">
              <div className="flex items-start gap-4">
                <span className="studio-subtle flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[var(--accent-primary)]">
                  <GraduationCap className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-xs font-medium uppercase tracking-[0.05em] text-[var(--text-muted)]">
                    Education
                  </p>
                  <h3 className="mt-1 font-display text-base font-bold leading-snug text-[var(--text-primary)]">
                    {education.institution}, {education.location}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)] tabular-nums">
                    {education.degree} &middot; {education.period}
                  </p>
                </div>
              </div>

              <div className="mt-6 border-t border-[var(--border-subtle)] pt-6">
                <div className="mb-4 flex items-center gap-3">
                  <span className="studio-subtle flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[var(--accent-primary)]">
                    <Briefcase className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <p className="font-mono text-xs font-medium uppercase tracking-[0.05em] text-[var(--text-muted)]">
                    Experience
                  </p>
                </div>

                <ol
                  aria-label="Professional experience"
                  className="divide-y divide-[var(--border-subtle)]"
                >
                  {experienceHighlights.map((item) => (
                    <li
                      key={`${item.organization}-${item.period}`}
                      className="py-4 first:pt-0 last:pb-0"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                        <h3 className="font-display text-base font-bold leading-snug text-[var(--text-primary)]">
                          {item.organization}
                        </h3>
                        {item.arrangement && (
                          <span className="rounded-md bg-[var(--bg-surface-subtle)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--text-muted)]">
                            {item.arrangement}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-sm font-medium text-[var(--text-secondary)] tabular-nums">
                        {item.role} &middot; {item.period}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-muted)]">
                        {item.highlight}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
