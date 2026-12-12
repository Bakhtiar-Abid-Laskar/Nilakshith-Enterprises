import type { Metadata } from 'next';
import Link from 'next/link';
import '@/styles/pages.css';
import { Reveal } from '@/components/motion/Reveal';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { SITE } from '@/content/site';
import { JsonLd, buildBreadcrumbNode, buildWebPageNode, buildWebsiteNode } from '@/lib/jsonld';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Privacy & Cookies Policy | Nilakshith Enterprise',
  description:
    'Read Nilakshith Enterprise Privacy & Cookies Policy (DPDP Act): data collected, cookie controls, retention practices, and your privacy rights in India.',
  path: '/privacy',
  ogTitle: 'Privacy & Cookies Policy — Nilakshith Enterprise',
  ogDescription:
    'Privacy & Cookies Policy (DPDP Act draft) for Nilakshith Enterprise in Silchar, Assam.',
});

export default function PrivacyPage() {
  return (
    <main id="main-content">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            buildWebsiteNode(),
            buildWebPageNode({
              url: `${SITE.url}/privacy`,
              name: 'Privacy & Cookies Policy | Nilakshith Enterprise',
              description:
                'Privacy & Cookies Policy for Nilakshith Enterprise in Silchar, Assam.',
            }),
            buildBreadcrumbNode([
              { name: 'Home', url: `${SITE.url}/` },
              { name: 'Privacy Policy', url: `${SITE.url}/privacy` },
            ]),
          ],
        }}
      />
      <section className="ne-page-hero">
        <div className="ds-container">
          <div className="ne-page-hero__inner">
            <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Privacy Policy' }]} />
            <Reveal variant="up" immediate delay={0}>
              <span className="ds-spec-caption">LEGAL POLICY — DRAFT FOR LEGAL REVIEW</span>
            </Reveal>
            <Reveal variant="mask" immediate delay={0}>
              <h1 className="ds-h1" style={{ marginTop: '8px' }}>
                Privacy &amp; Cookies Policy
              </h1>
            </Reveal>
            <Reveal variant="up" immediate delay={0.06}>
              <p className="ds-body" style={{ marginTop: '12px' }}>
                Last updated: December 6, 2026. <strong>Draft for legal review</strong> aligned with
                India&apos;s Digital Personal Data Protection (DPDP) Act, 2023 and DPDP Rules.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="ds-section ds-surface-white" aria-labelledby="policy-heading">
        <div className="ds-container">
          <h2 id="policy-heading" className="sr-only">
            Privacy Policy Content
          </h2>

          <div className="ne-legal-layout">
            <aside className="ne-legal-toc" aria-label="Policy sections">
              <span className="ds-spec-caption">ON THIS PAGE</span>
              <ul className="ne-legal-toc__list">
                <li><a href="#sec-1">1. Data Fiduciary &amp; Scope</a></li>
                <li><a href="#sec-2">2. Personal Data Collected</a></li>
                <li><a href="#sec-3">3. Purpose &amp; Lawful Basis</a></li>
                <li><a href="#sec-4">4. Cookies &amp; Consent</a></li>
                <li><a href="#sec-5">5. Data Sharing &amp; Retention</a></li>
                <li><a href="#sec-6">6. Your DPDP Rights</a></li>
                <li><a href="#sec-7">7. Grievance &amp; Contact</a></li>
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
                <strong>Notice:</strong> This document is a <strong>draft prepared for legal review</strong>{' '}
                to reflect actual data practices on <code>nilakshithenterprise.com</code> and
                requirements under India&apos;s Digital Personal Data Protection (DPDP) Act, 2023.
              </div>

              <section id="sec-1">
                <h3 className="ds-h3">1. Data Fiduciary &amp; Scope</h3>
                <p className="ds-body" style={{ marginTop: '8px' }}>
                  {SITE.name} (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;, GSTIN:{' '}
                  {SITE.gstin}) acts as the Data Fiduciary for personal data collected through{' '}
                  <Link href="/">nilakshithenterprise.com</Link>. This policy explains what data we
                  actually collect, why we process it, how cookies and storage are used, and how you
                  can exercise your rights under the DPDP Act, 2023.
                </p>
              </section>

              <section id="sec-2">
                <h3 className="ds-h3">2. Personal Data We Actually Collect</h3>
                <p className="ds-body" style={{ marginTop: '8px' }}>
                  We do not require user accounts or login. We only collect personal data when you
                  actively submit an enquiry or contact us:
                </p>
                <ul className="ds-body" style={{ marginTop: '8px', paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <li>
                    <strong>Enquiry Form Data:</strong> Full name, phone number, optional email
                    address, service selected (Network Infrastructure, CCTV &amp; Security, Website
                    Design, Mobile App Development, IT Support, or Solar Energy), optional
                    project/camera/requirement details, installation address, district/state, and
                    how you heard about us. Submitted data is validated via our Vercel API (
                    <code>/api/contact</code>) and stored in our Google Forms / Google Sheets
                    enquiry inbox.
                  </li>
                  <li>
                    <strong>WhatsApp &amp; Phone Enquiries:</strong> If you click a WhatsApp or call
                    link, we receive your phone number and conversation details directly on WhatsApp
                    or voice call.
                  </li>
                  <li>
                    <strong>Server &amp; Security Logs:</strong> Our hosting provider (Vercel)
                    processes standard technical request data (IP address, user agent, timestamp) to
                    deliver pages and enforce form rate limiting.
                  </li>
                </ul>
              </section>

              <section id="sec-3">
                <h3 className="ds-h3">3. Purpose &amp; Lawful Basis (DPDP Act, 2023)</h3>
                <p className="ds-body" style={{ marginTop: '8px' }}>
                  We process your personal data strictly on the basis of your explicit consent and
                  for legitimate service delivery:
                </p>
                <ul className="ds-body" style={{ marginTop: '8px', paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <li>To respond to your enquiry, confirm serviceability in Silchar/Cachar, and schedule site surveys or installations.</li>
                  <li>To provide ongoing customer support, IT/network troubleshooting, or CCTV AMC maintenance.</li>
                  <li>To prevent automated spam and abuse on our enquiry form (rate limiting).</li>
                  <li>To comply with applicable Indian laws and regulatory obligations.</li>
                </ul>
              </section>

              <section id="sec-4">
                <h3 className="ds-h3">4. Cookies, Local Storage &amp; Consent Controls</h3>
                <p className="ds-body" style={{ marginTop: '8px', marginBottom: '12px' }}>
                  Non-essential scripts (such as analytics or third-party embeds) do{' '}
                  <strong>not</strong> load unless you grant consent. You can accept, reject, or
                  customize your preferences at any time using the{' '}
                  <button
                    type="button"
                    data-open-cookie-prefs
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'var(--blue-600)',
                      textDecoration: 'underline',
                      cursor: 'pointer',
                      font: 'inherit',
                      padding: 0,
                    }}
                  >
                    Cookie Preferences
                  </button>{' '}
                  control.
                </p>

                <div
                  style={{ overflowX: 'auto' }}
                  tabIndex={0}
                  role="region"
                  aria-label="Cookies and local storage table"
                >
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
                    <thead>
                      <tr style={{ background: 'var(--paper)', textAlign: 'left' }}>
                        <th style={{ padding: '10px', border: '1px solid var(--hairline-strong)' }}>Name / Key</th>
                        <th style={{ padding: '10px', border: '1px solid var(--hairline-strong)' }}>Category</th>
                        <th style={{ padding: '10px', border: '1px solid var(--hairline-strong)' }}>Purpose</th>
                        <th style={{ padding: '10px', border: '1px solid var(--hairline-strong)' }}>Duration</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ padding: '10px', border: '1px solid var(--hairline)' }}><code>ne_consent_v1</code> (localStorage)</td>
                        <td style={{ padding: '10px', border: '1px solid var(--hairline)' }}>Essential</td>
                        <td style={{ padding: '10px', border: '1px solid var(--hairline)' }}>Stores your cookie consent choices (essential, analytics, functional).</td>
                        <td style={{ padding: '10px', border: '1px solid var(--hairline)' }}>Persistent until cleared</td>
                      </tr>
                      <tr>
                        <td style={{ padding: '10px', border: '1px solid var(--hairline)' }}>Google Maps embed (<code>NID</code>, <code>CONSENT</code>)</td>
                        <td style={{ padding: '10px', border: '1px solid var(--hairline)' }}>Functional</td>
                        <td style={{ padding: '10px', border: '1px solid var(--hairline)' }}>Loaded only when you consent to functional embeds or click to load the map.</td>
                        <td style={{ padding: '10px', border: '1px solid var(--hairline)' }}>Set by Google</td>
                      </tr>
                      <tr>
                        <td style={{ padding: '10px', border: '1px solid var(--hairline)' }}>Google Analytics (<code>_ga</code>, <code>_ga_*</code>)</td>
                        <td style={{ padding: '10px', border: '1px solid var(--hairline)' }}>Analytics</td>
                        <td style={{ padding: '10px', border: '1px solid var(--hairline)' }}>Optional traffic measurement; only activated if you opt in to Analytics cookies (Google Consent Mode v2).</td>
                        <td style={{ padding: '10px', border: '1px solid var(--hairline)' }}>Up to 2 years (if enabled)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>

              <section id="sec-5">
                <h3 className="ds-h3">5. Data Sharing, Retention &amp; Security</h3>
                <p className="ds-body" style={{ marginTop: '8px' }}>
                  We do <strong>not</strong> sell or rent your personal data. Enquiry submissions are
                  stored using Google Forms / Google Workspace and hosting infrastructure provided by
                  Vercel. We retain enquiry records only for as long as needed to fulfil your
                  service request, maintain warranty/AMC records, or meet statutory requirements.
                </p>
              </section>

              <section id="sec-6">
                <h3 className="ds-h3">6. Your Rights Under the DPDP Act, 2023</h3>
                <p className="ds-body" style={{ marginTop: '8px' }}>
                  As a Data Principal in India, you have the right to:
                </p>
                <ul className="ds-body" style={{ marginTop: '8px', paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <li>Obtain a summary of personal data we process about you.</li>
                  <li>Request correction, completion, updating, or erasure of your personal data.</li>
                  <li>Withdraw consent at any time (without affecting prior lawful processing).</li>
                  <li>Nominate another individual to exercise your rights in the event of death or incapacity.</li>
                  <li>Lodge a grievance with our contact below (and escalate to the Data Protection Board of India if unresolved).</li>
                </ul>
              </section>

              <section id="sec-7" className="ds-card-spec">
                <h3 className="ds-h3">7. Grievance &amp; Contact Details</h3>
                <p className="ds-body" style={{ marginTop: '8px' }}>
                  To exercise your data rights or raise a privacy grievance, contact:
                </p>
                <p className="ds-body" style={{ marginTop: '8px' }}>
                  <strong>{SITE.name}</strong>
                  <br />
                  {SITE.address.fullAddress}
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
