import type { ProfileData } from '../types/portfolio';

/**
 * Portfolio profile, education, experience, certificates, languages, contact,
 * and résumé configuration.
 *
 * Remaining placeholders/unconfirmed items:
 * - `availability` (`[PLACEHOLDER: Availability]`)
 * - `socials[].href` (GitHub and LinkedIn URLs awaiting owner links — OQ-002)
 * - `resume.enabled` (remains `false` until verified PDF is supplied — OQ-006)
 */
export const profile: ProfileData = {
  fullName: 'Paulus Shewamare',
  brandMark: 'PS',
  headline: 'Software Engineer | Backend, Full-Stack & Applied AI',
  heroIntro:
    "I'm a Software Engineering student at HiLCoE with experience in backend development, full-stack applications, and applied AI. Through professional internships, technical training, and independent projects, I've developed a foundation in software engineering, problem-solving, and machine learning. I'm passionate about building practical technology solutions and continuously expanding my engineering skills.",
  location: 'Addis Ababa, Ethiopia',
  availability: '[PLACEHOLDER: Availability]',
  currentFocus: [
    'Backend Engineering',
    'Full-Stack Development',
    'Applied AI & Machine Learning',
  ],
  email: {
    address: 'paulusshewamare@gmail.com',
    verified: true,
  },
  phone: {
    number: '+251943322640',
    verified: true,
  },
  features: {
    // Optional click-to-copy email (`FR-CONTACT-006`) disabled by default.
    copyEmail: false,
  },
  about: {
    paragraphs: [
      'I study Software Engineering at HiLCoE School of Computer Science and Technology in Addis Ababa, focusing on dependable backend services, structured full-stack applications, and applied AI systems.',
      'Across technical training and internships, I have worked with software engineering fundamentals, knowledge graph workflows, and hands-on backend implementation.',
    ],
    education: {
      institution: 'HiLCoE School of Computer Science and Technology',
      location: 'Addis Ababa, Ethiopia',
      degree: 'B.Sc. in Software Engineering',
      period: 'October 2023 – July 2027',
      expectedGraduation: '2027',
    },
    experienceHighlights: [
      {
        organization: 'A2SV (Africa to Silicon Valley)',
        role: 'Software Engineering Trainee',
        period: 'January 2026 – May 2026',
        arrangement: 'Remote',
        highlight:
          'Structured technical training focused on data structures, algorithms, programming exercises, problem-solving, and software engineering fundamentals.',
      },
      {
        organization: 'Prodigy InfoTech',
        role: 'Backend Developer Intern',
        period: 'January 2026 – February 2026',
        arrangement: 'Remote',
        highlight:
          'Participated in backend development tasks, applied programming and software development concepts, and practiced implementing backend functionality through hands-on technical work.',
      },
      {
        organization: 'iCog Labs',
        role: 'AI Intern',
        period: 'September 2025 – December 2025',
        arrangement: 'Hybrid',
        highlight:
          'Explored AI engineering applications involving knowledge graphs, AI assistants, and biomedical data. Gained exposure to Python, knowledge graph systems, LLM concepts, backend development, and data management workflows.',
      },
    ],
    certificates: [
      'Unsupervised Learning, Recommenders, and Reinforcement Learning',
      'React Foundations for Next.js',
      'Advanced Learning Algorithms',
      'CS50: Introduction to Computer Science',
    ],
    languages: ['English', 'French'],
  },
  resume: {
    enabled: false,
    url: '/resume/resume.pdf',
    fileName: 'resume.pdf',
  },
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      href: undefined,
      placeholderHandle: '[PLACEHOLDER: github.com/username]',
      subtitle: 'Repositories & open source',
      icon: 'github',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: undefined,
      placeholderHandle: '[PLACEHOLDER: linkedin.com/in/username]',
      subtitle: 'Professional profile',
      icon: 'linkedin',
    },
  ],
};
