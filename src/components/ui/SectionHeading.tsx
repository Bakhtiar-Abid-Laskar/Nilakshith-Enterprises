import type { ReactNode } from 'react';
import { Eyebrow } from './Eyebrow';

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: 'center' | 'left';
  id?: string;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  id,
  className = '',
}: SectionHeadingProps) {
  const isCentered = align === 'center';
  return (
    <div
      className={className}
      style={{
        textAlign: isCentered ? 'center' : 'left',
        maxWidth: isCentered ? '680px' : '640px',
        marginInline: isCentered ? 'auto' : undefined,
      }}
    >
      <Eyebrow align={align}>{eyebrow}</Eyebrow>
      <h2 id={id} className="ds-h2" style={{ marginTop: '12px' }}>
        {title}
      </h2>
      {subtitle && (
        <p
          className="ds-body"
          style={{
            marginTop: '12px',
            marginInline: isCentered ? 'auto' : undefined,
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
