import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '../../types/portfolio';
import { StatusBadge } from './StatusBadge';
import { ProjectPreviewFallback } from './ProjectPreviewFallback';

interface ProjectCardProps {
  project: ProjectItem;
}

function ProjectMedia({ project }: ProjectCardProps) {
  const [imageError, setImageError] = useState(false);

  if (!project.image || imageError) {
    return <ProjectPreviewFallback label={project.fallbackLabel} />;
  }

  return (
    <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)]">
      <img
        src={project.image.src}
        alt={project.image.alt}
        width={800}
        height={500}
        loading={project.featured ? 'eager' : 'lazy'}
        decoding="async"
        onError={() => setImageError(true)}
        className="project-card-media h-full w-full object-cover"
      />
    </div>
  );
}

function ProjectLinks({ project }: ProjectCardProps) {
  if (!project.repoUrl && !project.demoUrl) {
    return null;
  }

  return (
    <div className="mt-auto flex flex-wrap gap-3 border-t border-[var(--border-subtle)] pt-4">
      {project.repoUrl && (
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title} — GitHub repository (opens in a new tab)`}
          className="group inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[var(--border-control)] bg-[var(--bg-surface-subtle)] px-3.5 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent-primary)] hover:bg-[var(--accent-primary-tint)] active:scale-[0.97]"
        >
          <span>GitHub</span>
          <ArrowUpRight className="arrow-shift-up-right h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
        </a>
      )}
      {project.demoUrl && (
        <a
          href={project.demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title} — Live demo (opens in a new tab)`}
          className="group inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[var(--border-control)] bg-[var(--bg-surface-subtle)] px-3.5 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent-primary)] hover:bg-[var(--accent-primary-tint)] active:scale-[0.97]"
        >
          <span>Live Demo</span>
          <ArrowUpRight className="arrow-shift-up-right h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
        </a>
      )}
    </div>
  );
}

export function ProjectCard({ project }: ProjectCardProps) {
  if (project.featured) {
    return (
      <article className="project-card-interactive studio-surface col-span-full grid grid-cols-1 gap-5 rounded-2xl p-5 sm:p-6 md:grid-cols-12 md:items-stretch lg:gap-7 lg:p-7">
        <div className="min-w-0 md:col-span-6">
          <ProjectMedia project={project} />
        </div>

        <div className="flex min-w-0 flex-col md:col-span-6">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-md bg-[var(--accent-primary-tint)] px-2.5 py-1 font-mono text-xs font-medium leading-none text-[var(--accent-primary)]">
              Featured
            </span>
            {project.status && <StatusBadge status={project.status} />}
          </div>

          <h3 className="font-display text-[clamp(1.375rem,1.4vw+0.85rem,1.75rem)] font-bold leading-[1.2] tracking-[-0.02em] text-[var(--text-primary)]">
            {project.title}
          </h3>

          <p className="mt-3 max-w-[65ch] text-base leading-[1.65] text-[var(--text-secondary)]">
            {project.description}
          </p>

          <ul className="mt-4 mb-5 flex flex-wrap gap-2" aria-label={`Technologies used in ${project.title}`}>
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--text-secondary)]"
              >
                {tech}
              </li>
            ))}
          </ul>

          <ProjectLinks project={project} />
        </div>
      </article>
    );
  }

  return (
    <article className="project-card-interactive studio-surface flex h-full min-w-0 flex-col rounded-2xl p-5 sm:p-6">
      <div className="mb-5">
        <ProjectMedia project={project} />
      </div>

      {project.status && (
        <div className="mb-3">
          <StatusBadge status={project.status} />
        </div>
      )}

      <h3 className="font-display text-[clamp(1.125rem,0.5vw+1rem,1.25rem)] font-bold leading-[1.28] tracking-[-0.015em] text-[var(--text-primary)]">
        {project.title}
      </h3>

      <p className="mt-2.5 max-w-[65ch] text-base leading-[1.65] text-[var(--text-secondary)]">
        {project.description}
      </p>

      <ul className="mt-4 mb-5 flex flex-wrap gap-2" aria-label={`Technologies used in ${project.title}`}>
        {project.technologies.map((tech) => (
          <li
            key={tech}
            className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--text-secondary)]"
          >
            {tech}
          </li>
        ))}
      </ul>

      <ProjectLinks project={project} />
    </article>
  );
}
