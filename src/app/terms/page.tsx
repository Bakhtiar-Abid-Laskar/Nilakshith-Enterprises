import type { Metadata } from 'next';
import Link from 'next/link';
import '@/styles/pages.css';
import { Reveal } from '@/components/motion/Reveal';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { SITE } from '@/content/site';
import { JsonLd, buildBreadcrumbNode, buildWebPageNode, buildWebsiteNode } from '@/lib/jsonld';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Terms of Service | Nilakshith Enterprise Silchar',
  description:
    'Terms of Service governing use of nilakshithenterprise.com and IT, CCTV, website, app, support, and solar service enquiries in Silchar, Assam.',
  path: '/terms',
  ogTitle: 'Terms of Service — Nilakshith Enterprise',
  ogDescription: 'Terms of Service (draft for legal review) for Nilakshith Enterprise in Silchar, Assam.',
});

export default function TermsPage() {
  return (
    <main id="main-content">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            buildWebsiteNode(),
            buildWebPageNode({
              url: `${SITE.url}/terms`,
              name: 'Terms of Service | Nilakshith Enterprise Silchar',
              description:
                'Terms of Service governing use of nilakshithenterprise.com and IT, CCTV, website, app, support, and solar service enquiries in Silchar, Assam.',
            }),
            buildBreadcrumbNode([
              { name: 'Home', url: `${SITE.url}/` },
              { name: 'Terms of Service', url: `${SITE.url}/terms` },
            ]),
          ],
        }}
      />
      <section className="ne-page-hero">
        <div className="ds-container">
          <div className="ne-page-hero__inner">
            <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Terms of Service' }]} />
            <Reveal variant="up" immediate delay={0}>
              <span className="ds-spec-caption">LEGAL — DRAFT FOR LEGAL REVIEW</span>
            </Reveal>
            <Reveal variant="mask" immediate delay={0}>
              <h1 className="ds-h1" style={{ marginTop: '8px' }}>
                Terms of Service
              </h1>
            </Reveal>
            <Reveal variant="up" immediate delay={0.06}>
              <p className="ds-body" style={{ marginTop: '12px' }}>
                Last updated: December 6, 2026. <strong>Draft for legal review</strong> governing use
                of <code>nilakshithenterprise.com</code> and service enquiries with Nilakshith
                Enterprise.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="ds-section ds-surface-white" aria-labelledby="terms-heading">
        <div className="ds-container">
          <h2 id="terms-heading" className="sr-only">
            Terms of Service Content
          </h2>

          <div className="ne-legal-layout">
            <aside className="ne-legal-toc" aria-label="Terms sections">
              <span className="ds-spec-caption">ON THIS PAGE</span>
              <ul className="ne-legal-toc__list">
                <li><a href="#t-1">1. Acceptance of Terms</a></li>
                <li><a href="#t-2">2. Enquiries &amp; Quotations</a></li>
                <li><a href="#t-3">3. Warranty &amp; AMC</a></li>
                <li><a href="#t-4">4. Acceptable Use</a></li>
                <li><a href="#t-5">5. Liability &amp; Law</a></li>
                <li><a href="#t-6">6. Contact</a></li>
              </ul>
            </aside>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '28px', maxWidth: '68ch' }}>
              <div
                role="note"
                style={{
                  background: 'var(--blue-100)',
                  border: '1px solid rgba(26, 79, 191, 0.25)',
                  borderRadius: 'var(--r-sm)',
                  padding: '16px',
                  fontSize: '0.9rem',
                  lineHeight: 1.6,
                }}
              >
                <strong>Notice:</strong> This document is a{' '}
                <strong>draft prepared for legal review</strong>. Final commercial terms are
                confirmed on your written quotation, installation order, or Annual Maintenance
                Contract (AMC).
              </div>

              <section id="t-1">
                <h3 className="ds-h3">1. Acceptance of Terms</h3>
                <p className="ds-body" style={{ marginTop: '8px' }}>
                  By accessing <Link href="/">nilakshithenterprise.com</Link> or submitting an
                  enquiry to Nilakshith Enterprise (GSTIN: 18AMXPD3978P1ZV), you agree to these
                  Terms of Service and our <Link href="/privacy">Privacy &amp; Cookies Policy</Link>.
                </p>
              </section>

              <section id="t-2">
                <h3 className="ds-h3">2. Service Enquiries, Surveys &amp; Quotations</h3>
                <p className="ds-body" style={{ marginTop: '8px' }}>
                  Information on this website—including service scopes, CCTV packages, website
                  development, IT support, and solar energy estimates—is for general guidance. Final
                  feasibility, cable run length, hardware selection, and pricing are confirmed after
                  an on-site or consultation check in Silchar / Cachar.
                </p>
              </section>

              <section id="t-3">
                <h3 className="ds-h3">3. Installation, Hardware Warranty &amp; AMC</h3>
                <ul className="ds-body" style={{ marginTop: '8px', paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <li>
                    <strong>Network Infrastructure &amp; Solar:</strong> Installation feasibility
                    depends on site survey, cabling pathways, and electrical/structural conditions
                    at your premises.
                  </li>
                  <li>
                    <strong>CCTV &amp; Surveillance:</strong> Hardware warranties follow the
                    respective manufacturer (Hikvision, Dahua, CP Plus) and invoice terms. Physical
                    damage, power surges, lightning, and unauthorized tampering are excluded unless
                    explicitly covered.
                  </li>
                  <li>
                    <strong>Website Design, AMC &amp; IT Support:</strong> Project milestones,
                    preventive visits, response windows, and spare-part coverage are governed by the
                    signed quotation or Annual Maintenance Contract schedule.
                  </li>
                </ul>
              </section>

              <section id="t-4">
                <h3 className="ds-h3">4. Acceptable Use &amp; Website Content</h3>
                <p className="ds-body" style={{ marginTop: '8px' }}>
                  You agree not to misuse our enquiry forms, attempt automated scraping/flooding, or
                  disrupt site availability. All trademarks, brand logos, and product names remain
                  the property of their respective owners.
                </p>
              </section>

              <section id="t-5">
                <h3 className="ds-h3">5. Limitation of Liability &amp; Governing Law</h3>
                <p className="ds-body" style={{ marginTop: '8px' }}>
                  To the fullest extent permitted by Indian law, Nilakshith Enterprise is not liable
                  for indirect, incidental, or consequential losses arising from third-party utility
                  outages, power failures, or force majeure events. These terms are governed by the
                  laws of India, with courts in Silchar, Assam having jurisdiction.
                </p>
              </section>

              <section id="t-6" className="ds-card-spec">
                <h3 className="ds-h3">6. Contact</h3>
                <p className="ds-body" style={{ marginTop: '8px' }}>
                  <strong>{SITE.name}</strong> — {SITE.address.fullAddress}
                  <br />
                  Email: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                  <br />
                  Phone / WhatsApp: <a href={`tel:${SITE.phone}`}>{SITE.phoneDisplay}</a>
                </p>
              </section>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
