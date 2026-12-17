import type { ReactNode } from 'react';
import { m, useReducedMotion, type Variants } from 'motion/react';

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

const revealVariants: Variants = {
  hidden: { opacity: 0.01, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.38, ease: EASE_OUT },
  },
};

interface RevealProps {
  children: ReactNode;
  className?: string;
}

/**
 * Selective scroll-triggered entrance wrapper (`ANIM-02`).
 * Uses a low viewport threshold (`once: true, amount: 0.05`) so fast scrolling
 * never leaves tall sections invisible (`NFR-UX-003`).
 */
export function Reveal({ children, className }: RevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <m.div
      className={className}
      variants={revealVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.05 }}
    >
      {children}
    </m.div>
  );
}
