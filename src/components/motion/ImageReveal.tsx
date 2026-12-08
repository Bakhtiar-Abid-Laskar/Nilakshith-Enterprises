'use client';

import { useRef, type ReactNode } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { canUseScrollTrigger, gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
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
  curtain = true,
  zoomSettle = true,
  parallaxDistance = 14,
  disabled = false,
  className = '',
}: ImageRevealProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const outer = outerRef.current;
      const inner = innerRef.current;
      if (!outer || !inner || disabled || !canUseScrollTrigger()) return;

      if (reducedMotion) {
        gsap.from(outer, {
          opacity: 0,
          duration: 0.25,
          ease: 'power1.out',
          clearProps: 'opacity',
          scrollTrigger: {
            trigger: outer,
            start: 'top 90%',
            once: true,
          },
        });
        return;
      }

      if (curtain) {
        gsap.from(outer, {
          clipPath: 'inset(0 0 100% 0 round 16px)',
          opacity: 0.2,
          duration: MOTION.durations.slow,
          ease: MOTION.ease.gsap,
          clearProps: 'clipPath,opacity',
          scrollTrigger: {
            trigger: outer,
            start: 'top 88%',
            once: true,
          },
        });
      }

      const mm = gsap.matchMedia();
      mm.add(
        {
          desktop: '(min-width: 768px)',
          mobile: '(max-width: 767px)',
        },
        (context) => {
          const isMobile = Boolean(context.conditions?.mobile);
          const travel = isMobile ? Math.round(parallaxDistance * 0.4) : parallaxDistance;
          gsap.fromTo(
            inner,
            {
              scale: zoomSettle ? (isMobile ? 1.04 : 1.09) : 1,
              y: -travel,
            },
            {
              scale: 1,
              y: travel,
              ease: 'none',
              scrollTrigger: {
                trigger: outer,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.7,
              },
            }
          );
        }
      );

      return () => mm.revert();
    },
    { scope: outerRef, dependencies: [curtain, zoomSettle, parallaxDistance, disabled, reducedMotion] }
  );

  return (
    <div
      ref={outerRef}
      className={className || undefined}
      style={{ overflow: 'hidden' }}
      onLoad={() => ScrollTrigger.refresh()}
    >
      <div ref={innerRef}>{children}</div>
    </div>
  );
}
