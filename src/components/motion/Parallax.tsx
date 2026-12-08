'use client';

import type { ReactNode } from 'react';

export interface ParallaxProps {
  children: ReactNode;
  speed?: number;
  scaleFrom?: number;
  disabled?: boolean;
  className?: string;
}

/**
 * Lightweight passthrough container (excessive parallax removed per UI polish rules).
 */
export function Parallax({
  children,
  className = '',
}: ParallaxProps) {
  return <div className={className || undefined}>{children}</div>;
}
