import { useCallback, useRef, useState } from 'react';
import { Footer } from './components/layout/Footer';
import { MobileDrawer } from './components/layout/MobileDrawer';
import { Navbar } from './components/layout/Navbar';
import { useTheme } from './hooks/useTheme';
import { About } from './sections/About';
import { Contact } from './sections/Contact';
import { Hero } from './sections/Hero';
import { Projects } from './sections/Projects';
import { Skills } from './sections/Skills';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const handleOpenDrawer = useCallback(() => setDrawerOpen(true), []);
  const handleCloseDrawer = useCallback(() => setDrawerOpen(false), []);

  return (
    <div className="flex min-h-[100dvh] flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-[var(--accent-primary)] focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-[var(--accent-primary-fg)] focus:shadow-lg"
      >
        Skip to main content
      </a>

      <div
        inert={drawerOpen || undefined}
        className="flex flex-1 flex-col"
      >
        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          drawerOpen={drawerOpen}
          onOpenDrawer={handleOpenDrawer}
          menuButtonRef={menuButtonRef}
        />

        <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
          <Hero />
          <About />
          <Projects />
          <Skills />
          <Contact />
        </main>

        <Footer />
      </div>

      <MobileDrawer
        isOpen={drawerOpen}
        onClose={handleCloseDrawer}
        theme={theme}
        onToggleTheme={toggleTheme}
        returnFocusRef={menuButtonRef}
      />
    </div>
  );
}

export default App;
