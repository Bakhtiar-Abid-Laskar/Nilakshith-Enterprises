'use client';

import { useEffect } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import { getStripAccentColor } from '@/lib/motion';

export function ScrollProgress({ disabled = false }: { disabled?: boolean }) {
  const { progress } = useScrollProgress(24);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (disabled) return;
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-strip-accent]'));
    if (sections.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).getAttribute('data-strip-accent') || '1');
            document.documentElement.style.setProperty('--section-accent', getStripAccentColor(idx));
          }
        }
      },
      { threshold: 0.25, rootMargin: '-15% 0px -45% 0px' }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => {
      observer.disconnect();
      document.documentElement.style.removeProperty('--section-accent');
    };
  }, [disabled]);

  if (disabled) return null;

  return (
    <div className="ne-scroll-progress-bar" aria-hidden="true">
      <div
        className="ne-scroll-progress-bar__fill"
        style={{
          transform: `scaleX(${progress})`,
          transition: reducedMotion ? 'none' : 'transform 60ms linear',
        }}
      />
    </div>
  );
}
