'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { hasBrowserIntersectionObserver } from '@/lib/motion';
import '@/styles/isometric-animations.css';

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
  const ref = useRef<HTMLDivElement>(null);
  const immediate = disabled || !hasBrowserIntersectionObserver();
  const [inView, setInView] = useState(immediate);

  useEffect(() => {
    if (immediate || inView) return;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    if (
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      el.classList.add('is-inview');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate, inView]);

  const shellClasses = [
    'ne-timeline-shell',
    inView || immediate ? 'is-inview' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div ref={ref} className={shellClasses}>
      <div className="ne-timeline-rail" aria-hidden="true">
        <div className="ne-timeline-rail__fill" />
      </div>
      <div>{children}</div>
    </div>
  );
}
