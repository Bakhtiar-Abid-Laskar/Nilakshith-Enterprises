import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: "Terms of Service — Nilakshith Enterprise",
  description: "Terms of Service (draft for legal review) for Nilakshith Enterprise network infrastructure, CCTV surveillance, website design, IT support, and solar energy services in Silchar, Assam.",
  alternates: { canonical: "https://www.nilakshithenterprise.com/terms" },

  openGraph: {
    type: 'website',
    title: "Terms of Service — Nilakshith Enterprise",
    description: "Terms of Service (draft for legal review) for Nilakshith Enterprise in Silchar, Assam.",
    url: "https://www.nilakshithenterprise.com/terms",
    siteName: 'Nilakshith Enterprise',
    locale: 'en_IN',
  },
};

export default function TermsPage() {
  return (
    <main id="main-content">
      <section className="page-hero">
      <div className="container">
        <div className="page-hero__inner">
          <nav aria-label="Breadcrumb" className="breadcrumb">
            <Link href="/">Home</Link> <span aria-hidden="true">/</span> <span aria-current="page">Terms of Service</span>
          </nav>
          <span className="eyebrow">Legal — Draft for Legal Review</span>
          <h1>Terms of Service</h1>
          <p>Last updated: December 6, 2026. <strong>Draft for legal review</strong> governing use of <code>nilakshithenterprise.com</code> and service enquiries with Nilakshith Enterprise.</p>
        </div>
      </div>
    </section>

    <section className="section" aria-labelledby="terms-heading">
      <div className="container" style={{ maxWidth: '800px' }}>
        <h2 id="terms-heading" className="sr-only">Terms of Service Content</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          <div role="note" style={{ background: 'var(--color-brand-light)', border: '1px solid var(--color-brand-border)', borderRadius: 'var(--radius-md)', padding: 'var(--space-4)', fontSize: 'var(--text-sm)', lineHeight: '1.6' }}>
            <strong>Notice:</strong> This document is a <strong>draft prepared for legal review</strong>. Final commercial terms are confirmed on your written quotation, installation order, or Annual Maintenance Contract (AMC).
          </div>

          <div>
            <h3 style={{ fontSize: 'var(--text-xl)', marginBottom: 'var(--space-2)', color: 'var(--color-text-primary)' }}>1. Acceptance of Terms</h3>
            <p style={{ lineHeight: '1.8' }}>By accessing <Link href="/">nilakshithenterprise.com</Link> or submitting an enquiry to Nilakshith Enterprise (GSTIN: 18AMXPD3978P1ZV), you agree to these Terms of Service and our <Link href="/privacy">Privacy &amp; Cookies Policy</Link>.</p>
          </div>

          <div>
            <h3 style={{ fontSize: 'var(--text-xl)', marginBottom: 'var(--space-2)', color: 'var(--color-text-primary)' }}>2. Service Enquiries, Surveys &amp; Quotations</h3>
            <p style={{ lineHeight: '1.8' }}>Information on this website—including service scopes, CCTV packages, website development, IT support, and solar energy estimates—is for general guidance. Final feasibility, cable run length, hardware selection, and pricing are confirmed after an on-site or consultation check in Silchar / Cachar.</p>
          </div>

          <div>
            <h3 style={{ fontSize: 'var(--text-xl)', marginBottom: 'var(--space-2)', color: 'var(--color-text-primary)' }}>3. Installation, Hardware Warranty &amp; AMC</h3>
            <ul style={{ listStyleType: 'disc', paddingLeft: 'var(--space-5)', display: 'flex', flexDirection: 'column', gap: 'var(--space-1)', lineHeight: '1.7' }}>
              <li><strong>Network Infrastructure &amp; Solar:</strong> Installation feasibility depends on site survey, cabling pathways, and electrical/structural conditions at your premises.</li>
              <li><strong>CCTV &amp; Surveillance:</strong> Hardware warranties follow the respective manufacturer (Hikvision, Dahua, CP Plus) and invoice terms. Physical damage, power surges, lightning, and unauthorized tampering are excluded unless explicitly covered.</li>
              <li><strong>Website Design, AMC &amp; IT Support:</strong> Project milestones, preventive visits, response windows, and spare-part coverage are governed by the signed quotation or Annual Maintenance Contract schedule.</li>
            </ul>
          </div>

          <div>
            <h3 style={{ fontSize: 'var(--text-xl)', marginBottom: 'var(--space-2)', color: 'var(--color-text-primary)' }}>4. Acceptable Use &amp; Website Content</h3>
            <p style={{ lineHeight: '1.8' }}>You agree not to misuse our enquiry forms, attempt automated scraping/flooding, or disrupt site availability. All trademarks, brand logos, and product names remain the property of their respective owners.</p>
          </div>

          <div>
            <h3 style={{ fontSize: 'var(--text-xl)', marginBottom: 'var(--space-2)', color: 'var(--color-text-primary)' }}>5. Limitation of Liability &amp; Governing Law</h3>
            <p style={{ lineHeight: '1.8' }}>To the fullest extent permitted by Indian law, Nilakshith Enterprise is not liable for indirect, incidental, or consequential losses arising from third-party utility outages, power failures, or force majeure events. These terms are governed by the laws of India, with courts in Silchar, Assam having jurisdiction.</p>
          </div>

          <div style={{ backgroundColor: 'var(--color-bg-surface)', padding: 'var(--space-5)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)' }}>
            <h3 style={{ fontSize: 'var(--text-xl)', marginBottom: 'var(--space-2)', color: 'var(--color-text-primary)' }}>6. Contact</h3>
            <p style={{ marginBottom: 'var(--space-1)' }}><strong>Nilakshith Enterprise</strong> — Kathal Road, Near Maharishi Vidyamandir, Rangirkhari, Silchar, Assam 788005</p>
            <p style={{ marginBottom: 'var(--space-1)' }}>Email: <a href="mailto:info@nilakshithenterprise.com">info@nilakshithenterprise.com</a></p>
            <p style={{ marginBottom: '0' }}>Phone / WhatsApp: <a href="tel:+919706817032">+91 97068 17032</a></p>
          </div>
        </div>
      </div>
    </section>
    </main>
  );
}
