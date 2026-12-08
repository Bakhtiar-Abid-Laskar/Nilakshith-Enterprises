'use client';

import { motion } from 'motion/react';
import { type ReactNode } from 'react';
import { useIsMounted, useReducedMotion } from '@/hooks/useReducedMotion';
import { MOTION } from '@/lib/motion';

export type MotionRevealVariant = 'up' | 'left' | 'right' | 'mask' | 'scale' | 'fade';

export interface MotionRevealProps {
  children: ReactNode;
  variant?: MotionRevealVariant;
  delay?: number;
  duration?: number;
  distance?: number;
  immediate?: boolean;
  disabled?: boolean;
  className?: string;
}

export function Reveal({
  children,
  variant = 'up',
  delay = 0,
  duration = MOTION.durations.base,
  distance,
  immediate = false,
  disabled = false,
  className = '',
}: MotionRevealProps) {
  const mounted = useIsMounted();
  const reducedMotion = useReducedMotion();

  if (disabled || !mounted || typeof IntersectionObserver === 'undefined') {
    return <div className={className || undefined}>{children}</div>;
  }

  // Never hide hero / above-fold LCP content or move under reduced-motion
  if (immediate || reducedMotion) {
    const initialTransform =
      !reducedMotion && variant === 'up' ? { y: 8 } : !reducedMotion && variant === 'scale' ? { scale: 0.98 } : {};

    return (
      <motion.div
        className={className || undefined}
        initial={{ opacity: 1, ...initialTransform }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: Math.min(duration, 0.24), delay, ease: MOTION.ease.out }}
      >
        {children}
      </motion.div>
    );
  }

  const dist = distance ?? MOTION.distances.mobileY;
  const initialState: Record<string, number | string> = { opacity: 1 };
  if (variant === 'up' || variant === 'mask') initialState.y = dist;
  else if (variant === 'left') initialState.x = -MOTION.distances.x;
  else if (variant === 'right') initialState.x = MOTION.distances.x;
  else if (variant === 'scale') {
    initialState.scale = 0.97;
    initialState.y = 6;
  }

  return (
    <motion.div
      className={className || undefined}
      initial={initialState}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration, delay, ease: MOTION.ease.out }}
    >
      {children}
    </motion.div>
  );
}
