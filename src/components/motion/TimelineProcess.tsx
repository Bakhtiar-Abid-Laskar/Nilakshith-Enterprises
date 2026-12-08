'use client';

import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { useIsMounted, useReducedMotion } from '@/hooks/useReducedMotion';
import { MOTION } from '@/lib/motion';

export interface TimelineProcessProps {
  children: ReactNode;
  disabled?: boolean;
  className?: string;
}

export function TimelineProcess({
  children,
  disabled = false,
  className = '',
}: TimelineProcessProps) {
  const mounted = useIsMounted();
  const reducedMotion = useReducedMotion();

  return (
    <div className={`ne-timeline-shell${className ? ` ${className}` : ''}`}>
      <div className="ne-timeline-rail" aria-hidden="true">
        <div className="ne-timeline-rail__fill" />
      </div>
      {disabled || !mounted || reducedMotion || typeof IntersectionObserver === 'undefined' ? (
        children
      ) : (
        <motion.div
          initial={{ opacity: 0.99, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: MOTION.durations.base, ease: MOTION.ease.out }}
        >
          {children}
        </motion.div>
      )}
    </div>
  );
}
