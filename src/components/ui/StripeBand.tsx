'use client';

import type { CSSProperties } from 'react';
import { StripReveal } from '@/components/motion/StripReveal';

export type StripeBandVariant = 'divider' | 'hero-base';

export interface StripeBandProps {
  variant?: StripeBandVariant;
  disabled?: boolean;
  className?: string;
}

export function StripeBand({
  variant = 'divider',
  disabled = false,
  className = '',
}: StripeBandProps) {
  const bandClass = ['stripe-band', className].filter(Boolean).join(' ');

  return (
    <StripReveal
      className={bandClass}
      direction={variant === 'divider' ? 'alternating' : 'left'}
      stagger={0.045}
      duration={0.38}
      disabled={disabled}
      aria-hidden="true"
      role="presentation"
      data-stripes=""
      data-variant={variant}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className="stripe" style={{ '--i': i } as CSSProperties} />
      ))}
    </StripReveal>
  );
}
