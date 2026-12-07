import type { ReactNode } from 'react';

interface EyebrowProps {
  children: ReactNode;
  align?: 'center' | 'left';
  className?: string;
}

export function Eyebrow({ children, align = 'center', className = '' }: EyebrowProps) {
  return (
    <span
      className={`ds-eyebrow${align === 'left' ? ' ds-eyebrow--left' : ''}${
        className ? ` ${className}` : ''
      }`}
    >
      {children}
    </span>
  );
}
