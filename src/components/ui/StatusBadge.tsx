import { CheckCircle2, Clock, FlaskConical } from 'lucide-react';
import type { ProjectStatus } from '../../types/portfolio';

interface StatusBadgeProps {
  status: ProjectStatus;
}

const STATUS_CONFIG: Record<
  ProjectStatus,
  {
    label: string;
    fg: string;
    bg: string;
    Icon: typeof CheckCircle2;
  }
> = {
  completed: {
    label: 'Completed',
    fg: 'var(--status-completed-fg)',
    bg: 'var(--status-completed-bg)',
    Icon: CheckCircle2,
  },
  ongoing: {
    label: 'Ongoing',
    fg: 'var(--status-ongoing-fg)',
    bg: 'var(--status-ongoing-bg)',
    Icon: Clock,
  },
  experimental: {
    label: 'Experimental',
    fg: 'var(--status-experimental-fg)',
    bg: 'var(--status-experimental-bg)',
    Icon: FlaskConical,
  },
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const { label, fg, bg, Icon } = STATUS_CONFIG[status];

  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-xs font-medium leading-none"
      style={{ color: fg, backgroundColor: bg }}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
