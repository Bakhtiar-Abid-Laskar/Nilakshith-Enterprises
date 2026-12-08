'use client';

import { useRef, type ReactNode } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { gsap, useGSAP } from '@/lib/gsap';

export interface PinnedShowcaseProps {
  visual: ReactNode;
  children: ReactNode;
  disabled?: boolean;
  className?: string;
}

export function PinnedShowcase({
  visual,
  children,
  disabled = false,
  className = '',
}: PinnedShowcaseProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const container = containerRef.current;
      const pinEl = pinRef.current;
      if (!container || !pinEl || disabled || reducedMotion) return;
      if (typeof window.matchMedia !== 'function') return;

      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        const travel = container.offsetHeight - pinEl.offsetHeight;
        if (travel <= 40) return;

        gsap.to(pinEl, {
          y: travel,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top 120px',
            end: () => `+=${travel}`,
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: containerRef, dependencies: [disabled, reducedMotion] }
  );

  return (
    <div ref={containerRef} className={`ne-pinned-split${className ? ` ${className}` : ''}`}>
      <div ref={pinRef} className="ne-pinned-split__visual">
        {visual}
      </div>
      <div className="ne-pinned-split__content">{children}</div>
    </div>
  );
}
