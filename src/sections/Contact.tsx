import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { profile } from '../data/profile';
import { Reveal } from '../components/motion/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { SocialIcon } from '../components/ui/SocialIcon';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  const hasVerifiedEmail = profile.email.verified && Boolean(profile.email.address);
  const hasVerifiedPhone = Boolean(profile.phone?.verified && profile.phone.number);
  const showCopyEmail = profile.features.copyEmail && hasVerifiedEmail;

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  async function handleCopyEmail() {
    if (!hasVerifiedEmail) {
      return;
    }
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(profile.email.address);
      }
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-14 md:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 min-[375px]:px-5 md:px-8 lg:px-10">
        <Reveal>
          <SectionHeading index="04 / CONTACT" title="Get in Touch" id="contact-heading" />

          <div className="studio-surface grid grid-cols-1 gap-8 rounded-2xl border-t-2 border-t-[var(--accent-primary)] p-5 sm:p-8 md:grid-cols-12 lg:p-10">
            <div className="flex min-w-0 flex-col justify-between md:col-span-7">
              <div>
                <p className="max-w-[55ch] text-[clamp(1.0625rem,0.7vw+0.85rem,1.1875rem)] leading-[1.6] text-[var(--text-secondary)]">
                  Reach out directly via email or phone for software engineering, backend,
                  full-stack, and applied AI opportunities.
                </p>

                <dl className="mt-5 space-y-2.5">
                  <div className="flex items-center gap-2.5 text-sm">
                    <Mail
                      className="h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <dt className="sr-only">Email</dt>
                    <dd className="min-w-0 break-all font-mono font-medium text-[var(--text-primary)]">
                      {profile.email.address}
                    </dd>
                  </div>

                  {hasVerifiedPhone && profile.phone && (
                    <div className="flex items-center gap-2.5 text-sm">
                      <Phone
                        className="h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <dt className="sr-only">Phone</dt>
                      <dd className="font-mono font-medium text-[var(--text-primary)] tabular-nums">
                        {profile.phone.number}
                      </dd>
                    </div>
                  )}

                  <div className="flex items-center gap-2.5 text-sm">
                    <MapPin
                      className="h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <dt className="sr-only">Location</dt>
                    <dd className="text-[var(--text-secondary)]">{profile.location}</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                {hasVerifiedEmail && (
                  <a
                    href={`mailto:${profile.email.address}`}
                    aria-label={`Send email to ${profile.email.address}`}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[var(--accent-primary)] px-6 py-3 text-sm font-semibold text-[var(--accent-primary-fg)] transition-colors duration-150 hover:bg-[var(--accent-primary-hover)] active:scale-[0.97]"
                  >
                    <Mail className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span>Send Email</span>
                  </a>
                )}

                {hasVerifiedPhone && profile.phone && (
                  <a
                    href={`tel:${profile.phone.number}`}
                    aria-label={`Call ${profile.phone.number}`}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[var(--border-control)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] active:scale-[0.97]"
                  >
                    <Phone className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span>Call {profile.phone.number}</span>
                  </a>
                )}

                {showCopyEmail && (
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[var(--border-control)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] active:scale-[0.97]"
                  >
                    {copied ? (
                      <>
                        <Check
                          className="h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                )}
              </div>

              {showCopyEmail && (
                <span className="sr-only" aria-live="polite">
                  {copied ? 'Email copied to clipboard' : ''}
                </span>
              )}
            </div>

            <div className="flex min-w-0 flex-col gap-3 md:col-span-5">
              {profile.socials.map((social) =>
                social.href ? (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.label} profile (opens in a new tab)`}
                    className="group studio-subtle flex min-h-[64px] items-center justify-between gap-4 rounded-xl p-4 transition-colors duration-150 hover:border-[var(--accent-primary)]"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--accent-primary)]">
                        <SocialIcon icon={social.icon} className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-display text-sm font-bold text-[var(--text-primary)]">
                          {social.label}
                        </p>
                        <p className="truncate text-xs text-[var(--text-muted)]">
                          {social.subtitle}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="arrow-shift-up-right h-4 w-4 shrink-0 text-[var(--text-muted)]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </a>
                ) : (
                  <div
                    key={social.id}
                    className="studio-subtle flex min-h-[64px] items-center justify-between gap-4 rounded-xl p-4"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)]">
                        <SocialIcon icon={social.icon} className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-display text-sm font-bold text-[var(--text-primary)]">
                          {social.label}
                        </p>
                        <p className="truncate font-mono text-xs text-[var(--text-muted)]">
                          {social.placeholderHandle}
                        </p>
                      </div>
                    </div>
                  </div>
                ),
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
