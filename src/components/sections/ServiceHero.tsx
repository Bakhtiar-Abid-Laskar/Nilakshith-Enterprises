import type { ReactNode } from 'react';
import { Parallax } from '@/components/motion/Parallax';
import { Reveal } from '@/components/motion/Reveal';
import { Eyebrow } from '@/components/ui/Eyebrow';

export interface ServiceHeroProps {
  breadcrumb: ReactNode;
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  illustration?: ReactNode;
  actions?: ReactNode;
}

export function ServiceHero({
  breadcrumb,
  eyebrow,
  title,
  description,
  illustration,
  actions,
}: ServiceHeroProps) {
  return (
    <section className="ne-svc-hero" data-strip-accent="1">
      <div className="ds-container">
        {breadcrumb}

        {illustration ? (
          <div className="ne-svc-hero__grid">
            <div>
              <Reveal variant="up" immediate delay={0}>
                <Eyebrow align="left">{eyebrow}</Eyebrow>
              </Reveal>
              <Reveal variant="mask" immediate delay={0}>
                <h1 className="ds-h1" style={{ marginTop: '10px' }}>
                  {title}
                </h1>
              </Reveal>
              <Reveal variant="up" immediate delay={0.06}>
                <p className="ds-body" style={{ marginTop: '14px' }}>
                  {description}
                </p>
              </Reveal>
              {actions && (
                <Reveal variant="up" immediate delay={0.12}>
                  <div className="ne-hero-actions">{actions}</div>
                </Reveal>
              )}
            </div>

            <Parallax speed={12} scaleFrom={1.03} className="ne-svc-hero__visual">
              {illustration}
            </Parallax>
          </div>
        ) : (
          <div className="ne-svc-hero__single">
            <Reveal variant="up" immediate delay={0}>
              <Eyebrow align="left">{eyebrow}</Eyebrow>
            </Reveal>
            <Reveal variant="mask" immediate delay={0}>
              <h1 className="ds-h1" style={{ marginTop: '10px', maxWidth: '22ch' }}>
                {title}
              </h1>
            </Reveal>
            <Reveal variant="up" immediate delay={0.06}>
              <p className="ds-body" style={{ marginTop: '12px' }}>
                {description}
              </p>
            </Reveal>
            {actions && (
              <Reveal variant="up" immediate delay={0.12}>
                <div className="ne-hero-actions">{actions}</div>
              </Reveal>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
