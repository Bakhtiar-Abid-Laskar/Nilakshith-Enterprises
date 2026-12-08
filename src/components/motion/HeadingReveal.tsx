'use client';

import { useRef, type ReactNode } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { canUseScrollTrigger, gsap, useGSAP } from '@/lib/gsap';
import { MOTION } from '@/lib/motion';

export interface HeadingRevealProps {
  children: ReactNode;
  accentColor?: string;
  align?: 'left' | 'center';
  disabled?: boolean;
  className?: string;
}

export function HeadingReveal({
  children,
  accentColor,
  align = 'left',
  disabled = false,
  className = '',
}: HeadingRevealProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const wrap = wrapRef.current;
      const text = textRef.current;
      const line = lineRef.current;
      if (!wrap || !text || !line || disabled || !canUseScrollTrigger()) return;

      if (reducedMotion) {
        gsap.from(wrap, {
          opacity: 0,
          duration: 0.25,
          clearProps: 'opacity',
          scrollTrigger: {
            trigger: wrap,
            start: 'top 90%',
            once: true,
          },
        });
        return;
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrap,
          start: 'top 88%',
          once: true,
        },
      });

      tl.from(text, {
        clipPath: 'inset(0 0 100% 0)',
        y: 16,
        opacity: 0,
        duration: MOTION.durations.base,
        ease: MOTION.ease.gsap,
        clearProps: 'clipPath,transform,opacity',
      }).fromTo(
        line,
        { scaleX: 0, transformOrigin: align === 'center' ? 'center' : 'left center' },
        {
          scaleX: 1,
          duration: MOTION.durations.fast,
          ease: MOTION.ease.gsap,
          clearProps: 'transform,transformOrigin',
        },
        '-=0.3'
      );
    },
    { scope: wrapRef, dependencies: [align, disabled, reducedMotion] }
  );

  return (
    <div ref={wrapRef} className={`ne-heading-reveal${className ? ` ${className}` : ''}`}>
      <div ref={textRef}>{children}</div>
      <span
        ref={lineRef}
        className="ne-heading-underline"
        aria-hidden="true"
        style={{
          marginInline: align === 'center' ? 'auto' : undefined,
          backgroundColor: accentColor || 'var(--section-accent, var(--stripe-2))',
        }}
      />
    </div>
  );
}
