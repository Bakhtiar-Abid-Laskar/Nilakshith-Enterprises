'use client';

import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { useIsMounted, useReducedMotion } from '@/hooks/useReducedMotion';
import { MOTION } from '@/lib/motion';

export interface ImageRevealProps {
  children: ReactNode;
  curtain?: boolean;
  zoomSettle?: boolean;
  parallaxDistance?: number;
  disabled?: boolean;
  className?: string;
}

export function ImageReveal({
  children,
  disabled = false,
  className = '',
}: ImageRevealProps) {
  const mounted = useIsMounted();
  const reducedMotion = useReducedMotion();

  if (disabled || !mounted || reducedMotion || typeof IntersectionObserver === 'undefined') {
    return (
      <div className={className || undefined} style={{ overflow: 'hidden' }}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      className={className || undefined}
      style={{ overflow: 'hidden' }}
      initial={{ opacity: 0.92, scale: 0.97 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: MOTION.durations.slow, ease: MOTION.ease.out }}
    >
      {children}
    </motion.div>
  );
}
