import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LazyMotion, MotionConfig, domAnimation } from 'motion/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from '../App';
import { ProjectCard } from '../components/ui/ProjectCard';
import { projects } from '../data/projects';

function renderPortfolio() {
  return render(
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        <App />
      </LazyMotion>
    </MotionConfig>,
  );
}

describe('Personal Portfolio SPA — Phase 5.1 Content & Behavior', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.classList.remove('dark');
    document.documentElement.dataset.theme = 'light';
  });

  it('renders semantic landmarks, skip link, single h1, approved identity, and five sections', () => {
    renderPortfolio();

    expect(screen.getByRole('link', { name: /skip to main content/i })).toHaveAttribute(
      'href',
      '#main-content',
    );
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();

    const headingsLevel1 = screen.getAllByRole('heading', { level: 1 });
    expect(headingsLevel1).toHaveLength(1);
    expect(headingsLevel1[0]).toHaveTextContent('Paulus Shewamare');

    expect(screen.getByRole('link', { name: 'PS' })).toHaveAttribute('href', '#hero');
    expect(
      screen.getByText('Software Engineer | Backend, Full-Stack & Applied AI'),
    ).toBeInTheDocument();

    expect(screen.getByRole('heading', { level: 2, name: 'About Me' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Selected Projects' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Technical Skills' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Get in Touch' })).toBeInTheDocument();
  });

  it('renders Hero Current Focus with technical interests and without implying current employment', () => {
    renderPortfolio();

    const focusAside = screen.getByRole('complementary', {
      name: /current technical focus and academic background/i,
    });
    expect(within(focusAside).getByText('Backend Engineering')).toBeInTheDocument();
    expect(within(focusAside).getAllByText('Full-Stack Development')).toHaveLength(2);
    expect(within(focusAside).getByText('Applied AI & Machine Learning')).toBeInTheDocument();
    expect(within(focusAside).queryByText('[PLACEHOLDER: Availability]')).not.toBeInTheDocument();

    expect(within(focusAside).queryByText(/A2SV/i)).not.toBeInTheDocument();
    expect(within(focusAside).queryByText(/Prodigy InfoTech/i)).not.toBeInTheDocument();
    expect(within(focusAside).queryByText(/iCog Labs/i)).not.toBeInTheDocument();
  });

  it('renders education, three experiences newest-first, four certificates, and two languages in About Me', () => {
    renderPortfolio();

    const aboutSection = screen.getByRole('region', { name: 'About Me' });

    expect(
      within(aboutSection).getByText(
        'HiLCoE School of Computer Science and Technology, Addis Ababa, Ethiopia',
      ),
    ).toBeInTheDocument();
    expect(
      within(aboutSection).getByText('B.Sc. in Software Engineering · October 2023 – July 2027'),
    ).toBeInTheDocument();

    const expList = within(aboutSection).getByRole('list', {
      name: 'Professional experience',
    });
    const orderedExperiences = within(expList).getAllByRole('listitem');
    expect(orderedExperiences).toHaveLength(3);
    expect(orderedExperiences[0]).toHaveTextContent('A2SV (Africa to Silicon Valley)');
    expect(orderedExperiences[0]).toHaveTextContent('Software Engineering Trainee');
    expect(orderedExperiences[0]).toHaveTextContent('Remote');
    expect(orderedExperiences[1]).toHaveTextContent('Prodigy InfoTech');
    expect(orderedExperiences[1]).toHaveTextContent('Backend Developer Intern');
    expect(orderedExperiences[2]).toHaveTextContent('iCog Labs');
    expect(orderedExperiences[2]).toHaveTextContent('AI Intern');
    expect(orderedExperiences[2]).toHaveTextContent('Hybrid');

    expect(
      within(aboutSection).getByText(
        'Unsupervised Learning, Recommenders, and Reinforcement Learning',
      ),
    ).toBeInTheDocument();
    expect(within(aboutSection).getByText('React Foundations for Next.js')).toBeInTheDocument();
    expect(within(aboutSection).getByText('Advanced Learning Algorithms')).toBeInTheDocument();
    expect(
      within(aboutSection).getByText('CS50: Introduction to Computer Science'),
    ).toBeInTheDocument();

    expect(within(aboutSection).getByText('English')).toBeInTheDocument();
    expect(within(aboutSection).getByText('French')).toBeInTheDocument();
  });

  it('renders five non-featured projects with Crowdline, Finance Manager, and balanced grid', () => {
    renderPortfolio();

    const projectsSection = screen.getByRole('region', { name: 'Selected Projects' });
    const projectArticles = within(projectsSection).getAllByRole('article');
    expect(projectArticles).toHaveLength(5);
    expect(projects.some((p) => p.featured)).toBe(false);
    expect(within(projectsSection).queryByText('Featured')).not.toBeInTheDocument();

    expect(
      within(projectArticles[0]!).getByText('Crowdline — Event Ticketing Management System'),
    ).toBeInTheDocument();

    const financeCard = projectArticles[1]!;
    expect(
      within(financeCard).getByText(
        'Finance Manager — Full-Stack Personal Finance Management Application',
      ),
    ).toBeInTheDocument();
    expect(
      within(financeCard).getByText(
        /A full-stack personal finance management application built with Next\.js, React, TypeScript, and PostgreSQL\./i,
      ),
    ).toBeInTheDocument();
    for (const tech of [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Prisma ORM',
      'PostgreSQL',
      'Better Auth',
      'Zod',
      'Resend',
      'Vercel',
    ]) {
      expect(within(financeCard).getByText(tech)).toBeInTheDocument();
    }
    expect(
      within(financeCard).getByRole('link', { name: /finance manager.*github/i }),
    ).toHaveAttribute('href', 'https://github.com/paulusshewamre/FinanceManager');
    expect(
      within(financeCard).getByRole('link', { name: /finance manager.*live demo/i }),
    ).toHaveAttribute('href', 'https://finance-manager-woad-nine.vercel.app/');
    expect(
      within(financeCard).getByRole('img', {
        name: /finance manager web application/i,
      }),
    ).toHaveAttribute('src', '/images/projects/finance-manager.webp');

    const gridContainer = projectsSection.querySelector('div.grid');
    expect(gridContainer?.className).toContain('lg:grid-cols-6');
  });

  it('renders all five approved skill categories with zero placeholders or percentage bars', () => {
    renderPortfolio();

    const skillsSection = screen.getByRole('region', { name: 'Technical Skills' });
    expect(within(skillsSection).getByText('Programming Languages')).toBeInTheDocument();
    expect(within(skillsSection).getByText('Frameworks & Libraries')).toBeInTheDocument();
    expect(within(skillsSection).getByText('Databases')).toBeInTheDocument();
    expect(within(skillsSection).getByText('AI & Machine Learning')).toBeInTheDocument();
    expect(within(skillsSection).getByText('Tools & Platforms')).toBeInTheDocument();

    expect(within(skillsSection).getByText('TypeScript')).toBeInTheDocument();
    expect(within(skillsSection).getByText('Go')).toBeInTheDocument();
    expect(within(skillsSection).getByText('Angular')).toBeInTheDocument();
    expect(within(skillsSection).getByText('Gin')).toBeInTheDocument();
    expect(within(skillsSection).getByText('PyTorch')).toBeInTheDocument();
    expect(within(skillsSection).getByText('Qdrant')).toBeInTheDocument();
    expect(within(skillsSection).getByText('Neo4j')).toBeInTheDocument();

    expect(within(skillsSection).queryByText(/\[PLACEHOLDER:/i)).not.toBeInTheDocument();
    expect(screen.queryByRole('progressbar')).not.toBeInTheDocument();
    expect(document.querySelector('progress')).toBeNull();
  });

  it('enables verified email, phone, and social links while keeping copy-email and resume disabled', () => {
    renderPortfolio();

    const contactSection = screen.getByRole('region', { name: 'Get in Touch' });

    const emailLink = within(contactSection).getByRole('link', {
      name: /send email to paulusshewamare@gmail\.com/i,
    });
    expect(emailLink).toHaveAttribute('href', 'mailto:paulusshewamare@gmail.com');

    const phoneLink = within(contactSection).getByRole('link', {
      name: /call \+251943322640/i,
    });
    expect(phoneLink).toHaveAttribute('href', 'tel:+251943322640');

    expect(within(contactSection).getByText('Addis Ababa, Ethiopia')).toBeInTheDocument();
    expect(within(contactSection).queryByText(/\[PLACEHOLDER:/i)).not.toBeInTheDocument();

    expect(screen.queryByRole('button', { name: /copy email/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /download resume/i })).not.toBeInTheDocument();

    const githubLinks = screen.getAllByRole('link', { name: /github profile/i });
    expect(githubLinks.length).toBeGreaterThanOrEqual(2);
    for (const link of githubLinks) {
      expect(link).toHaveAttribute('href', 'https://github.com/paulusshewamre');
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    }

    const linkedinLinks = screen.getAllByRole('link', { name: /linkedin profile/i });
    expect(linkedinLinks.length).toBeGreaterThanOrEqual(2);
    for (const link of linkedinLinks) {
      expect(link).toHaveAttribute('href', 'https://www.linkedin.com/in/paulus-shewamare');
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    }
  });

  it('toggles theme cleanly and persists selection in localStorage', async () => {
    const user = userEvent.setup();
    renderPortfolio();

    const toggle = screen.getByRole('button', { name: /switch to dark mode/i });
    await user.click(toggle);

    expect(document.documentElement).toHaveClass('dark');
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(window.localStorage.getItem('theme')).toBe('dark');

    await user.click(screen.getByRole('button', { name: /switch to light mode/i }));
    expect(document.documentElement).not.toHaveClass('dark');
    expect(window.localStorage.getItem('theme')).toBe('light');
  });

  it('opens MobileDrawer, closes on Escape, nav click, and backdrop click, and restores focus', async () => {
    const user = userEvent.setup();
    renderPortfolio();

    const menuButton = screen.getByRole('button', { name: /open navigation menu/i });
    await user.click(menuButton);
    expect(menuButton).toHaveAttribute('aria-expanded', 'true');

    await user.keyboard('{Escape}');
    await waitFor(() =>
      expect(screen.queryByRole('dialog', { name: /mobile navigation/i })).not.toBeInTheDocument(),
    );
    expect(menuButton).toHaveFocus();

    await user.click(menuButton);
    const dialog = screen.getByRole('dialog', { name: /mobile navigation/i });
    await user.click(within(dialog).getByRole('link', { name: /projects/i }));
    await waitFor(() =>
      expect(screen.queryByRole('dialog', { name: /mobile navigation/i })).not.toBeInTheDocument(),
    );

    await user.click(menuButton);
    const reopenedDialog = screen.getByRole('dialog', { name: /mobile navigation/i });
    const scrim = reopenedDialog.querySelector('[aria-hidden="true"]');
    expect(scrim).not.toBeNull();
    await user.click(scrim!);
    await waitFor(() =>
      expect(screen.queryByRole('dialog', { name: /mobile navigation/i })).not.toBeInTheDocument(),
    );
  });

  it('preserves featured ProjectCard rendering, safe external links, and image error fallback', () => {
    render(
      <ProjectCard
        project={{
          id: 'configured-sample',
          title: 'Configured Sample',
          description: 'Sample description',
          technologies: ['React'],
          featured: true,
          status: 'completed',
          fallbackLabel: 'NO PREVIEW · SAMPLE',
          image: {
            src: '/images/projects/missing.webp',
            alt: 'Configured sample preview',
          },
          repoUrl: 'https://github.com/example/repo',
          demoUrl: 'https://example.com/demo',
        }}
      />,
    );

    expect(screen.getByText('Featured')).toBeInTheDocument();
    expect(screen.getByText('Completed')).toBeInTheDocument();
    fireEvent.error(screen.getByRole('img', { name: 'Configured sample preview' }));
    expect(screen.getByText('NO PREVIEW · SAMPLE')).toBeInTheDocument();

    const githubLink = screen.getByRole('link', { name: /configured sample — github/i });
    const demoLink = screen.getByRole('link', { name: /configured sample — live demo/i });
    expect(githubLink).toHaveAttribute('target', '_blank');
    expect(githubLink).toHaveAttribute('rel', 'noopener noreferrer');
    expect(demoLink).toHaveAttribute('target', '_blank');
    expect(demoLink).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('supports reduced motion without hiding content', () => {
    const originalMatchMedia = window.matchMedia;
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query === '(prefers-reduced-motion: reduce)',
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }));

    renderPortfolio();
    expect(screen.getByRole('heading', { level: 1 })).toBeVisible();
    expect(screen.getByRole('heading', { level: 2, name: 'Selected Projects' })).toBeVisible();

    window.matchMedia = originalMatchMedia;
  });
});
