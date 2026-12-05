import Link from 'next/link';
import { JsonLd, buildBreadcrumbNode, buildFaqNode, buildLocalBusinessNode } from '@/lib/jsonld';
import { SITE } from '@/content/site';
import { SERVICES_LIST, type ServiceDefinition } from '@/content/services';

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

  return (
    <main id="main-content">
      <JsonLd data={schemaGraph} />

      {/* Page Hero */}
      <section className="page-hero">
        <div className="container">
          <nav aria-label="Breadcrumb" className="breadcrumb">
            <Link href="/">Home</Link> <span aria-hidden="true">/</span>{' '}
            <Link href="/services">Services</Link> <span aria-hidden="true">/</span>{' '}
            <span aria-current="page">{service.shortName}</span>
          </nav>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: 'var(--space-6)',
              alignItems: 'center',
            }}
          >
            <div>
              <span className="eyebrow">Silchar &amp; Barak Valley</span>
              <h1>{service.name}</h1>
              <p>{service.heroIntro}</p>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 'var(--space-3)',
                  marginTop: 'var(--space-5)',
                }}
              >
                <Link href={`/contact?service=${service.querySlug}`} className="btn btn--primary">
                  Get a Free Quote
                </Link>
                <a
                  href={SITE.whatsappDefaultUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--whatsapp"
                  data-wa-cta={`service-${service.slug}`}
                >
                  WhatsApp Us
                </a>
              </div>
            </div>

            <div
              style={{
                background: 'var(--color-bg-surface)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-xl)',
                padding: 'var(--space-4)',
                textAlign: 'center',
              }}
            >
              <img
                src={service.imageSrc}
                alt={service.imageAlt}
                width={480}
                height={340}
                style={{
                  width: '100%',
                  height: 'auto',
                  maxHeight: '300px',
                  objectFit: 'contain',
                  borderRadius: 'var(--radius-lg)',
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="section" aria-labelledby="what-we-offer-heading">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow" data-animate="fade-in">
              Service Scope
            </span>
            <h2 id="what-we-offer-heading" data-animate="fade-up">
              What We Offer
            </h2>
            <p data-animate="fade-up" data-animate-delay="100">
              {service.overviewText}
            </p>
          </div>

          <div className="services-grid">
            {service.offers.map((offer) => (
              <article key={offer.title} className="service-card" data-animate="fade-up">
                <h3 className="service-card__title">{offer.title}</h3>
                <p className="service-card__desc">{offer.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CCTV AMC Anchor Section (preserved for /cctv#amc and /cctv-security#amc) */}
      {service.hasAmcAnchor && (
        <section id="amc" className="section section--surface" aria-labelledby="amc-heading">
          <div className="container">
            <div className="section-header">
              <span className="eyebrow" data-animate="fade-in">
                Annual Maintenance
              </span>
              <h2 id="amc-heading" data-animate="fade-up">
                CCTV AMC (Annual Maintenance Contracts)
              </h2>
              <p data-animate="fade-up" data-animate-delay="100">
                Keep your cameras, NVR/DVR storage, power supplies, and cabling operating reliably
                year-round with scheduled preventive visits and priority fault response in Silchar
                and Barak Valley.
              </p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <Link href="/contact?service=cctv-security" className="btn btn--primary">
                Enquire About CCTV AMC
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* How It Works */}
      <section
        className={`section${service.hasAmcAnchor ? '' : ' section--surface'}`}
        aria-labelledby="how-it-works-heading"
      >
        <div className="container">
          <div className="section-header">
            <span className="eyebrow" data-animate="fade-in">
              Simple Process
            </span>
            <h2 id="how-it-works-heading" data-animate="fade-up">
              How It Works
            </h2>
          </div>

          <div className="steps-grid">
            <div className="step-card" data-animate="fade-up">
              <div className="step-card__number">1</div>
              <h3>Consult</h3>
              <p>
                Share your requirements by form, phone, or WhatsApp and schedule a site assessment
                in Silchar or Barak Valley.
              </p>
            </div>
            <div className="step-card" data-animate="fade-up" data-animate-delay="120">
              <div className="step-card__number">2</div>
              <h3>Install / Deliver</h3>
              <p>
                Our local engineers complete the installation, configuration, and testing cleanly on
                schedule.
              </p>
            </div>
            <div className="step-card" data-animate="fade-up" data-animate-delay="240">
              <div className="step-card__number">3</div>
              <h3>Support</h3>
              <p>
                Rely on same-day local technical support and optional Annual Maintenance Contracts
                (AMC).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section" aria-labelledby="why-choose-heading">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow" data-animate="fade-in">
              Local Expertise
            </span>
            <h2 id="why-choose-heading" data-animate="fade-up">
              Why Choose Nilakshith Enterprise
            </h2>
          </div>

          <div className="services-grid">
            <article className="service-card" data-animate="fade-up">
              <h3 className="service-card__title">Local Silchar Team</h3>
              <p className="service-card__desc">
                Based at Kathal Road, Rangirkhari, Silchar with 10+ years of experience serving
                Assam.
              </p>
            </article>
            <article className="service-card" data-animate="fade-up" data-animate-delay="100">
              <h3 className="service-card__title">Same-Day Response</h3>
              <p className="service-card__desc">
                Prompt on-site visits and technical assistance Monday through Saturday, 9 AM to 7 PM.
              </p>
            </article>
            <article className="service-card" data-animate="fade-up" data-animate-delay="200">
              <h3 className="service-card__title">500+ Happy Clients</h3>
              <p className="service-card__desc">
                Trusted by 500+ customers across homes, shops, schools, and offices in Barak Valley.
              </p>
            </article>
            <article className="service-card" data-animate="fade-up" data-animate-delay="300">
              <h3 className="service-card__title">AMC Options Available</h3>
              <p className="service-card__desc">
                Flexible Annual Maintenance Contracts to keep your systems dependable all year.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="section section--surface" aria-labelledby="service-faq-heading">
        <div className="container" style={{ maxWidth: '820px' }}>
          <div className="section-header">
            <span className="eyebrow" data-animate="fade-in">
              FAQs
            </span>
            <h2 id="service-faq-heading" data-animate="fade-up">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="faq-list">
            {service.faqs.map((faq) => (
              <div key={faq.question} className="faq-item">
                <div className="faq-item__question">
                  <span>{faq.question}</span>
                  <span className="faq-item__icon" aria-hidden="true">
                    +
                  </span>
                </div>
                <div className="faq-item__answer">
                  <div className="faq-item__answer-inner">
                    <p>{faq.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Services + Final CTA */}
      <section className="section" aria-labelledby="related-services-heading">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Explore More</span>
            <h2 id="related-services-heading">Related Services</h2>
          </div>
          <div className="services-grid" style={{ marginBottom: 'var(--space-7)' }}>
            {relatedServices.map((rel) => (
              <article key={rel.slug} className="service-card">
                <h3 className="service-card__title">{rel.name}</h3>
                <p className="service-card__desc">{rel.metaDescription}</p>
                <Link href={`/${rel.slug}`} className="service-card__link">
                  View Service →
                </Link>
              </article>
            ))}
          </div>

          <div
            className="cta-banner"
            style={{
              background: 'var(--color-bg-dark)',
              color: 'var(--color-text-inverse)',
              padding: 'var(--space-7) var(--space-6)',
              borderRadius: 'var(--radius-xl)',
              textAlign: 'center',
            }}
          >
            <h2 style={{ color: 'var(--color-text-inverse)', marginBottom: 'var(--space-3)' }}>
              Ready to Discuss {service.shortName}?
            </h2>
            <p
              style={{
                color: 'rgba(255,255,255,0.82)',
                maxWidth: '600px',
                margin: '0 auto var(--space-5)',
              }}
            >
              Request a free quote from our Silchar team and we will pre-select {service.name} for
              you.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
              <Link href={`/contact?service=${service.querySlug}`} className="btn btn--primary">
                Get a Free Quote
              </Link>
              <a
                href={`tel:${SITE.phone}`}
                className="btn btn--outline"
                style={{ color: '#FFFFFF', borderColor: 'rgba(255,255,255,0.4)' }}
              >
                Call {SITE.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
