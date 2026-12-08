'use client';

import { useRef, type ReactNode } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { canUseScrollTrigger, gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';

export interface VelocityMarqueeProps {
  children: ReactNode;
  durationSec?: number;
  disabled?: boolean;
  className?: string;
}

export function VelocityMarquee({
  children,
  durationSec = 28,
  disabled = false,
  className = '',
}: VelocityMarqueeProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const wrap = wrapRef.current;
      if (!wrap || disabled || reducedMotion || !canUseScrollTrigger()) return;

      const track = wrap.querySelector<HTMLElement>('.brands-track');
      if (!track) return;

      gsap.from(wrap, {
        opacity: 0,
        duration: 0.65,
        ease: 'power2.out',
        clearProps: 'opacity',
        scrollTrigger: {
          trigger: wrap,
          start: 'top 92%',
          once: true,
        },
      });

      const marqueeTween = gsap.to(track, {
        xPercent: -50,
        duration: durationSec,
        ease: 'none',
        repeat: -1,
      });

      const boostTrigger = ScrollTrigger.create({
        trigger: wrap,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 700, 1.8);
          gsap.to(marqueeTween, {
            timeScale: boost,
            duration: 0.35,
            overwrite: true,
            onComplete: () => {
              gsap.to(marqueeTween, { timeScale: 1, duration: 0.9, overwrite: 'auto' });
            },
          });
        },
      });

      const onEnter = () => marqueeTween.pause();
      const onLeave = () => marqueeTween.resume();
      wrap.addEventListener('mouseenter', onEnter);
      wrap.addEventListener('mouseleave', onLeave);

      return () => {
        wrap.removeEventListener('mouseenter', onEnter);
        wrap.removeEventListener('mouseleave', onLeave);
        boostTrigger.kill();
        marqueeTween.kill();
      };
    },
    { scope: wrapRef, dependencies: [durationSec, disabled, reducedMotion] }
  );

  return (
    <div
      ref={wrapRef}
      className={`brands-track-wrapper ne-velocity-marquee${className ? ` ${className}` : ''}`}
    >
      {children}
    </div>
  );
}
