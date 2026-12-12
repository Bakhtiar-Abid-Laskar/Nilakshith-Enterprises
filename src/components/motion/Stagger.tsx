'use client';

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { MOTION, hasBrowserIntersectionObserver } from '@/lib/motion';

export interface StaggerGroupProps {
  children: ReactNode;
  stagger?: number;
  maxDelay?: number;
  delay?: number;
  alternating?: boolean;
  viewportAmount?: number;
  disabled?: boolean;
  className?: string;
}

export type StaggerProps = StaggerGroupProps;

export function StaggerGroup({
  children,
  stagger = MOTION.stagger.base,
  maxDelay = MOTION.stagger.maxDelay,
  delay = 0,
  alternating = false,
  viewportAmount = 0.12,
  disabled = false,
  className = '',
}: StaggerGroupProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const flagged = el.querySelectorAll<HTMLElement>(':scope > [data-stagger-item]');
    const items = flagged.length > 0 ? Array.from(flagged) : Array.from(el.children) as HTMLElement[];
    items.forEach((item, index) => {
      item.style.setProperty('--stagger-i', String(index));
    });

    const reducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (disabled || reducedMotion || !hasBrowserIntersectionObserver() || typeof IntersectionObserver === 'undefined') {
      el.classList.add('is-inview');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.classList.add('is-inview');
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: viewportAmount, rootMargin: '0px 0px -20px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [disabled, viewportAmount, children]);

  const style = {
    '--stagger-step': `${stagger}s`,
    '--stagger-cap': `${maxDelay}s`,
    '--stagger-base-delay': `${delay}s`,
  } as CSSProperties;

  return (
    <div
      ref={ref}
      data-stagger-group=""
      className={`${disabled ? '' : 'ne-stagger'}${alternating && !disabled ? ' ne-stagger--alt' : ''}${className ? ` ${className}` : ''}`.trim()}
      style={disabled ? undefined : style}
    >
      {children}
    </div>
  );
}

export const Stagger = StaggerGroup;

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
