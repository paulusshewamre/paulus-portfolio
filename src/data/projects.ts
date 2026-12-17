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
      'A full-stack event ticketing management platform built with Go, Gin, GORM, Angular, and PostgreSQL. Includes a Go REST API, SkyPay payment gateway integration, Cloudflare R2 object storage support, and a containerized development and deployment setup.',
    technologies: [
      'Go',
      'Gin',
      'GORM',
      'Angular',
      'PostgreSQL',
      'SkyPay',
      'Vercel',
      'Cloudflare R2',
    ],
    fallbackLabel: 'NO PREVIEW · CROWDLINE',
    image: {
      src: '/images/projects/crowdline.webp',
      alt: 'Crowdline event ticketing web application showing the public event discovery interface',
    },
    repoUrl: 'https://github.com/paulusshewamre/paulus-portfolio',
    demoUrl: 'https://crowdlineticketingsystem.vercel.app/',
  },
  {
    id: 'financial-manager',
    title: 'Finance Manager — Full-Stack Personal Finance Management Application',
    description:
      'A full-stack personal finance management application built with Next.js, React, TypeScript, and PostgreSQL. It provides income and expense tracking, budget management, savings goals, secure authentication, and interactive financial analytics backed by Prisma ORM.',
    technologies: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Prisma ORM',
      'PostgreSQL',
      'Better Auth',
      'Zod',
      'Resend',
      'Vercel',
    ],
    fallbackLabel: 'NO PREVIEW · FINANCE MANAGER',
    image: {
      src: '/images/projects/finance-manager.webp',
      alt: 'Finance Manager web application showing the landing interface and live financial overview snapshot',
    },
    repoUrl: 'https://github.com/paulusshewamre/FinanceManager',
    demoUrl: 'https://finance-manager-woad-nine.vercel.app/',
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
