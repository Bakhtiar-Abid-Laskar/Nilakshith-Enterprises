import type { ReactNode } from 'react';
import { HeadingReveal } from '@/components/motion/HeadingReveal';
import { Reveal } from '@/components/motion/Reveal';
import { Eyebrow } from './Eyebrow';

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: 'center' | 'left';
  id?: string;
  accentColor?: string;
  disabled?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  id,
  accentColor,
  disabled = false,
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
      <Reveal variant="up" delay={0} disabled={disabled}>
        <Eyebrow align={align}>{eyebrow}</Eyebrow>
      </Reveal>
      <HeadingReveal align={align} accentColor={accentColor} disabled={disabled}>
        <h2 id={id} className="ds-h2" style={{ marginTop: '12px' }}>
          {title}
        </h2>
      </HeadingReveal>
      {subtitle && (
        <Reveal variant="up" delay={0.08} disabled={disabled}>
          <p
            className="ds-body"
            style={{
              marginTop: '12px',
              marginInline: isCentered ? 'auto' : undefined,
            }}
          >
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
}
