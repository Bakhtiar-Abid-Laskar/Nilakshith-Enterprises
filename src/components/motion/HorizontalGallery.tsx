'use client';

import { useRef, type ReactNode } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { gsap, useGSAP } from '@/lib/gsap';

export interface HorizontalGalleryProps {
  children: ReactNode;
  disabled?: boolean;
  className?: string;
}

export function HorizontalGallery({
  children,
  disabled = false,
  className = '',
}: HorizontalGalleryProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const wrap = wrapRef.current;
      const track = trackRef.current;
      if (!wrap || !track || disabled || reducedMotion) return;
      if (typeof window.matchMedia !== 'function') return;

      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        const overflow = track.scrollWidth - wrap.clientWidth;
        if (overflow <= 24) return;

        gsap.to(track, {
          x: -overflow,
          ease: 'none',
          scrollTrigger: {
            trigger: wrap,
            start: 'top 22%',
            end: () => `+=${overflow}`,
            pin: true,
            scrub: 0.75,
            invalidateOnRefresh: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: wrapRef, dependencies: [disabled, reducedMotion] }
  );

  return (
    <div ref={wrapRef} className={`ne-hgallery-wrap${className ? ` ${className}` : ''}`}>
      <div ref={trackRef} className="ne-hgallery-track">
        {children}
      </div>
    </div>
  );
}
