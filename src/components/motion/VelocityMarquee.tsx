'use client';

import type { ReactNode } from 'react';

export interface VelocityMarqueeProps {
  children: ReactNode;
  baseDuration?: number;
  speedBoost?: number;
  disabled?: boolean;
  className?: string;
}

/**
 * Calm client logo wrapper without velocity-driven ticker animation.
 */
export function VelocityMarquee({
  children,
  className = '',
}: VelocityMarqueeProps) {
  return <div className={className || undefined}>{children}</div>;
}
