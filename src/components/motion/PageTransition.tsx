'use client';

import { motion, MotionConfig } from 'motion/react';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { useIsMounted, useReducedMotion } from '@/hooks/useReducedMotion';
import { MOTION } from '@/lib/motion';

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const mounted = useIsMounted();
  const reducedMotion = useReducedMotion();

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        key={pathname}
        initial={mounted ? { opacity: 0.01, y: reducedMotion ? 0 : 8 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: reducedMotion ? 0.15 : MOTION.durations.fast,
          ease: MOTION.ease.out,
        }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
