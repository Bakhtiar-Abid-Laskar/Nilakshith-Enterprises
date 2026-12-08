'use client';

import type { ReactNode } from 'react';

export interface MagneticProps {
  children: ReactNode;
  strength?: number;
  disabled?: boolean;
  className?: string;
}

/**
 * Tactile action wrapper using CSS :active press feedback instead of cursor chasing.
 */
export function Magnetic({
  children,
  className = '',
}: MagneticProps) {
  return <span className={`ne-magnetic${className ? ` ${className}` : ''}`}>{children}</span>;
}
