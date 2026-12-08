'use client';

import { useRef, type ReactNode } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { canUseScrollTrigger, gsap, useGSAP } from '@/lib/gsap';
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
  stagger = MOTION.stagger.strip,
  parallax = false,
  disabled = false,
  className = '',
}: StripWipeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const el = containerRef.current;
      if (!el || disabled || !canUseScrollTrigger()) return;

      const bars = Array.from(el.querySelectorAll<HTMLElement>('[data-strip-bar], .stripe, span'));
      const targets = bars.length > 0 ? bars : [el];

      if (reducedMotion) {
        gsap.from(el, {
          opacity: 0.35,
          duration: 0.25,
          clearProps: 'opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 92%',
            once: true,
          },
        });
        return;
      }

      gsap.fromTo(
        targets,
        {
          scaleX: 0,
          transformOrigin: direction === 'right' ? 'right center' : 'left center',
        },
        {
          scaleX: 1,
          duration: MOTION.durations.wipe,
          stagger,
          ease: MOTION.ease.gsap,
          clearProps: 'transform,transformOrigin',
          scrollTrigger: {
            trigger: el,
            start: 'top 92%',
            once: true,
          },
        }
      );

      if (parallax && typeof window.matchMedia === 'function') {
        const mm = gsap.matchMedia();
        mm.add(
          {
            desktop: '(min-width: 768px)',
            mobile: '(max-width: 767px)',
          },
          (ctx) => {
            const isMobile = Boolean(ctx.conditions?.mobile);
            const yTravel = isMobile ? 6 : 16;
            gsap.fromTo(
              el,
              { y: yTravel },
              {
                y: -yTravel,
                ease: 'none',
                scrollTrigger: {
                  trigger: el,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 0.7,
                },
              }
            );
          }
        );
        return () => mm.revert();
      }
    },
    { scope: containerRef, dependencies: [direction, stagger, parallax, disabled, reducedMotion] }
  );

  return (
    <div ref={containerRef} className={className || undefined}>
      {children}
    </div>
  );
}
