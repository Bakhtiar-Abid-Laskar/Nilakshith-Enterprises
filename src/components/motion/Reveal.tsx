'use client';

import { useRef, type ReactNode } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { canUseScrollTrigger, gsap, useGSAP } from '@/lib/gsap';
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
  const scopeRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const el = scopeRef.current;
      if (!el || disabled || !canUseScrollTrigger()) return;

      const isAlreadyVisible = el.getBoundingClientRect().top < window.innerHeight * 0.9;
      if (immediate) {
        if (reducedMotion) return;
        const yShift = variant === 'mask' || variant === 'up' ? 10 : 0;
        if (yShift === 0 && variant !== 'scale') return;
        gsap.from(el, {
          y: yShift,
          scale: variant === 'scale' ? 0.97 : 1,
          duration: Math.min(duration, 0.48),
          delay,
          ease: MOTION.ease.gsap,
          clearProps: 'transform',
        });
        return;
      }

      if (reducedMotion) {
        if (isAlreadyVisible) return;
        gsap.from(el, {
          opacity: 0,
          duration: 0.25,
          delay,
          ease: 'power1.out',
          clearProps: 'opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
        });
        return;
      }

      const mm = gsap.matchMedia();
      mm.add(
        {
          desktop: '(min-width: 768px)',
          mobile: '(max-width: 767px)',
        },
        (context) => {
          const isMobile = Boolean(context.conditions?.mobile);
          const dist = distance ?? (isMobile ? MOTION.distances.mobileY : MOTION.distances.desktopY);
          const xDist = isMobile ? 16 : MOTION.distances.x;

          const fromVars: gsap.TweenVars = {
            opacity: isAlreadyVisible ? 1 : 0,
            duration: isAlreadyVisible ? Math.min(duration, 0.45) : duration,
            delay,
            ease: MOTION.ease.gsap,
            clearProps: 'transform,opacity,clipPath',
          };

          if (variant === 'up') fromVars.y = isAlreadyVisible ? Math.min(dist, 14) : dist;
          else if (variant === 'left') fromVars.x = isAlreadyVisible ? -10 : -xDist;
          else if (variant === 'right') fromVars.x = isAlreadyVisible ? 10 : xDist;
          else if (variant === 'scale') {
            fromVars.scale = isAlreadyVisible ? 0.985 : 0.96;
            fromVars.y = isMobile ? 10 : 16;
          } else if (variant === 'mask') {
            fromVars.clipPath = isAlreadyVisible ? undefined : 'inset(0 0 100% 0)';
            fromVars.y = isMobile ? 12 : 20;
          }

          if (!isAlreadyVisible) {
            fromVars.scrollTrigger = {
              trigger: el,
              start: 'top 88%',
              once: true,
            };
          }

          gsap.from(el, fromVars);
        }
      );

      return () => mm.revert();
    },
    { scope: scopeRef, dependencies: [variant, delay, duration, distance, immediate, disabled, reducedMotion] }
  );

  return (
    <div ref={scopeRef} className={className || undefined}>
      {children}
    </div>
  );
}
