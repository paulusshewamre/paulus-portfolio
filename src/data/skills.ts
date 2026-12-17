import type { SkillCategory } from '../types/portfolio';

/**
 * Categorized technical skills loaded into 5 studio cards (`FR-SKILL-001`..`003`).
 * No proficiency percentages, star ratings, skill levels, or filter state.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    icon: 'code',
    items: [
      { name: 'Python', iconKey: 'terminal' },
      { name: 'JavaScript', iconKey: 'code' },
      { name: 'TypeScript', iconKey: 'code' },
      { name: 'Go', iconKey: 'terminal' },
      { name: 'C#', iconKey: 'braces' },
    ],
  },
  {
    id: 'frameworks',
    title: 'Frameworks & Libraries',
    icon: 'layers',
    items: [
      { name: 'React', iconKey: 'code' },
      { name: 'Angular', iconKey: 'layers' },
      { name: 'Django', iconKey: 'layers' },
      { name: '.NET', iconKey: 'layers' },
      { name: 'Gin', iconKey: 'layers' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    icon: 'database',
    items: [
      { name: 'PostgreSQL', iconKey: 'database' },
      { name: 'SQL', iconKey: 'database' },
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    icon: 'cpu',
    items: [
      { name: 'Machine Learning', iconKey: 'cpu' },
      { name: 'scikit-learn', iconKey: 'cpu' },
      { name: 'PyTorch', iconKey: 'cpu' },
      { name: 'Knowledge Graphs', iconKey: 'sparkles' },
      { name: 'LLM Concepts', iconKey: 'sparkles' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    icon: 'wrench',
    items: [
      { name: 'Git', iconKey: 'terminal' },
      { name: 'Docker', iconKey: 'wrench' },
      { name: 'Qdrant', iconKey: 'database' },
      { name: 'Neo4j', iconKey: 'database' },
    ],
  },
];
