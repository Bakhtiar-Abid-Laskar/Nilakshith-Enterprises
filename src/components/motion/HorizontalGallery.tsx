'use client';

import type { ReactNode } from 'react';

export interface HorizontalGalleryProps {
  children: ReactNode;
  disabled?: boolean;
  className?: string;
}

/**
 * Clean responsive showcase grid (no desktop pinning / scroll-jacking).
 */
export function HorizontalGallery({
  children,
  className = '',
}: HorizontalGalleryProps) {
  return (
    <div className={`ne-hgallery-wrap${className ? ` ${className}` : ''}`}>
      <div className="ne-hgallery-track">{children}</div>
    </div>
  );
}
