import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: "Privacy & Cookies Policy — Nilakshith Enterprise",
  description: "Read Nilakshith Enterprise's Privacy & Cookies Policy (DPDP Act draft): data collected, cookie list, consent controls, and your rights in India.",
  alternates: { canonical: "https://www.nilakshithenterprise.com/privacy" },

  openGraph: {
    type: 'website',
    title: "Privacy & Cookies Policy — Nilakshith Enterprise",
    description: "Privacy & Cookies Policy (DPDP Act draft) for Nilakshith Enterprise in Silchar, Assam.",
    url: "https://www.nilakshithenterprise.com/privacy",
    siteName: 'Nilakshith Enterprise',
    locale: 'en_IN',
  },
};

export default function PrivacyPage() {
  return (
    <main id="main-content">
      
    <section className="page-hero">
      <div className="container">
        <div className="page-hero__inner">
          <nav aria-label="Breadcrumb" className="breadcrumb">
            <Link href="/">Home</Link> <span aria-hidden="true">/</span> <span aria-current="page">Privacy Policy</span>
          </nav>
          <span className="eyebrow animate-load hero-eyebrow-fade-up">Legal Policy — Draft for Legal Review</span>
          <h1 className="animate-load hero-title-line1-fade-up">Privacy &amp; Cookies Policy</h1>
          <p className="animate-load hero-subtext-fade-in">Last updated: December 6, 2026. <strong>Draft for legal review</strong> aligned with India&apos;s Digital Personal Data Protection (DPDP) Act, 2023 and DPDP Rules.</p>
        </div>
      </div>
    </section>

    
    <section className="section" aria-labelledby="policy-heading">
      <div className="container" style={{ maxWidth: '800px' }}>
        <h2 id="policy-heading" style={{ display: 'none' }}>Privacy Policy Content</h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          
          <div role="note" style={{ background: 'var(--color-brand-light)', border: '1px solid var(--color-brand-border)', borderRadius: 'var(--radius-md)', padding: 'var(--space-4)', fontSize: 'var(--text-sm)', lineHeight: '1.6' }}>
            <strong>Notice:</strong> This document is a <strong>draft prepared for legal review</strong> to reflect actual data practices on <code>nilakshithenterprise.com</code> and requirements under India&apos;s Digital Personal Data Protection (DPDP) Act, 2023.
          </div>

          <div>
            <h3 style={{ fontSize: 'var(--text-xl)', marginBottom: 'var(--space-2)', color: 'var(--color-text-primary)' }}>1. Data Fiduciary &amp; Scope</h3>
            <p style={{ marginBottom: 'var(--space-3)', lineHeight: '1.8' }}>Nilakshith Enterprise (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;, GSTIN: 18AMXPD3978P1ZV) acts as the Data Fiduciary for personal data collected through <Link href="/">nilakshithenterprise.com</Link>. This policy explains what data we actually collect, why we process it, how cookies and storage are used, and how you can exercise your rights under the DPDP Act, 2023.</p>
          </div>

          <div>
            <h3 style={{ fontSize: 'var(--text-xl)', marginBottom: 'var(--space-2)', color: 'var(--color-text-primary)' }}>2. Personal Data We Actually Collect</h3>
            <p style={{ marginBottom: 'var(--space-2)', lineHeight: '1.8' }}>We do not require user accounts or login. We only collect personal data when you actively submit an enquiry or contact us:</p>
            <ul style={{ listStyleType: 'disc', paddingLeft: 'var(--space-5)', display: 'flex', flexDirection: 'column', gap: 'var(--space-1)', lineHeight: '1.7' }}>
              <li><strong>Enquiry Form Data:</strong> Full name, phone number, optional email address, service selected (Network Infrastructure, CCTV &amp; Security, Website Design, Mobile App Development, IT Support, or Solar Energy), optional project/camera/requirement details, installation address, district/state, and how you heard about us. Submitted data is validated via our Vercel API (<code>/api/contact</code>) and stored in our Google Forms / Google Sheets enquiry inbox.</li>
              <li><strong>WhatsApp &amp; Phone Enquiries:</strong> If you click a WhatsApp or call link, we receive your phone number and conversation details directly on WhatsApp or voice call.</li>
              <li><strong>Server &amp; Security Logs:</strong> Our hosting provider (Vercel) processes standard technical request data (IP address, user agent, timestamp) to deliver pages and enforce form rate limiting.</li>
            </ul>
          </div>

          <div>
            <h3 style={{ fontSize: 'var(--text-xl)', marginBottom: 'var(--space-2)', color: 'var(--color-text-primary)' }}>3. Purpose &amp; Lawful Basis (DPDP Act, 2023)</h3>
            <p style={{ marginBottom: 'var(--space-2)', lineHeight: '1.8' }}>We process your personal data strictly on the basis of your explicit consent and for legitimate service delivery:</p>
            <ul style={{ listStyleType: 'disc', paddingLeft: 'var(--space-5)', display: 'flex', flexDirection: 'column', gap: 'var(--space-1)', lineHeight: '1.7' }}>
              <li>To respond to your enquiry, confirm serviceability in Silchar/Cachar, and schedule site surveys or installations.</li>
              <li>To provide ongoing customer support, IT/network troubleshooting, or CCTV AMC maintenance.</li>
              <li>To prevent automated spam and abuse on our enquiry form (rate limiting).</li>
              <li>To comply with applicable Indian laws and regulatory obligations.</li>
            </ul>
          </div>

          <div>
            <h3 style={{ fontSize: 'var(--text-xl)', marginBottom: 'var(--space-2)', color: 'var(--color-text-primary)' }}>4. Cookies, Local Storage &amp; Consent Controls</h3>
            <p style={{ marginBottom: 'var(--space-3)', lineHeight: '1.8' }}>Non-essential scripts (such as analytics or third-party embeds) do <strong>not</strong> load unless you grant consent. You can accept, reject, or customize your preferences at any time using the <button type="button" className="btn-link" data-open-cookie-prefs style={{ background: 'none', border: 'none', color: 'var(--color-brand)', textDecoration: 'underline', cursor: 'pointer', font: 'inherit', padding: '0' }}>Cookie Preferences</button> control.</p>

            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'var(--text-sm)', marginBottom: 'var(--space-3)' }}>
                <thead>
                  <tr style={{ background: 'var(--color-bg-surface)', textAlign: 'left' }}>
                    <th style={{ padding: '10px', border: '1px solid var(--color-border)' }}>Name / Key</th>
                    <th style={{ padding: '10px', border: '1px solid var(--color-border)' }}>Category</th>
                    <th style={{ padding: '10px', border: '1px solid var(--color-border)' }}>Purpose</th>
                    <th style={{ padding: '10px', border: '1px solid var(--color-border)' }}>Duration</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ padding: '10px', border: '1px solid var(--color-border)' }}><code>ne_consent_v1</code> (localStorage)</td>
                    <td style={{ padding: '10px', border: '1px solid var(--color-border)' }}>Essential</td>
                    <td style={{ padding: '10px', border: '1px solid var(--color-border)' }}>Stores your cookie consent choices (essential, analytics, functional).</td>
                    <td style={{ padding: '10px', border: '1px solid var(--color-border)' }}>Persistent until cleared</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '10px', border: '1px solid var(--color-border)' }}>Google Maps embed (<code>NID</code>, <code>CONSENT</code>)</td>
                    <td style={{ padding: '10px', border: '1px solid var(--color-border)' }}>Functional</td>
                    <td style={{ padding: '10px', border: '1px solid var(--color-border)' }}>Loaded only when you consent to functional embeds or click to load the map.</td>
                    <td style={{ padding: '10px', border: '1px solid var(--color-border)' }}>Set by Google</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '10px', border: '1px solid var(--color-border)' }}>Google Analytics (<code>_ga</code>, <code>_ga_*</code>)</td>
                    <td style={{ padding: '10px', border: '1px solid var(--color-border)' }}>Analytics</td>
                    <td style={{ padding: '10px', border: '1px solid var(--color-border)' }}>Optional traffic measurement; only activated if you opt in to Analytics cookies (Google Consent Mode v2).</td>
                    <td style={{ padding: '10px', border: '1px solid var(--color-border)' }}>Up to 2 years (if enabled)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h3 style={{ fontSize: 'var(--text-xl)', marginBottom: 'var(--space-2)', color: 'var(--color-text-primary)' }}>5. Data Sharing, Retention &amp; Security</h3>
            <p style={{ marginBottom: 'var(--space-3)', lineHeight: '1.8' }}>We do <strong>not</strong> sell or rent your personal data. Enquiry submissions are stored using Google Forms / Google Workspace and hosting infrastructure provided by Vercel. We retain enquiry records only for as long as needed to fulfil your service request, maintain warranty/AMC records, or meet statutory requirements.</p>
          </div>

          <div>
            <h3 style={{ fontSize: 'var(--text-xl)', marginBottom: 'var(--space-2)', color: 'var(--color-text-primary)' }}>6. Your Rights Under the DPDP Act, 2023</h3>
            <p style={{ marginBottom: 'var(--space-2)', lineHeight: '1.8' }}>As a Data Principal in India, you have the right to:</p>
            <ul style={{ listStyleType: 'disc', paddingLeft: 'var(--space-5)', display: 'flex', flexDirection: 'column', gap: 'var(--space-1)', lineHeight: '1.7' }}>
              <li>Obtain a summary of personal data we process about you.</li>
              <li>Request correction, completion, updating, or erasure of your personal data.</li>
              <li>Withdraw consent at any time (without affecting prior lawful processing).</li>
              <li>Nominate another individual to exercise your rights in the event of death or incapacity.</li>
              <li>Lodge a grievance with our contact below (and escalate to the Data Protection Board of India if unresolved).</li>
            </ul>
          </div>

          <div style={{ backgroundColor: 'var(--color-bg-surface)', padding: 'var(--space-5)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)' }}>
            <h3 style={{ fontSize: 'var(--text-xl)', marginBottom: 'var(--space-2)', color: 'var(--color-text-primary)' }}>7. Grievance &amp; Contact Details</h3>
            <p style={{ marginBottom: 'var(--space-3)', lineHeight: '1.8' }}>To exercise your data rights or raise a privacy grievance, contact:</p>
            <p style={{ marginBottom: 'var(--space-1)', lineHeight: '1.6' }}><strong>Nilakshith Enterprise</strong></p>
            <p style={{ marginBottom: 'var(--space-1)', lineHeight: '1.6' }}>Kathal Road, Near Maharishi Vidyamandir, Rangirkhari, Silchar, Assam 788005</p>
            <p style={{ marginBottom: 'var(--space-1)', lineHeight: '1.6' }}>Email: <a href="mailto:info@nilakshithenterprise.com">info@nilakshithenterprise.com</a></p>
            <p style={{ marginBottom: '0', lineHeight: '1.6' }}>Phone / WhatsApp: <a href="tel:+919706817032">+91 97068 17032</a></p>
          </div>

        </div>
      </div>
    </section>
    </main>
  );
}
