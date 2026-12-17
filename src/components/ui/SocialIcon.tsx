import { Github, Globe, Linkedin, Mail } from 'lucide-react';
import type { SocialIconKey } from '../../types/portfolio';

interface SocialIconProps {
  icon: SocialIconKey;
  className?: string;
}

export function SocialIcon({ icon, className = 'h-4 w-4 shrink-0' }: SocialIconProps) {
  switch (icon) {
    case 'github':
      return <Github className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'linkedin':
      return <Linkedin className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'mail':
      return <Mail className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'globe':
    default:
      return <Globe className={className} strokeWidth={1.75} aria-hidden="true" />;
  }
}
