import type { Metadata } from 'next';
import '@/styles/home.css';
import '@/styles/services.css';
import {
  ServiceIllustration,
  type ServiceIllustrationKey,
} from '@/components/illustrations/IsometricIllustrations';
import { ImageReveal } from '@/components/motion/ImageReveal';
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
import {
  JsonLd,
  buildBreadcrumbNode,
  buildLocalBusinessNode,
  buildWebPageNode,
  buildWebsiteNode,
} from '@/lib/jsonld';

import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'CCTV, IT Networking, Web & Solar Services in Silchar | Nilakshith',
  description:
    'Explore 6 verified services in Silchar & Barak Valley: CCTV installation & AMC, IT networking (LAN/WAN), IT support, website design, mobile apps & solar energy.',
  ogTitle: 'CCTV, IT Networking, Web & Solar Services in Silchar | Nilakshith Enterprise',
  ogDescription:
    'CCTV camera installation & AMC, IT network infrastructure, IT support, website & mobile app development, and solar energy solutions in Silchar and Barak Valley.',
  path: '/services',
});

export default function ServicesHubPage() {
  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      buildLocalBusinessNode(),
      buildWebsiteNode(),
      buildWebPageNode({
        url: `${SITE.url}/services`,
        name: 'CCTV, IT Networking, Web & Solar Services in Silchar | Nilakshith',
        description:
          'Explore 6 verified services in Silchar & Barak Valley: CCTV installation & AMC, IT networking (LAN/WAN), IT support, website design, mobile apps & solar energy.',
        type: 'CollectionPage',
      }),
      buildBreadcrumbNode([
        { name: 'Home', url: `${SITE.url}/` },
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
        title="CCTV, IT Networking, Web & Solar Services in Silchar"
        description="Six specialized engineering and digital services for homes, shops, offices, and institutions across Silchar, Cachar, and Barak Valley."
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
                      <Button href={`/${service.slug}`} variant="primary" compact>
                        Explore {service.shortName} →
                      </Button>
                      <Button href={`/contact?service=${service.querySlug}`} variant="secondary" compact>
                        Request Quote
                      </Button>
                    </div>
                  </div>
                </DashedFrame>
              </div>
            ))}
          </Stagger>
        </div>
      </section>

      <section
        className="ds-section ds-surface-paper"
        data-strip-accent="3"
        aria-labelledby="services-coverage-heading"
      >
        <div className="ds-container">
          <span className="ds-spec-caption">LOCAL PRESENCE &amp; SERVICE AREA</span>
          <h2
            id="services-coverage-heading"
            className="ds-h2"
            style={{ marginTop: '8px', marginBottom: '10px' }}
          >
            Based in Silchar, Expanding Across Barak Valley
          </h2>
          <p className="ds-body" style={{ maxWidth: '680px', marginBottom: '24px' }}>
            All six engineering verticals are dispatched directly from our Rangirkhari office at{' '}
            {SITE.address.fullAddress}. We provide same-day local response during{' '}
            {SITE.hours.officeDisplay.toLowerCase()}, backed by 24/7 emergency support on{' '}
            <a href={`tel:${SITE.phone}`} style={{ color: 'var(--blue-600)', fontWeight: 600 }}>
              {SITE.phoneDisplay}
            </a>
            .
          </p>
          <div className="ne-grid-3">
            {SITE.serviceAreas.map((areaLabel, idx) => (
              <article key={areaLabel} className="ds-card-spec">
                <span className="ds-spec-caption">COVERAGE 0{idx + 1}</span>
                <h3 className="ds-h3" style={{ marginTop: '6px' }}>
                  {areaLabel}
                </h3>
              </article>
            ))}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '24px' }}>
            <Button href="/contact" variant="primary" compact>
              Schedule a Site Survey →
            </Button>
            <Button href="/projects" variant="secondary" compact>
              View Verified Installations
            </Button>
            <Button href="/blog" variant="secondary" compact>
              Read CCTV &amp; IT Guides
            </Button>
            <Button href={SITE.address.mapsUrl} variant="secondary" compact external>
              Open Office on Google Maps ↗
            </Button>
          </div>
        </div>
      </section>

      <ConvergingCta />
    </main>
  );
}
