'use client';

import type { ReactNode } from 'react';

export interface PinnedShowcaseProps {
  left: ReactNode;
  right: ReactNode;
  disabled?: boolean;
  className?: string;
}

export function PinnedShowcase({
  left,
  right,
  className = '',
}: PinnedShowcaseProps) {
  return (
    <div className={`ne-pinned-split${className ? ` ${className}` : ''}`}>
      <div>{left}</div>
      <div>{right}</div>
    </div>
  );
}
