import Link from 'next/link';
import '@/styles/services.css';
import { FaqAccordion } from '@/components/FaqAccordion';
import { SignalProcessPath } from '@/components/HomeClientSections';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';
import type { ServiceEmphasis } from '@/components/three/ConnectedBlockScene';
import { Hero3DView } from '@/components/three/Hero3DView';
import { Lazy3DRoot } from '@/components/three/Lazy3DRoot';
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

  // Eliminate orphan card when offers count is odd (e.g., 7 solar items)
  const hasFeaturedOffer = service.offers.length % 2 === 1;
  const featuredOffer = hasFeaturedOffer ? service.offers[0] : null;
  const gridOffers = hasFeaturedOffer ? service.offers.slice(1) : service.offers;

  return (
    <main id="main-content">
      <JsonLd data={schemaGraph} />
      <Lazy3DRoot />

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
              <span className="ds-spec-caption">SILCHAR &amp; BARAK VALLEY</span>
              <h1 className="ds-h1" style={{ marginTop: '8px' }}>
                {service.name}
              </h1>
              <p className="ds-body" style={{ marginTop: '14px' }}>
                {service.heroIntro}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '24px' }}>
                <Link href={`/contact?service=${service.querySlug}`} className="ds-btn ds-btn--primary">
                  Get a Free Quote
                </Link>
                <a
                  href={SITE.whatsappDefaultUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ds-btn ds-btn--whatsapp"
                  data-wa-cta={`service-${service.slug}`}
                >
                  <WhatsAppIcon size={16} />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>

            <div>
              <Hero3DView
                emphasis={service.slug as ServiceEmphasis}
                posterSrc={`/assets/img/3d/icon-${service.slug}.webp`}
                caption={service.imageAlt}
              />
            </div>
          </div>
        </div>
      </section>

      {/* What We Offer (Zero Orphan Grid) */}
      <section className="ds-section ds-surface-white" aria-labelledby="what-we-offer-heading">
        <div className="ds-container">
          <div style={{ maxWidth: '640px' }}>
            <span className="ds-spec-caption">SERVICE SCOPE</span>
            <h2 id="what-we-offer-heading" className="ds-h2" style={{ marginTop: '8px' }}>
              What We Offer
            </h2>
            <p className="ds-body" style={{ marginTop: '10px' }}>
              {service.overviewText}
            </p>
          </div>

          <div className="ne-offers-grid">
            {featuredOffer && (
              <article className="ne-offer-featured">
                <span className="ds-spec-caption" style={{ color: 'var(--blue-600)' }}>
                  01 / 0{service.offers.length} · CORE CAPABILITY
                </span>
                <h3 className="ds-h3" style={{ marginTop: '6px' }}>
                  {featuredOffer.title}
                </h3>
                <p className="ds-body" style={{ marginTop: '8px' }}>
                  {featuredOffer.description}
                </p>
              </article>
            )}

            {gridOffers.map((offer, i) => (
              <article key={offer.title} className="ds-card-spec spec-frame">
                <span className="ds-spec-caption">
                  0{i + (hasFeaturedOffer ? 2 : 1)} / 0{service.offers.length}
                </span>
                <h3 className="ds-h3" style={{ marginTop: '6px' }}>
                  {offer.title}
                </h3>
                <p className="ds-body" style={{ marginTop: '6px', fontSize: '0.9375rem' }}>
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
            <div className="ne-offer-featured" style={{ background: 'var(--white)' }}>
              <span className="ds-spec-caption" style={{ color: 'var(--blue-600)' }}>
                ANNUAL MAINTENANCE
              </span>
              <h2 id="amc-heading" className="ds-h2" style={{ marginTop: '6px' }}>
                CCTV AMC (Annual Maintenance Contracts)
              </h2>
              <p className="ds-body" style={{ marginTop: '10px' }}>
                Keep your cameras, NVR/DVR storage, power supplies, and cabling operating reliably
                year-round with scheduled preventive visits and priority fault response in Silchar
                and Barak Valley.
              </p>
              <div style={{ marginTop: '18px' }}>
                <Link href="/contact?service=cctv-security" className="ds-btn ds-btn--primary">
                  Enquire About CCTV AMC
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* How It Works (Signal-Line Process) */}
      <section
        className={`ds-section${service.hasAmcAnchor ? ' ds-surface-white' : ' ds-surface-paper'}`}
        aria-labelledby="how-it-works-heading"
      >
        <div className="ds-container">
          <span className="ds-spec-caption">SIMPLE PROCESS</span>
          <h2 id="how-it-works-heading" className="ds-h2" style={{ marginTop: '8px' }}>
            How It Works
          </h2>
          <SignalProcessPath />
        </div>
      </section>

      {/* Why Choose Us */}
      <section
        className={`ds-section${service.hasAmcAnchor ? ' ds-surface-paper' : ' ds-surface-white'}`}
        aria-labelledby="why-choose-heading"
      >
        <div className="ds-container">
          <span className="ds-spec-caption">LOCAL EXPERTISE</span>
          <h2 id="why-choose-heading" className="ds-h2" style={{ marginTop: '8px' }}>
            Why Choose Nilakshith Enterprise
          </h2>

          <div className="ne-why-grid">
            <article className="ds-card-spec">
              <span className="ds-spec-caption">01 / 04</span>
              <h3 className="ds-h3" style={{ marginTop: '6px' }}>
                Local Silchar Team
              </h3>
              <p className="ds-body" style={{ fontSize: '0.9375rem' }}>
                Based at Kathal Road, Rangirkhari, Silchar with 10+ years of experience serving
                Assam.
              </p>
            </article>
            <article className="ds-card-spec">
              <span className="ds-spec-caption">02 / 04</span>
              <h3 className="ds-h3" style={{ marginTop: '6px' }}>
                Same-Day Response
              </h3>
              <p className="ds-body" style={{ fontSize: '0.9375rem' }}>
                Prompt on-site visits and technical assistance Monday through Saturday, 9 AM to 7 PM.
              </p>
            </article>
            <article className="ds-card-spec">
              <span className="ds-spec-caption">03 / 04</span>
              <h3 className="ds-h3" style={{ marginTop: '6px' }}>
                500+ Happy Clients
              </h3>
              <p className="ds-body" style={{ fontSize: '0.9375rem' }}>
                Trusted by 500+ customers across homes, shops, schools, and offices in Barak Valley.
              </p>
            </article>
            <article className="ds-card-spec">
              <span className="ds-spec-caption">04 / 04</span>
              <h3 className="ds-h3" style={{ marginTop: '6px' }}>
                AMC Options Available
              </h3>
              <p className="ds-body" style={{ fontSize: '0.9375rem' }}>
                Flexible Annual Maintenance Contracts to keep your systems dependable all year.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="ds-section ds-surface-paper" aria-labelledby="service-faq-heading">
        <div className="ds-container" style={{ maxWidth: '840px' }}>
          <span className="ds-spec-caption">FAQS</span>
          <h2 id="service-faq-heading" className="ds-h2" style={{ marginTop: '8px', marginBottom: '24px' }}>
            Frequently Asked Questions
          </h2>
          <FaqAccordion items={service.faqs} />
        </div>
      </section>

      {/* Related Services */}
      <section className="ds-section ds-surface-white" aria-labelledby="related-services-heading">
        <div className="ds-container">
          <span className="ds-spec-caption">EXPLORE MORE</span>
          <h2 id="related-services-heading" className="ds-h2" style={{ marginTop: '8px' }}>
            Related Services
          </h2>

          <div className="ne-related-scroller">
            {relatedServices.map((rel) => (
              <article key={rel.slug} className="ds-card-spec">
                <h3 className="ds-h3" style={{ fontSize: '1.05rem' }}>
                  {rel.shortName}
                </h3>
                <p className="ds-body" style={{ fontSize: '0.875rem', marginTop: '6px' }}>
                  {rel.metaDescription}
                </p>
                <Link
                  href={`/${rel.slug}`}
                  className="ds-link-arrow"
                  style={{ marginTop: 'auto', fontSize: '0.875rem' }}
                >
                  View Service →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Dark Ink Final CTA */}
      <section className="ds-section ds-surface-ink" style={{ textAlign: 'center' }}>
        <div className="ds-container" style={{ maxWidth: '680px' }}>
          <span className="ds-spec-caption">FREE SITE CONSULTATION</span>
          <h2 className="ds-h2" style={{ color: 'var(--white)', marginTop: '8px' }}>
            Ready to Discuss {service.shortName}?
          </h2>
          <p className="ds-body" style={{ marginTop: '12px', marginInline: 'auto' }}>
            Request a free quote from our Silchar team and we will pre-select {service.name} for
            you.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap', marginTop: '24px' }}>
            <Link href={`/contact?service=${service.querySlug}`} className="ds-btn ds-btn--primary">
              Get a Free Quote
            </Link>
            <a
              href={`tel:${SITE.phone}`}
              className="ds-btn ds-btn--secondary"
              style={{ color: 'var(--white)', borderColor: 'rgba(255,255,255,0.35)' }}
            >
              Call {SITE.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
