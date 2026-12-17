import {
  Braces,
  Code2,
  Cpu,
  Database,
  Layers,
  Sparkles,
  Terminal,
  Wrench,
} from 'lucide-react';
import type { SkillIconKey } from '../../types/portfolio';

interface SkillIconProps {
  iconKey?: SkillIconKey;
  className?: string;
}

export function SkillIcon({ iconKey = 'code', className = 'h-4 w-4 shrink-0' }: SkillIconProps) {
  switch (iconKey) {
    case 'terminal':
      return <Terminal className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'braces':
      return <Braces className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'layers':
      return <Layers className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'database':
      return <Database className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'cpu':
      return <Cpu className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'wrench':
      return <Wrench className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'code':
    default:
      return <Code2 className={className} strokeWidth={1.75} aria-hidden="true" />;
  }
}

interface SkillBadgeProps {
  name: string;
  iconKey?: SkillIconKey;
}

export function SkillBadge({ name, iconKey }: SkillBadgeProps) {
  return (
    <li className="inline-flex min-h-[44px] max-w-full items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-sm font-medium text-[var(--text-primary)] dark:bg-[var(--bg-surface-subtle)] md:min-h-[40px]">
      <SkillIcon
        iconKey={iconKey}
        className="h-4 w-4 shrink-0 text-[var(--accent-primary)]"
      />
      <span className="break-words">{name}</span>
    </li>
  );
}
