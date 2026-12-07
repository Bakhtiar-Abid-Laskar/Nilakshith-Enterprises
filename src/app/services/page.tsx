import type { Metadata } from 'next';
import Link from 'next/link';
import '@/styles/home.css';
import '@/styles/services.css';
import {
  ServiceIllustration,
  type ServiceIllustrationKey,
} from '@/components/illustrations/IsometricIllustrations';
import { Button } from '@/components/ui/Button';
import { ConvergingCta } from '@/components/ui/ConvergingCta';
import { DashedFrame } from '@/components/ui/DashedFrame';
import { Eyebrow } from '@/components/ui/Eyebrow';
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

      <section className="ne-svc-hero">
        <div className="ds-container">
          <nav aria-label="Breadcrumb" className="ne-breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Services</span>
          </nav>
          <Eyebrow align="left">ALL SOLUTIONS · 01–06</Eyebrow>
          <h1 className="ds-h1" style={{ marginTop: '10px', maxWidth: '22ch' }}>
            IT, Security, Web &amp; Solar Solutions in Silchar
          </h1>
          <p className="ds-body" style={{ marginTop: '14px' }}>
            Comprehensive technology, surveillance, web engineering, and solar energy services for
            homes, shops, offices, and institutions across Silchar and Barak Valley.
          </p>
        </div>
      </section>

      <StripeBand variant="horizon" />

      <section className="ds-section ds-surface-white" aria-labelledby="services-hub-grid">
        <div className="ds-container">
          <h2 id="services-hub-grid" className="sr-only">
            Our Core Services
          </h2>
          <div className="ne-hub-list">
            {SERVICES_LIST.map((service, idx) => (
              <DashedFrame
                key={service.slug}
                as="article"
                className={`ne-hub-row${idx % 2 === 1 ? ' ne-hub-row--reverse' : ''}`}
              >
                <div className="ne-hub-row__media">
                  <ServiceIllustration
                    slug={service.slug as ServiceIllustrationKey}
                    style={{ maxWidth: '220px', width: '100%', height: 'auto' }}
                  />
                </div>
                <div>
                  <IndexLabel index={idx + 1} />
                  <h3 className="ds-h2" style={{ marginTop: '6px' }}>
                    {service.name}
                  </h3>
                  <p className="ds-body" style={{ marginTop: '10px' }}>
                    {service.metaDescription}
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
            ))}
          </div>
        </div>
      </section>

      <ConvergingCta />
    </main>
  );
}
