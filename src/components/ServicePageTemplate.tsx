import Link from 'next/link';
import '@/styles/home.css';
import '@/styles/services.css';
import { FaqAccordion } from '@/components/FaqAccordion';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';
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
import { SERVICES_LIST, type ServiceDefinition } from '@/content/services';
import { SITE } from '@/content/site';
import { JsonLd, buildBreadcrumbNode, buildFaqNode, buildLocalBusinessNode } from '@/lib/jsonld';

export function ServicePageTemplate({ service }: { service: ServiceDefinition }) {
  const relatedServices = SERVICES_LIST.filter((s) => s.slug !== service.slug);
  const canonicalUrl = `${SITE.url}/${service.slug}`;

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      buildLocalBusinessNode(),
      buildBreadcrumbNode([
        { name: 'Home', url: SITE.url },
        { name: 'Services', url: `${SITE.url}/services` },
        { name: service.name, url: canonicalUrl },
      ]),
      {
        '@type': 'Service',
        name: service.name,
        description: service.metaDescription,
        url: canonicalUrl,
        provider: { '@id': `${SITE.url}/#business` },
        areaServed: [
          { '@type': 'City', name: 'Silchar' },
          { '@type': 'AdministrativeArea', name: 'Barak Valley' },
        ],
      },
      buildFaqNode(service.faqs),
    ],
  };

  const hasFeaturedOffer = service.offers.length % 2 === 1;
  const featuredOffer = hasFeaturedOffer ? service.offers[0] : null;
  const gridOffers = hasFeaturedOffer ? service.offers.slice(1) : service.offers;

  return (
    <main id="main-content" className="ds-stripe-notches">
      <JsonLd data={schemaGraph} />

      {/* Page Hero */}
      <section className="ne-svc-hero">
        <div className="ds-container">
          <nav aria-label="Breadcrumb" className="ne-breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/services">Services</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{service.shortName}</span>
          </nav>

          <div className="ne-svc-hero__grid">
            <div>
              <Eyebrow align="left">SILCHAR &amp; BARAK VALLEY</Eyebrow>
              <h1 className="ds-h1" style={{ marginTop: '10px' }}>
                {service.name}
              </h1>
              <p className="ds-body" style={{ marginTop: '14px' }}>
                {service.heroIntro}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', marginTop: '24px', alignItems: 'center' }}>
                <Button href={`/contact?service=${service.querySlug}`} variant="primary" compact>
                  Get a Free Quote
                </Button>
                <a
                  href={SITE.whatsappDefaultUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ds-btn ds-btn--text ds-btn--compact"
                  data-wa-cta={`service-${service.slug}`}
                >
                  <WhatsAppIcon size={15} />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>

            <DashedFrame className="ne-deepdive-row__visual">
              <ServiceIllustration slug={service.slug as ServiceIllustrationKey} />
              <div className="ne-deepdive-row__stripe-base">
                <StripeBand />
              </div>
            </DashedFrame>
          </div>
        </div>
      </section>

      <StripeBand variant="horizon" />

      {/* What We Offer */}
      <section className="ds-section ds-surface-white" aria-labelledby="what-we-offer-heading">
        <div className="ds-container">
          <div style={{ maxWidth: '640px' }}>
            <Eyebrow align="left">WHAT&apos;S INCLUDED</Eyebrow>
            <h2 id="what-we-offer-heading" className="ds-h2" style={{ marginTop: '10px' }}>
              What We Offer
            </h2>
            <p className="ds-body" style={{ marginTop: '10px' }}>
              {service.overviewText}
            </p>
          </div>

          <div className="ne-offers-grid">
            {featuredOffer && (
              <DashedFrame as="article" className="ne-offer-featured">
                <IndexLabel index={1} />
                <h3 className="ds-h3" style={{ marginTop: '6px' }}>
                  {featuredOffer.title}
                </h3>
                <p className="ds-body" style={{ marginTop: '8px' }}>
                  {featuredOffer.description}
                </p>
              </DashedFrame>
            )}

            {gridOffers.map((offer, i) => (
              <article key={offer.title} className="ds-card-spec">
                <IndexLabel index={i + (hasFeaturedOffer ? 2 : 1)} />
                <h3 className="ds-h3" style={{ marginTop: '4px' }}>
                  {offer.title}
                </h3>
                <p className="ds-body" style={{ fontSize: '0.9375rem' }}>
                  {offer.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CCTV AMC Anchor Section (preserved for /cctv#amc and /cctv-security#amc) */}
      {service.hasAmcAnchor && (
        <section id="amc" className="ds-section ds-surface-paper" aria-labelledby="amc-heading">
          <div className="ds-container">
            <DashedFrame className="ne-offer-featured" variant="dark">
              <Eyebrow align="left">ANNUAL MAINTENANCE</Eyebrow>
              <h2
                id="amc-heading"
                className="ds-h2"
                style={{ marginTop: '8px', color: 'var(--surface-white)' }}
              >
                CCTV AMC (Annual Maintenance Contracts)
              </h2>
              <p className="ds-body" style={{ marginTop: '10px', color: 'rgba(248, 250, 252, 0.85)' }}>
                Keep your cameras, NVR/DVR storage, power supplies, and cabling operating reliably
                year-round with scheduled preventive visits and priority fault response in Silchar
                and Barak Valley.
              </p>
              <div style={{ marginTop: '18px' }}>
                <Button href="/contact?service=cctv-security" variant="inverse" compact>
                  Enquire About CCTV AMC
                </Button>
              </div>
            </DashedFrame>
          </div>
        </section>
      )}

      {/* Process Strip */}
      <section
        className={`ds-section${service.hasAmcAnchor ? ' ds-surface-white' : ' ds-surface-paper'}`}
        aria-labelledby="how-it-works-heading"
      >
        <div className="ds-container">
          <Eyebrow align="left">PROCESS</Eyebrow>
          <h2 id="how-it-works-heading" className="ds-h2" style={{ marginTop: '10px' }}>
            How It Works
          </h2>
          <div className="ne-stepped-process">
            <article className="ne-stepped-process__item">
              <div className="ne-stepped-process__bar" aria-hidden="true" />
              <div className="ne-stepped-process__body">
                <IndexLabel index={1} />
                <h3 className="ds-h3" style={{ marginTop: '8px' }}>
                  Consult &amp; Survey
                </h3>
                <p className="ds-body" style={{ marginTop: '8px', fontSize: '0.92rem' }}>
                  Share your requirements and schedule a local site inspection in Silchar or Barak
                  Valley.
                </p>
              </div>
            </article>
            <article className="ne-stepped-process__item">
              <div className="ne-stepped-process__bar" aria-hidden="true" />
              <div className="ne-stepped-process__body">
                <IndexLabel index={2} />
                <h3 className="ds-h3" style={{ marginTop: '8px' }}>
                  Install &amp; Deliver
                </h3>
                <p className="ds-body" style={{ marginTop: '8px', fontSize: '0.92rem' }}>
                  Clean installation, configuration, testing, and full handover by our local team.
                </p>
              </div>
            </article>
            <article className="ne-stepped-process__item">
              <div className="ne-stepped-process__bar" aria-hidden="true" />
              <div className="ne-stepped-process__body">
                <IndexLabel index={3} />
                <h3 className="ds-h3" style={{ marginTop: '8px' }}>
                  Ongoing Support
                </h3>
                <p className="ds-body" style={{ marginTop: '8px', fontSize: '0.92rem' }}>
                  Same-day response and optional Annual Maintenance Contracts (AMC).
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section
        className={`ds-section${service.hasAmcAnchor ? ' ds-surface-paper' : ' ds-surface-white'}`}
        aria-labelledby="service-faq-heading"
      >
        <div className="ds-container" style={{ maxWidth: '840px' }}>
          <Eyebrow align="left">FAQS</Eyebrow>
          <h2 id="service-faq-heading" className="ds-h2" style={{ marginTop: '10px', marginBottom: '24px' }}>
            Frequently Asked Questions
          </h2>
          <FaqAccordion items={service.faqs} />
        </div>
      </section>

      {/* Related Services */}
      <section className="ds-section ds-surface-white" aria-labelledby="related-services-heading">
        <div className="ds-container">
          <Eyebrow align="left">EXPLORE MORE</Eyebrow>
          <h2 id="related-services-heading" className="ds-h2" style={{ marginTop: '10px' }}>
            Related Services
          </h2>

          <div className="ne-related-scroller">
            {relatedServices.map((rel, idx) => (
              <article key={rel.slug} className="ds-card-spec">
                <IndexLabel index={idx + 1} />
                <h3 className="ds-h3" style={{ fontSize: '1.1rem' }}>
                  {rel.shortName}
                </h3>
                <p className="ds-body" style={{ fontSize: '0.875rem', marginTop: '4px' }}>
                  {rel.metaDescription}
                </p>
                <div style={{ marginTop: 'auto', paddingTop: '8px' }}>
                  <Button href={`/${rel.slug}`} variant="text" compact>
                    View Service →
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Shared Converging Final CTA */}
      <ConvergingCta
        title={`Ready to Discuss ${service.shortName}?`}
        subtitle={`Request a free quote from our Silchar team and we will pre-select ${service.name} for you.`}
        ctaHref={`/contact?service=${service.querySlug}`}
      />
    </main>
  );
}
