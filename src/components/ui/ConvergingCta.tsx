import { SITE } from '@/content/site';
import { ServiceKeycapIcon, type ServiceIllustrationKey } from '../illustrations/IsometricIllustrations';
import { Button } from './Button';
import { Eyebrow } from './Eyebrow';

interface ConvergingCtaProps {
  title?: string;
  subtitle?: string;
  ctaHref?: string;
  ctaLabel?: string;
}

const ORBIT_NODES: ReadonlyArray<{ key: ServiceIllustrationKey; label: string }> = [
  { key: 'network-infrastructure', label: 'Network' },
  { key: 'cctv-security', label: 'CCTV' },
  { key: 'website-design', label: 'Web' },
  { key: 'mobile-app-development', label: 'Apps' },
  { key: 'it-support', label: 'IT AMC' },
  { key: 'solar-energy', label: 'Solar' },
];

export function ConvergingCta({
  title = 'One Local Team for Your Entire Infrastructure',
  subtitle = 'Request a free site survey or consultation from our Rangirkhari, Silchar engineering team.',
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

          {/* Orbiting Service Nodes on Dashed Circle */}
          <div className="ne-orbit-stage" aria-hidden="true">
            <div className="ne-orbit-ring ne-orbit-ring--outer" />
            <div className="ne-orbit-ring ne-orbit-ring--inner" />

            {/* Top Silchar Map Pin Node */}
            <div className="ne-orbit-pin">
              <span className="ne-orbit-pin__dot" />
              <span className="ne-orbit-pin__label">Silchar · 788005</span>
            </div>

            {/* 6 Service Keycap Nodes */}
            <div className="ne-orbit-nodes">
              {ORBIT_NODES.map((node, idx) => (
                <div key={node.key} className={`ne-orbit-node ne-orbit-node--${idx + 1}`}>
                  <ServiceKeycapIcon kind={node.key} size={36} />
                  <span className="ne-orbit-node__label">{node.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="ne-converging-cta__actions">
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
