'use client';

import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { useIsMounted, useReducedMotion } from '@/hooks/useReducedMotion';
import { MOTION } from '@/lib/motion';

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
  const mounted = useIsMounted();
  const reducedMotion = useReducedMotion();

  if (disabled || !mounted || typeof IntersectionObserver === 'undefined') {
    return (
      <div className={`ne-heading-reveal${className ? ` ${className}` : ''}`}>
        <div>{children}</div>
        <span
          className="ne-heading-underline"
          aria-hidden="true"
          style={{
            marginInline: align === 'center' ? 'auto' : undefined,
            backgroundColor: accentColor || 'var(--section-accent, var(--stripe-2))',
          }}
        />
      </div>
    );
  }

  return (
    <motion.div
      className={`ne-heading-reveal${className ? ` ${className}` : ''}`}
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0.99, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: MOTION.durations.base, ease: MOTION.ease.out }}
    >
      <div>{children}</div>
      <span
        className="ne-heading-underline"
        aria-hidden="true"
        style={{
          marginInline: align === 'center' ? 'auto' : undefined,
          backgroundColor: accentColor || 'var(--section-accent, var(--stripe-2))',
        }}
      />
    </motion.div>
  );
}
