import type { ReactNode } from 'react';
import { m, useReducedMotion, type Variants } from 'motion/react';

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

// Non-uniform shrinking delays capped well within 350ms (`ANIM-03`, `choreograph`).
const ITEM_DELAYS = [0, 0.045, 0.085, 0.12, 0.15];

const itemVariants: Variants = {
  hidden: { opacity: 0.01, y: 10 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.34,
      delay: ITEM_DELAYS[index] ?? 0.15,
      ease: EASE_OUT,
    },
  }),
};

interface StaggerItemProps {
  index: number;
  children: ReactNode;
  className?: string;
}

export function StaggerItem({ index, children, className }: StaggerItemProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <m.div
      className={className}
      custom={index}
      variants={itemVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.05 }}
    >
      {children}
    </m.div>
  );
}
