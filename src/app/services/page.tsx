import type { Metadata } from 'next';
import Link from 'next/link';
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

      <section className="page-hero">
        <div className="container">
          <nav aria-label="Breadcrumb" className="breadcrumb">
            <Link href="/">Home</Link> <span aria-hidden="true">/</span>{' '}
            <span aria-current="page">Services</span>
          </nav>
          <span className="eyebrow">All Solutions</span>
          <h1>IT, Security, Web &amp; Solar Solutions in Silchar</h1>
          <p>
            Comprehensive technology, surveillance, web engineering, and solar energy services for
            homes, shops, offices, and institutions across Silchar and Barak Valley.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="services-hub-grid">
        <div className="container">
          <h2 id="services-hub-grid" className="sr-only">
            Our Five Core Services
          </h2>
          <div className="services-grid">
            {SERVICES_LIST.map((service) => (
              <article key={service.slug} className="service-card" data-animate="fade-up">
                <div style={{ marginBottom: 'var(--space-3)' }}>
                  <img
                    src={service.imageSrc}
                    alt={service.imageAlt}
                    width={400}
                    height={240}
                    loading="lazy"
                    style={{
                      width: '100%',
                      height: '180px',
                      objectFit: 'contain',
                      background: 'var(--color-bg-surface)',
                      borderRadius: 'var(--radius-md)',
                      padding: 'var(--space-2)',
                    }}
                  />
                </div>
                <h3 className="service-card__title">{service.name}</h3>
                <p className="service-card__desc">{service.metaDescription}</p>
                <div
                  style={{
                    display: 'flex',
                    gap: 'var(--space-3)',
                    alignItems: 'center',
                    marginTop: 'auto',
                  }}
                >
                  <Link href={`/${service.slug}`} className="service-card__link">
                    Explore Service →
                  </Link>
                  <Link
                    href={`/contact?service=${service.querySlug}`}
                    className="btn btn--outline"
                    style={{ padding: '6px 14px', fontSize: 'var(--text-xs)' }}
                  >
                    Get Quote
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
