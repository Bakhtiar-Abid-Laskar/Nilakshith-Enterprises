'use client';

import type { CSSProperties } from 'react';
import { StripWipe } from '@/components/motion/StripWipe';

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
  const bandClass = ['stripe-band', 'is-visible', className].filter(Boolean).join(' ');

  return (
    <StripWipe parallax={variant === 'divider'} disabled={disabled}>
      <div
        className={bandClass}
        aria-hidden="true"
        role="presentation"
        data-stripes=""
        data-variant={variant}
      >
        {Array.from({ length: 5 }).map((_, i) => (
          <span key={i} className="stripe" style={{ '--i': i } as CSSProperties} />
        ))}
      </div>
    </StripWipe>
  );
}
