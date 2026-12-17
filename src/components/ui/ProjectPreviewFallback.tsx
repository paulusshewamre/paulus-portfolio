import { Layers } from 'lucide-react';

interface ProjectPreviewFallbackProps {
  label?: string;
}

export function ProjectPreviewFallback({
  label = 'NO PREVIEW · ARCHITECTURE',
}: ProjectPreviewFallbackProps) {
  return (
    <div
      aria-hidden="true"
      className="flex aspect-[16/10] w-full flex-col items-center justify-center gap-2.5 rounded-xl border-[1.5px] border-dashed border-[var(--border-control)] bg-[var(--bg-surface-subtle)] p-4 text-center"
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)]">
        <Layers className="h-5 w-5" strokeWidth={1.75} />
      </span>
      <span className="font-mono text-[11px] font-medium uppercase tracking-[0.04em] text-[var(--text-muted)]">
        {label}
      </span>
    </div>
  );
}
