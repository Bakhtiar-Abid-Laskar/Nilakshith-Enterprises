'use client';

import { m } from 'motion/react';
import type { ReactNode } from 'react';
import { MOTION, hasBrowserIntersectionObserver } from '@/lib/motion';

export interface HeadingRevealProps {
  children: ReactNode;
  accentColor?: string;
  align?: 'left' | 'center';
  disabled?: boolean;
  className?: string;
}

export function HeadingReveal({
  children,
  accentColor,
  align = 'left',
  disabled = false,
  className = '',
}: HeadingRevealProps) {
  const active = !disabled && hasBrowserIntersectionObserver();
  return (
    <m.div
      data-reveal=""
      className={`ne-heading-reveal${className ? ` ${className}` : ''}`}
      initial={active ? { opacity: 0.99, y: 10 } : false}
      whileInView={active ? { opacity: 1, y: 0 } : undefined}
      viewport={MOTION.viewport}
      transition={{ duration: MOTION.durations.base, ease: MOTION.ease.out }}
    >
      <div>{children}</div>
      <m.span
        data-reveal=""
        className="ne-heading-underline"
        aria-hidden="true"
        initial={active ? { scaleX: 0 } : false}
        whileInView={active ? { scaleX: 1 } : undefined}
        viewport={MOTION.viewport}
        transition={{ duration: 0.32, delay: 0.06, ease: MOTION.ease.out }}
        style={{
          transformOrigin: align === 'center' ? 'center center' : 'left center',
          marginInline: align === 'center' ? 'auto' : undefined,
          backgroundColor: accentColor || 'var(--section-accent, var(--stripe-2))',
        }}
      />
    </m.div>
  );
}
