export type SocialIconKey = 'github' | 'linkedin' | 'globe' | 'mail';

export interface SocialLinkItem {
  id: string;
  label: string;
  href?: string;
  placeholderHandle: string;
  subtitle: string;
  icon: SocialIconKey;
}

export interface ExperienceHighlight {
  organization: string;
  role: string;
  period: string;
  arrangement?: string;
  highlight: string;
  url?: string;
}

export interface ProfileData {
  fullName: string;
  brandMark: string;
  headline: string;
  heroIntro: string;
  location: string;
  availability: string;
  currentFocus: string[];
  email: {
    address: string;
    verified: boolean;
  };
  phone?: {
    number: string;
    verified: boolean;
  };
  features: {
    copyEmail: boolean;
  };
  about: {
    paragraphs: string[];
    education: {
      institution: string;
      location: string;
      degree: string;
      period: string;
      expectedGraduation: string;
    };
    experienceHighlights: ExperienceHighlight[];
    certificates: string[];
    languages: string[];
  };
  resume: {
    enabled: boolean;
    url: string;
    fileName: string;
  };
  socials: SocialLinkItem[];
}

export type ProjectStatus = 'completed' | 'ongoing' | 'experimental';

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  status?: ProjectStatus;
  featured?: boolean;
  fallbackLabel?: string;
  image?: {
    src: string;
    alt: string;
  };
  repoUrl?: string;
  demoUrl?: string;
}

export type SkillIconKey =
  | 'code'
  | 'terminal'
  | 'braces'
  | 'layers'
  | 'database'
  | 'cpu'
  | 'wrench'
  | 'sparkles';

export interface SkillCategory {
  id: string;
  title: string;
  icon: SkillIconKey;
  items: Array<{
    name: string;
    iconKey?: SkillIconKey;
  }>;
}
