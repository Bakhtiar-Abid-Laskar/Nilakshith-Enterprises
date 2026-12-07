import { SITE } from '@/content/site';
import { Button } from './Button';
import { Eyebrow } from './Eyebrow';

interface ConvergingCtaProps {
  title?: string;
  subtitle?: string;
  ctaHref?: string;
  ctaLabel?: string;
}

export function ConvergingCta({
  title = 'Ready to Start Your Project?',
  subtitle = 'Request a free consultation or site survey from our Rangirkhari, Silchar team.',
  ctaHref = '/contact',
  ctaLabel = 'Get a Free Quote',
}: ConvergingCtaProps) {
  return (
    <section className="ne-converging-cta ds-surface-paper" aria-labelledby="converging-cta-heading">
      {/* Converging Navy Stripe Bands (desktop) */}
      <div className="ne-converging-cta__stripes ne-converging-cta__stripes--left" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className="ne-converging-cta__stripes ne-converging-cta__stripes--right" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>

      <div className="ds-container">
        <div className="ne-converging-cta__inner">
          <Eyebrow>START HERE</Eyebrow>
          <h2 id="converging-cta-heading" className="ds-h2 ne-converging-cta__title">
            {title}
          </h2>
          <p className="ds-body ne-converging-cta__sub">{subtitle}</p>

          <div
            className="ne-orbit-pin"
            style={{ position: 'static', transform: 'none', margin: '18px auto 0' }}
          >
            <span className="ne-orbit-pin__dot" aria-hidden="true" />
            <span className="ne-orbit-pin__label">Silchar · 788005</span>
          </div>

          <div className="ne-converging-cta__actions" style={{ marginTop: '22px' }}>
            <Button href={ctaHref} variant="primary" compact>
              {ctaLabel}
            </Button>
            <Button
              href={SITE.whatsappDefaultUrl}
              external
              variant="text"
              compact
              data-wa-cta="converging-cta"
            >
              Chat on WhatsApp →
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
