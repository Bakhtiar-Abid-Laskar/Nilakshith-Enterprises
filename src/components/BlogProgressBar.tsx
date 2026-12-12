'use client';

import { useEffect, useRef } from 'react';
import { subscribeScroll } from '@/hooks/useScrollProgress';

export function BlogProgressBar() {
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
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
  }, []);

  return (
    <div className="ne-reading-progress" aria-hidden="true">
      <div ref={fillRef} className="ne-reading-progress__fill" />
    </div>
  );
}
