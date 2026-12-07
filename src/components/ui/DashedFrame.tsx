import type { CSSProperties, ReactNode } from 'react';

interface DashedFrameProps {
  children: ReactNode;
  variant?: 'default' | 'soft' | 'dark';
  className?: string;
  style?: CSSProperties;
  as?: 'div' | 'article' | 'section';
}

export function DashedFrame({
  children,
  variant = 'default',
  className = '',
  style,
  as: Tag = 'div',
}: DashedFrameProps) {
  const variantClass =
    variant === 'soft'
      ? ' ds-dashed-frame--soft'
      : variant === 'dark'
        ? ' ds-dashed-frame--dark'
        : '';

  return (
    <Tag
      className={`ds-dashed-frame${variantClass}${className ? ` ${className}` : ''}`}
      style={style}
    >
      {children}
    </Tag>
  );
}
