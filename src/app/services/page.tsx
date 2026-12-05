import type { Metadata } from 'next';
import Link from 'next/link';
import '@/styles/services.css';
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
    <main id="main-content">
      <JsonLd data={schemaGraph} />

      <section className="ne-svc-hero">
        <div className="ds-container">
          <nav aria-label="Breadcrumb" className="ne-breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Services</span>
          </nav>
          <span className="ds-spec-caption">ALL SOLUTIONS · 01–06</span>
          <h1 className="ds-h1" style={{ marginTop: '8px', maxWidth: '22ch' }}>
            IT, Security, Web &amp; Solar Solutions in Silchar
          </h1>
          <p className="ds-body" style={{ marginTop: '14px' }}>
            Comprehensive technology, surveillance, web engineering, and solar energy services for
            homes, shops, offices, and institutions across Silchar and Barak Valley.
          </p>
        </div>
      </section>

      <section className="ds-section ds-surface-paper" aria-labelledby="services-hub-grid">
        <div className="ds-container">
          <h2 id="services-hub-grid" className="sr-only">
            Our Core Services
          </h2>
          <div className="ne-hub-list">
            {SERVICES_LIST.map((service, idx) => (
              <article
                key={service.slug}
                className={`ne-hub-row${idx % 2 === 1 ? ' ne-hub-row--reverse' : ''}`}
              >
                <div className="ne-hub-row__media">
                  <img
                    src={`/assets/img/3d/icon-${service.slug}.webp`}
                    alt={service.imageAlt}
                    width={220}
                    height={220}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    style={{ width: '180px', height: '180px', objectFit: 'contain' }}
                  />
                </div>
                <div>
                  <span className="ds-spec-caption" style={{ color: 'var(--blue-600)' }}>
                    0{idx + 1} / 06
                  </span>
                  <h3 className="ds-h2" style={{ marginTop: '6px' }}>
                    {service.name}
                  </h3>
                  <p className="ds-body" style={{ marginTop: '10px' }}>
                    {service.metaDescription}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '20px' }}>
                    <Link href={`/${service.slug}`} className="ds-btn ds-btn--primary">
                      Explore Service →
                    </Link>
                    <Link
                      href={`/contact?service=${service.querySlug}`}
                      className="ds-btn ds-btn--secondary"
                    >
                      Get Quote
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ds-section ds-surface-ink" style={{ textAlign: 'center' }}>
        <div className="ds-container" style={{ maxWidth: '680px' }}>
          <span className="ds-spec-caption">BARAK VALLEY COVERAGE</span>
          <h2 className="ds-h2" style={{ marginTop: '8px', color: 'var(--white)' }}>
            Need a Custom Quote for Your Premises?
          </h2>
          <p className="ds-body" style={{ marginTop: '12px', marginInline: 'auto' }}>
            Tell us what you need and our Silchar engineering team will respond within the same
            business day.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap', marginTop: '24px' }}>
            <Link href="/contact" className="ds-btn ds-btn--primary">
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
