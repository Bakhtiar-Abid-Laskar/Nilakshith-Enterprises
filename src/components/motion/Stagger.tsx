'use client';

import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { useIsMounted, useReducedMotion } from '@/hooks/useReducedMotion';
import { MOTION } from '@/lib/motion';

export interface StaggerProps {
  children: ReactNode;
  stagger?: number;
  delay?: number;
  alternating?: boolean;
  disabled?: boolean;
  className?: string;
}

export function Stagger({
  children,
  delay = 0,
  disabled = false,
  className = '',
}: StaggerProps) {
  const mounted = useIsMounted();
  const reducedMotion = useReducedMotion();

  if (disabled || !mounted || typeof IntersectionObserver === 'undefined') {
    return <div className={className || undefined}>{children}</div>;
  }

  return (
    <motion.div
      className={className || undefined}
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0.99, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: MOTION.durations.base, delay, ease: MOTION.ease.out }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div data-stagger-item="" className={className || undefined}>
      {children}
    </div>
  );
}
