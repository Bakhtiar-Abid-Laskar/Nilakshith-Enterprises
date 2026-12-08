'use client';

import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { MOTION } from '@/lib/motion';

export interface CounterProps {
  target: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  disabled?: boolean;
  className?: string;
}

export function Counter({
  target,
  prefix = '',
  suffix = '',
  duration = MOTION.durations.counter,
  disabled = false,
  className = '',
}: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const reducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(target);

  useEffect(() => {
    const el = ref.current;
    if (!el || disabled || reducedMotion || typeof IntersectionObserver === 'undefined') {
      return;
    }

    let rafId = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        observer.disconnect();
        const durationMs = Math.max(200, duration * 1000);
        const start = performance.now();

        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / durationMs);
          const eased = 1 - Math.pow(1 - t, 3);
          setDisplayValue(Math.round(target * eased));
          if (t < 1) {
            rafId = requestAnimationFrame(tick);
          } else {
            setDisplayValue(target);
          }
        };
        rafId = requestAnimationFrame(tick);
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [target, duration, disabled, reducedMotion]);

  return (
    <span
      ref={ref}
      className={className || undefined}
      style={{ fontVariantNumeric: 'tabular-nums' }}
    >
      {prefix}
      {displayValue}
      {suffix}
    </span>
  );
}
