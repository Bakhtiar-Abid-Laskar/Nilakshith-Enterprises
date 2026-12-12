'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const reducedMotion = useReducedMotion();
  const isFirstRender = useRef(true);
  const [sweepKey, setSweepKey] = useState(0);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const raf = requestAnimationFrame(() => setSweepKey((k) => k + 1));
    return () => cancelAnimationFrame(raf);
  }, [pathname]);

  return (
    <>
      {sweepKey > 0 && !reducedMotion && (
        <div key={sweepKey} className="ne-route-wipe" aria-hidden="true" />
      )}
      {children}
    </>
  );
}
