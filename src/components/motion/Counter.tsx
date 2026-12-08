'use client';

import { useRef } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { canUseScrollTrigger, gsap, useGSAP } from '@/lib/gsap';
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

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || disabled || reducedMotion || !canUseScrollTrigger()) return;

      const obj = { value: 0 };
      const tween = gsap.to(obj, {
        value: target,
        duration,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 92%',
          once: true,
        },
        onStart: () => {
          el.textContent = `${prefix}0${suffix}`;
        },
        onUpdate: () => {
          el.textContent = `${prefix}${Math.round(obj.value)}${suffix}`;
        },
        onComplete: () => {
          el.textContent = `${prefix}${target}${suffix}`;
        },
      });

      return () => {
        tween.kill();
      };
    },
    { scope: ref, dependencies: [target, prefix, suffix, duration, disabled, reducedMotion] }
  );

  return (
    <span
      ref={ref}
      className={className || undefined}
      style={{ fontVariantNumeric: 'tabular-nums' }}
    >
      {prefix}
      {target}
      {suffix}
    </span>
  );
}
