import type { ProjectItem } from '../types/portfolio';

/**
 * Five configurable project entries rendered in natural array order (`FR-PROJECT-002`).
 *
 * Featured-project selection (`featured?: boolean`) is intentionally left
 * unassigned until explicitly approved by the portfolio owner (`OQ-005`).
 * Crowdline was formerly named DAFTECH.
 */
export const projects: ProjectItem[] = [
  {
    id: 'crowdline',
    title: 'Crowdline — Event Ticketing Management System',
    description:
      '[PLACEHOLDER: Verified project description for Crowdline (formerly DAFTECH).]',
    technologies: ['[PLACEHOLDER: Verified Stack]'],
    fallbackLabel: 'NO PREVIEW · CROWDLINE',
  },
  {
    id: 'financial-manager',
    title: 'Financial Manager — Income and Expense Management Application',
    description:
      '[PLACEHOLDER: Verified project description for Financial Manager.]',
    technologies: ['C#', '.NET'],
    fallbackLabel: 'NO PREVIEW · FINANCIAL MANAGER',
  },
  {
    id: 'project-3',
    title: '[PLACEHOLDER: Project 3 Title]',
    description: '[PLACEHOLDER: Verified project description.]',
    technologies: ['[PLACEHOLDER: Verified Stack]'],
    fallbackLabel: 'NO PREVIEW · PROJECT 03',
  },
  {
    id: 'project-4',
    title: '[PLACEHOLDER: Project 4 Title]',
    description: '[PLACEHOLDER: Verified project description.]',
    technologies: ['[PLACEHOLDER: Verified Stack]'],
    fallbackLabel: 'NO PREVIEW · PROJECT 04',
  },
  {
    id: 'project-5',
    title: '[PLACEHOLDER: Project 5 Title]',
    description: '[PLACEHOLDER: Verified project description.]',
    technologies: ['[PLACEHOLDER: Verified Stack]'],
    fallbackLabel: 'NO PREVIEW · PROJECT 05',
  },
];
