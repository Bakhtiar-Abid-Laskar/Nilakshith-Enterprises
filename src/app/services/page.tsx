import type { Metadata } from 'next';
import '@/styles/home.css';
import '@/styles/services.css';
import {
  ServiceIllustration,
  type ServiceIllustrationKey,
} from '@/components/illustrations/IsometricIllustrations';
import { ImageReveal } from '@/components/motion/ImageReveal';
import { Magnetic } from '@/components/motion/Magnetic';
import { Stagger } from '@/components/motion/Stagger';
import { ServiceHero } from '@/components/sections/ServiceHero';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Button } from '@/components/ui/Button';
import { ConvergingCta } from '@/components/ui/ConvergingCta';
import { DashedFrame } from '@/components/ui/DashedFrame';
import { IndexLabel } from '@/components/ui/IndexLabel';
import { StripeBand } from '@/components/ui/StripeBand';
import { SERVICES_LIST } from '@/content/services';
import { SITE } from '@/content/site';
import { JsonLd, buildBreadcrumbNode, buildLocalBusinessNode } from '@/lib/jsonld';

export const metadata: Metadata = {
  title: 'IT, Security, Web & Solar Services in Silchar | Nilakshith',
  description:
    'Explore Network Infrastructure, CCTV & Security, Website Design, IT Support, and Solar Energy solutions in Silchar & Barak Valley. 500+ customers.',
  alternates: { canonical: `${SITE.url}/services` },
  openGraph: {
    type: 'website',
    title: 'IT, Security, Web & Solar Services in Silchar | Nilakshith Enterprise',
    description:
      'Network Infrastructure, CCTV & Security Surveillance, Website Design & Development, IT Support, and Solar Energy Solutions in Silchar and Barak Valley.',
    url: `${SITE.url}/services`,
    siteName: SITE.name,
    locale: 'en_IN',
  },
};

export default function ServicesHubPage() {
  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      buildLocalBusinessNode(),
      buildBreadcrumbNode([
        { name: 'Home', url: SITE.url },
        { name: 'Services', url: `${SITE.url}/services` },
      ]),
      {
        '@type': 'ItemList',
        name: 'Nilakshith Enterprise Services',
        itemListElement: SERVICES_LIST.map((s, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: s.name,
          url: `${SITE.url}/${s.slug}`,
        })),
      },
    ],
  };

  return (
    <main id="main-content" className="ds-stripe-notches">
      <JsonLd data={schemaGraph} />

      <ServiceHero
        breadcrumb={
          <Breadcrumb
            items={[
              { label: 'Home', href: '/' },
              { label: 'Services' },
            ]}
          />
        }
        eyebrow="ALL SOLUTIONS · 01–06"
        title="IT, Security, Web & Solar Solutions in Silchar"
        description="Six specialized engineering and digital disciplines for homes, offices, and institutions across Barak Valley."
      />

      <StripeBand variant="hero-base" />

      <section className="ds-section ds-surface-white" data-strip-accent="2" aria-labelledby="services-hub-grid">
        <div className="ds-container">
          <h2 id="services-hub-grid" className="sr-only">
            Our Core Services
          </h2>
          <Stagger alternating className="ne-hub-list">
            {SERVICES_LIST.map((service, idx) => (
              <div key={service.slug} data-stagger-item="">
                <DashedFrame
                  as="article"
                  className={`ne-hub-row${idx % 2 === 1 ? ' ne-hub-row--reverse' : ''}`}
                >
                  <ImageReveal className="ne-hub-row__media">
                    <ServiceIllustration
                      slug={service.slug as ServiceIllustrationKey}
                      style={{ maxWidth: '220px', width: '100%', height: 'auto' }}
                    />
                  </ImageReveal>
                  <div>
                    <IndexLabel index={idx + 1} />
                    <h3 className="ds-h3" style={{ marginTop: '6px' }}>
                      {service.name}
                    </h3>
                    <p className="ds-body" style={{ marginTop: '10px' }}>
                      {service.cardSummary}
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '20px' }}>
                      <Magnetic>
                        <Button href={`/${service.slug}`} variant="primary" compact>
                          Explore {service.shortName} →
                        </Button>
                      </Magnetic>
                      <Magnetic>
                        <Button href={`/contact?service=${service.querySlug}`} variant="secondary" compact>
                          Request Quote
                        </Button>
                      </Magnetic>
                    </div>
                  </div>
                </DashedFrame>
              </div>
            ))}
          </Stagger>
        </div>
      </section>

      <ConvergingCta />
    </main>
  );
}
