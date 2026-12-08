'use client';

import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { useIsMounted, useReducedMotion } from '@/hooks/useReducedMotion';
import { MOTION } from '@/lib/motion';

export interface StripWipeProps {
  children: ReactNode;
  direction?: 'left' | 'right';
  stagger?: number;
  parallax?: boolean;
  disabled?: boolean;
  className?: string;
}

export function StripWipe({
  children,
  direction = 'left',
  disabled = false,
  className = '',
}: StripWipeProps) {
  const mounted = useIsMounted();
  const reducedMotion = useReducedMotion();

  if (disabled || !mounted || reducedMotion || typeof IntersectionObserver === 'undefined') {
    return <div className={className || undefined}>{children}</div>;
  }

  return (
    <motion.div
      className={className || undefined}
      style={{ transformOrigin: direction === 'right' ? 'right center' : 'left center' }}
      initial={{ scaleX: 0.92, opacity: 0.85 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: MOTION.durations.wipe, ease: MOTION.ease.out }}
    >
      {children}
    </motion.div>
  );
}
