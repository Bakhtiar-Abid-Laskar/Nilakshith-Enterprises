'use client';

import { useRef, type ReactNode } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { canUseScrollTrigger, gsap, useGSAP } from '@/lib/gsap';
import { MOTION } from '@/lib/motion';

export interface ParallaxProps {
  children: ReactNode;
  speed?: number;
  scaleFrom?: number;
  disabled?: boolean;
  className?: string;
}

export function Parallax({
  children,
  speed = MOTION.distances.parallaxSlow,
  scaleFrom,
  disabled = false,
  className = '',
}: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || disabled || reducedMotion || !canUseScrollTrigger()) return;

      const mm = gsap.matchMedia();
      mm.add(
        {
          desktop: '(min-width: 768px)',
          mobile: '(max-width: 767px)',
        },
        (context) => {
          const isMobile = Boolean(context.conditions?.mobile);
          const travel = isMobile ? Math.round(speed * 0.4) : speed;

          gsap.fromTo(
            el,
            {
              y: travel,
              scale: scaleFrom ?? 1,
            },
            {
              y: -travel,
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.65,
              },
            }
          );
        }
      );

      return () => mm.revert();
    },
    { scope: ref, dependencies: [speed, scaleFrom, disabled, reducedMotion] }
  );

  return (
    <div ref={ref} className={className || undefined}>
      {children}
    </div>
  );
}
