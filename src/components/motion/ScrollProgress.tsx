'use client';

import { useEffect, useRef } from 'react';
import { subscribeScroll } from '@/hooks/useScrollProgress';
import { getStripAccentColor } from '@/lib/motion';

export function ScrollProgress({ disabled = false }: { disabled?: boolean }) {
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (disabled) return;
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-strip-accent]'));
    if (sections.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const target = entry.target as HTMLElement;
          target.classList.toggle('is-strip-active', entry.isIntersecting);
          if (entry.isIntersecting) {
            const idx = Number(target.getAttribute('data-strip-accent') || '1');
            document.documentElement.style.setProperty('--section-accent', getStripAccentColor(idx));
            const hostNotches = target.closest('.ds-stripe-notches');
            if (hostNotches) {
              hostNotches.classList.add('is-strip-active');
            }
          }
        }
      },
      { threshold: 0.2, rootMargin: '-10% 0px -45% 0px' }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => {
      observer.disconnect();
      document.documentElement.style.removeProperty('--section-accent');
    };
  }, [disabled]);

  useEffect(() => {
    if (disabled) return;
    const supportsScrollTimeline =
      typeof CSS !== 'undefined' &&
      typeof CSS.supports === 'function' &&
      CSS.supports('animation-timeline', 'scroll()');
    if (supportsScrollTimeline) return;

    return subscribeScroll((snap) => {
      if (fillRef.current) {
        fillRef.current.style.transform = `scaleX(${snap.progress})`;
      }
    });
  }, [disabled]);

  if (disabled) return null;

  return (
    <div className="ne-scroll-progress-bar" aria-hidden="true">
      <div ref={fillRef} className="ne-scroll-progress-bar__fill" />
    </div>
  );
}
