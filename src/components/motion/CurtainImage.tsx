'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { hasBrowserIntersectionObserver } from '@/lib/motion';

export interface CurtainImageProps {
  children: ReactNode;
  curtainColor?: 'navy' | 'blue' | 'gradient';
  direction?: 'left' | 'right';
  zoomSettle?: boolean;
  aspectRatio?: string;
  priority?: boolean;
  disabled?: boolean;
  /** Backwards-compatible alias for `disabled={!curtain}` */
  curtain?: boolean;
  /** Backwards-compatible deprecated prop (ignored) */
  parallaxDistance?: number;
  className?: string;
  style?: CSSProperties;
}

export function CurtainImage({
  children,
  curtainColor = 'navy',
  direction = 'right',
  zoomSettle = true,
  aspectRatio,
  priority = false,
  disabled = false,
  curtain = true,
  className = '',
  style,
}: CurtainImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isDisabled = disabled || priority || !curtain || !hasBrowserIntersectionObserver();
  const [revealed, setRevealed] = useState(isDisabled);

  useEffect(() => {
    if (isDisabled || revealed) return;

    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      return;
    }

    if (
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      el.classList.add('is-revealed');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [isDisabled, revealed]);

  const mergedStyle: CSSProperties | undefined = aspectRatio
    ? { aspectRatio, ...style }
    : style;

  const classes = [
    'ne-curtain-wrap',
    zoomSettle && !isDisabled ? 'ne-curtain-wrap--zoom' : '',
    revealed || isDisabled ? 'is-revealed' : '',
    isDisabled ? 'is-disabled' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      ref={ref}
      className={classes}
      data-curtain-dir={direction}
      data-curtain-color={curtainColor}
      style={mergedStyle}
    >
      <div className="ne-curtain-wrap__inner">{children}</div>
      {!isDisabled && <span className="ne-curtain-wrap__curtain" aria-hidden="true" />}
    </div>
  );
}
