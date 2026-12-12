'use client';

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { MOTION, hasBrowserIntersectionObserver } from '@/lib/motion';

export type StripDirection = 'left' | 'right' | 'center' | 'alternating';

export interface StripRevealProps {
  children?: ReactNode;
  bars?: number;
  direction?: StripDirection;
  stagger?: number;
  duration?: number;
  variant?: 'divider' | 'hero-base' | 'accent';
  once?: boolean;
  disabled?: boolean;
  className?: string;
  'aria-hidden'?: boolean | 'true' | 'false';
  role?: string;
  'data-stripes'?: string;
  'data-variant'?: string;
}

export function StripReveal({
  children,
  bars = 5,
  direction = 'left',
  stagger = MOTION.stagger.strip,
  duration = MOTION.durations.wipe,
  variant,
  once = true,
  disabled = false,
  className = '',
  'aria-hidden': ariaHidden,
  role,
  'data-stripes': dataStripes,
  'data-variant': dataVariant,
}: StripRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const stripNodes = el.querySelectorAll<HTMLElement>('.stripe, [data-strip-bar]');
    stripNodes.forEach((node, index) => {
      if (!node.style.getPropertyValue('--i')) {
        node.style.setProperty('--i', String(index));
      }
    });

    const reducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (
      disabled ||
      reducedMotion ||
      !hasBrowserIntersectionObserver() ||
      typeof IntersectionObserver === 'undefined'
    ) {
      el.classList.add('is-visible');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.classList.add('is-visible');
            if (once) observer.disconnect();
            break;
          } else if (!once) {
            el.classList.remove('is-visible');
          }
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [disabled, once]);

  const style = {
    '--strip-stagger': `${stagger}s`,
    '--strip-dur': `${duration}s`,
  } as CSSProperties;

  const classes = ['ne-strip-reveal', disabled ? 'is-visible' : '', className]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      ref={ref}
      className={classes}
      data-direction={direction}
      data-stripes={dataStripes}
      data-variant={dataVariant ?? variant}
      aria-hidden={ariaHidden}
      role={role}
      style={style}
    >
      {children ??
        Array.from({ length: bars }).map((_, i) => (
          <span key={i} className="stripe" style={{ '--i': i } as CSSProperties} />
        ))}
    </div>
  );
}
