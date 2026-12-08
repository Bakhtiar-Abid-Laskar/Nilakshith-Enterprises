import { Magnetic } from '@/components/motion/Magnetic';
import { Reveal } from '@/components/motion/Reveal';
import { StripWipe } from '@/components/motion/StripWipe';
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
  title = 'Ready to Start Your Project?',
  subtitle = 'Request a free consultation or site survey from our Rangirkhari, Silchar team.',
  ctaHref = '/contact',
  ctaLabel = 'Get a Free Quote',
}: ConvergingCtaProps) {
  return (
    <section
      className="ne-converging-cta"
      data-strip-accent="2"
      aria-labelledby="converging-cta-heading"
    >
      {/* Converging Navy Stripe Bands (desktop) */}
      <StripWipe
        direction="left"
        stagger={0.08}
        className="ne-converging-cta__stripes ne-converging-cta__stripes--left"
      >
        <span data-strip-bar="" aria-hidden="true" />
        <span data-strip-bar="" aria-hidden="true" />
        <span data-strip-bar="" aria-hidden="true" />
        <span data-strip-bar="" aria-hidden="true" />
        <span data-strip-bar="" aria-hidden="true" />
      </StripWipe>
      <StripWipe
        direction="right"
        stagger={0.08}
        className="ne-converging-cta__stripes ne-converging-cta__stripes--right"
      >
        <span data-strip-bar="" aria-hidden="true" />
        <span data-strip-bar="" aria-hidden="true" />
        <span data-strip-bar="" aria-hidden="true" />
        <span data-strip-bar="" aria-hidden="true" />
        <span data-strip-bar="" aria-hidden="true" />
      </StripWipe>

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
              <Magnetic>
                <Button href={ctaHref} variant="primary">
                  {ctaLabel}
                </Button>
              </Magnetic>
              <Magnetic>
                <Button
                  href={SITE.whatsappDefaultUrl}
                  external
                  variant="whatsapp"
                  data-wa-cta="converging-cta"
                >
                  <WhatsAppIcon size={18} />
                  <span>Chat on WhatsApp →</span>
                </Button>
              </Magnetic>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
