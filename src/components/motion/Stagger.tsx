'use client';

import { useRef, type ReactNode } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { canUseScrollTrigger, gsap, useGSAP } from '@/lib/gsap';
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
  stagger = MOTION.stagger.base,
  delay = 0,
  alternating = false,
  disabled = false,
  className = '',
}: StaggerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container || disabled || !canUseScrollTrigger()) return;

      const items = Array.from(container.querySelectorAll<HTMLElement>('[data-stagger-item]'));
      const targets =
        items.length > 0
          ? items
          : Array.from(container.children).filter(
              (el): el is HTMLElement => el instanceof HTMLElement
            );
      if (targets.length === 0) return;

      const mm = gsap.matchMedia();
      mm.add(
        {
          desktop: '(min-width: 768px)',
          mobile: '(max-width: 767px)',
        },
        (context) => {
          const isMobile = Boolean(context.conditions?.mobile);
          const yDist = isMobile ? MOTION.distances.mobileY : MOTION.distances.desktopY;

          targets.forEach((item, index) => {
            const rect = item.getBoundingClientRect();
            const isAboveFold = rect.top < window.innerHeight * 0.92;

            if (reducedMotion) {
              if (isAboveFold) return;
              gsap.from(item, {
                opacity: 0,
                duration: 0.25,
                ease: 'power1.out',
                clearProps: 'opacity',
                scrollTrigger: {
                  trigger: item,
                  start: 'top 92%',
                  once: true,
                },
              });
              return;
            }

            const mode = index % 3;
            const xOffset = alternating && !isMobile ? (mode === 0 ? -18 : mode === 1 ? 0 : 18) : 0;
            const yOffset = alternating && !isMobile && mode !== 1 ? 14 : isAboveFold ? 14 : yDist;

            gsap.from(item, {
              opacity: isAboveFold ? 1 : 0,
              x: isAboveFold ? 0 : xOffset,
              y: yOffset,
              scale: isAboveFold ? 0.985 : 0.96,
              duration: isAboveFold ? 0.45 : MOTION.durations.base,
              delay: delay + Math.min((index % 3) * stagger, 0.24),
              ease: MOTION.ease.gsap,
              clearProps: 'transform,opacity',
              scrollTrigger: isAboveFold
                ? undefined
                : {
                    trigger: item,
                    start: 'top 90%',
                    once: true,
                  },
            });
          });
        }
      );

      return () => mm.revert();
    },
    { scope: containerRef, dependencies: [stagger, delay, alternating, disabled, reducedMotion] }
  );

  return (
    <div ref={containerRef} className={className || undefined}>
      {children}
    </div>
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
