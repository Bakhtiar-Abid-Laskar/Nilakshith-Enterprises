'use client';

import { useRef, type ReactNode } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { canUseScrollTrigger, gsap, useGSAP } from '@/lib/gsap';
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
  const scopeRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const scope = scopeRef.current;
      const track = trackRef.current;
      if (!scope || !track || disabled || !canUseScrollTrigger()) return;

      const steps = Array.from(scope.querySelectorAll<HTMLElement>('.ne-stepped-process__item'));
      const bars = Array.from(scope.querySelectorAll<HTMLElement>('.ne-stepped-process__bar'));

      if (reducedMotion) {
        gsap.from(steps, {
          opacity: 0,
          duration: 0.25,
          stagger: 0.08,
          clearProps: 'opacity',
          scrollTrigger: {
            trigger: scope,
            start: 'top 90%',
            once: true,
          },
        });
        return;
      }

      gsap.fromTo(
        track,
        { scaleX: 0, transformOrigin: 'left center' },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: scope,
            start: 'top 80%',
            end: 'bottom 55%',
            scrub: 0.6,
          },
        }
      );

      if (steps.length > 0) {
        gsap.from(steps, {
          opacity: 0,
          y: 22,
          scale: 0.96,
          duration: MOTION.durations.base,
          stagger: MOTION.stagger.item,
          ease: MOTION.ease.gsap,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: scope,
            start: 'top 86%',
            once: true,
          },
        });
      }

      if (bars.length > 0) {
        gsap.fromTo(
          bars,
          { scaleX: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            duration: MOTION.durations.wipe,
            stagger: MOTION.stagger.strip,
            ease: MOTION.ease.gsap,
            clearProps: 'transform,transformOrigin',
            scrollTrigger: {
              trigger: scope,
              start: 'top 85%',
              once: true,
            },
          }
        );
      }
    },
    { scope: scopeRef, dependencies: [disabled, reducedMotion] }
  );

  return (
    <div ref={scopeRef} className={`ne-timeline-shell${className ? ` ${className}` : ''}`}>
      <div className="ne-timeline-rail" aria-hidden="true">
        <div ref={trackRef} className="ne-timeline-rail__fill" />
      </div>
      {children}
    </div>
  );
}
