import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/lib/jsonld';
import { SITE } from '@/content/site';

export const metadata: Metadata = {
  title: 'CCTV, Network & IT Guides | Nilakshith Blog',
  description:
    'Practical guides on CCTV camera planning, AMC contracts, and office LAN/VLAN networking in Silchar, Assam by Nilakshith Enterprise.',
  alternates: { canonical: `${SITE.url}/blog` },
  openGraph: {
    type: 'website',
    title: 'CCTV, Network & IT Guides | Nilakshith Blog',
    description:
      'Practical guides on CCTV camera planning, AMC contracts, and office networking in Silchar, Assam.',
    url: `${SITE.url}/blog`,
    siteName: SITE.name,
    locale: 'en_IN',
  },
};

export default function BlogIndexPage() {
  return (
    <main id="main-content">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Blog',
          name: 'Nilakshith Enterprise Blog',
          url: `${SITE.url}/blog`,
          publisher: { '@type': 'Organization', name: SITE.name, url: SITE.url },
        }}
      />

      <section className="page-hero">
        <div className="container">
          <div className="page-hero__inner">
            <nav aria-label="Breadcrumb" className="breadcrumb">
              <Link href="/">Home</Link> <span aria-hidden="true">/</span>{' '}
              <span aria-current="page">Blog</span>
            </nav>
            <span className="eyebrow">Guides &amp; Local Tips</span>
            <h1>CCTV, Network &amp; IT Guides for Silchar</h1>
            <p>
              Practical, field-tested advice for homes, shops, schools, and offices in Silchar and
              Barak Valley.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="services-grid">
            <article className="service-card">
              <span
                style={{ fontSize: 'var(--text-xs)', color: 'var(--color-brand)', fontWeight: 700 }}
              >
                CCTV · DEC 6, 2026
              </span>
              <h2 style={{ fontSize: 'var(--text-xl)' }}>
                <Link
                  href="/blog/how-many-cctv-cameras-home-shop-silchar"
                  style={{ color: 'var(--color-text-primary)' }}
                >
                  How Many CCTV Cameras Does a Home or Shop Need?
                </Link>
              </h2>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>
                A practical blind-spot checklist, camera placement map, and hard-disk storage guide.
              </p>
              <Link
                href="/blog/how-many-cctv-cameras-home-shop-silchar"
                className="service-card__link"
              >
                Read guide →
              </Link>
            </article>

            <article className="service-card">
              <span
                style={{ fontSize: 'var(--text-xs)', color: 'var(--color-brand)', fontWeight: 700 }}
              >
                CCTV HARDWARE · DEC 6, 2026
              </span>
              <h2 style={{ fontSize: 'var(--text-xl)' }}>
                <Link
                  href="/blog/hikvision-vs-dahua-vs-cp-plus-assam"
                  style={{ color: 'var(--color-text-primary)' }}
                >
                  Hikvision vs. Dahua vs. CP Plus in Assam
                </Link>
              </h2>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>
                What matters in Assam&apos;s monsoon humidity and voltage fluctuations when picking a
                camera ecosystem.
              </p>
              <Link
                href="/blog/hikvision-vs-dahua-vs-cp-plus-assam"
                className="service-card__link"
              >
                Read guide →
              </Link>
            </article>

            <article className="service-card">
              <span
                style={{ fontSize: 'var(--text-xs)', color: 'var(--color-brand)', fontWeight: 700 }}
              >
                NETWORKING · DEC 6, 2026
              </span>
              <h2 style={{ fontSize: 'var(--text-xl)' }}>
                <Link
                  href="/blog/why-office-wifi-drops-vlan-access-points"
                  style={{ color: 'var(--color-text-primary)' }}
                >
                  Why Office Wireless Drops Under Load — And How VLANs Fix It
                </Link>
              </h2>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>
                Fixing single-unit congestion, concrete wall dead zones, and guest isolation with
                managed access points and VLANs.
              </p>
              <Link
                href="/blog/why-office-wifi-drops-vlan-access-points"
                className="service-card__link"
              >
                Read guide →
              </Link>
            </article>

            <article className="service-card">
              <span
                style={{ fontSize: 'var(--text-xs)', color: 'var(--color-brand)', fontWeight: 700 }}
              >
                AMC &amp; SUPPORT · DEC 6, 2026
              </span>
              <h2 style={{ fontSize: 'var(--text-xl)' }}>
                <Link
                  href="/blog/what-to-check-before-signing-amc-barak-valley"
                  style={{ color: 'var(--color-text-primary)' }}
                >
                  What to Check Before Signing an IT or CCTV AMC
                </Link>
              </h2>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>
                Response windows, spare-part exclusions, and preventive visit schedules to verify in
                writing.
              </p>
              <Link
                href="/blog/what-to-check-before-signing-amc-barak-valley"
                className="service-card__link"
              >
                Read guide →
              </Link>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
