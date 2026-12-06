'use client';

import { useEffect, useState } from 'react';

export function BlogProgressBar() {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - window.innerHeight;
      if (total <= 0) return;
      setPct(Math.min(Math.max((window.scrollY / total) * 100, 0), 100));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="ne-reading-progress" aria-hidden="true">
      <div
        className="ne-reading-progress__fill"
        style={{ transform: `scaleX(${pct / 100})` }}
      />
    </div>
  );
}
