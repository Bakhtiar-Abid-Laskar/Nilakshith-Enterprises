import { Reveal } from '@/components/motion/Reveal';
import { StripReveal } from '@/components/motion/StripReveal';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';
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
  title = 'Discuss your project with our team',
  subtitle = 'Contact our Silchar office to discuss your requirements or arrange a site visit.',
  ctaHref = '/contact',
  ctaLabel = 'Request a quote',
}: ConvergingCtaProps) {
  return (
    <section
      className="ne-converging-cta"
      data-strip-accent="2"
      aria-labelledby="converging-cta-heading"
    >
      {/* Converging Navy Stripe Bands (desktop) */}
      <StripReveal
        direction="left"
        stagger={0.05}
        duration={0.42}
        className="ne-converging-cta__stripes ne-converging-cta__stripes--left"
      >
        <span data-strip-bar="" aria-hidden="true" />
        <span data-strip-bar="" aria-hidden="true" />
        <span data-strip-bar="" aria-hidden="true" />
        <span data-strip-bar="" aria-hidden="true" />
        <span data-strip-bar="" aria-hidden="true" />
      </StripReveal>
      <StripReveal
        direction="right"
        stagger={0.05}
        duration={0.42}
        className="ne-converging-cta__stripes ne-converging-cta__stripes--right"
      >
        <span data-strip-bar="" aria-hidden="true" />
        <span data-strip-bar="" aria-hidden="true" />
        <span data-strip-bar="" aria-hidden="true" />
        <span data-strip-bar="" aria-hidden="true" />
        <span data-strip-bar="" aria-hidden="true" />
      </StripReveal>

      <div className="ds-container">
        <div className="ne-converging-cta__inner">
          <Reveal variant="up" delay={0}>
            <Eyebrow>START HERE</Eyebrow>
          </Reveal>
          <Reveal variant="mask" delay={0.06}>
            <h2 id="converging-cta-heading" className="ds-h2 ne-converging-cta__title">
              {title}
            </h2>
          </Reveal>
          <Reveal variant="up" delay={0.1}>
            <p className="ds-body ne-converging-cta__sub">{subtitle}</p>
          </Reveal>

          <div className="ne-orbit-pin" style={{ marginTop: '18px' }}>
            <span className="ne-orbit-pin__dot" aria-hidden="true" />
            <span className="ne-orbit-pin__label">Silchar · 788005</span>
          </div>

          <Reveal variant="up" delay={0.14}>
            <div className="ne-converging-cta__actions" style={{ marginTop: '22px' }}>
              <Button href={ctaHref} variant="primary">
                {ctaLabel}
              </Button>
              <Button
                href={SITE.whatsappDefaultUrl}
                external
                variant="whatsapp"
                data-wa-cta="converging-cta"
              >
                <WhatsAppIcon size={18} />
                <span>Chat on WhatsApp →</span>
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
