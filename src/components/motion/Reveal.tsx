'use client';

import { m } from 'motion/react';
import { type ReactNode } from 'react';
import { MOTION, hasBrowserIntersectionObserver } from '@/lib/motion';

export type MotionRevealVariant = 'up' | 'scale' | 'fade' | 'mask' | 'left' | 'right';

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
  if (disabled) {
    return <m.div className={className || undefined}>{children}</m.div>;
  }

  // Never hide hero / above-fold LCP content
  if (immediate) {
    const initialTransform =
      variant === 'up' || variant === 'mask'
        ? { y: 8 }
        : variant === 'scale'
          ? { scale: 0.98 }
          : {};

    return (
      <m.div
        className={className || undefined}
        initial={{ opacity: 1, ...initialTransform }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{
          duration: Math.min(duration, MOTION.durations.base),
          delay,
          ease: MOTION.ease.out,
        }}
      >
        {children}
      </m.div>
    );
  }

  const canObserve = hasBrowserIntersectionObserver();
  const dist = distance ?? 12;
  const initialState: Record<string, number | string> = {
    opacity: variant === 'fade' ? 0.9 : 0.99,
  };

  if (variant === 'up' || variant === 'mask') initialState.y = dist;
  else if (variant === 'left') initialState.x = -MOTION.distances.x;
  else if (variant === 'right') initialState.x = MOTION.distances.x;
  else if (variant === 'scale') {
    initialState.scale = 0.97;
    initialState.y = 8;
  }

  return (
    <m.div
      data-reveal=""
      className={className || undefined}
      initial={canObserve ? initialState : false}
      whileInView={canObserve ? { opacity: 1, x: 0, y: 0, scale: 1 } : undefined}
      viewport={MOTION.viewport}
      transition={{ duration, delay, ease: MOTION.ease.out }}
    >
      {children}
    </m.div>
  );
}
