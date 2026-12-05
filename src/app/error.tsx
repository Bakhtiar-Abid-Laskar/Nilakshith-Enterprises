'use client';

import Link from 'next/link';

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main id="main-content">
      <section className="section" style={{ paddingTop: 'var(--space-10)', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '620px' }}>
          <span className="eyebrow">500 Error</span>
          <h1 style={{ marginBottom: 'var(--space-3)' }}>Something Went Wrong</h1>
          <p style={{ marginBottom: 'var(--space-5)', color: 'var(--color-text-secondary)' }}>
            Please refresh in a moment. If you need urgent network, CCTV, IT support, or solar
            assistance in Silchar, call us directly or message on WhatsApp.
          </p>
          <div style={{ display: 'flex', gap: 'var(--space-3)', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button type="button" onClick={() => reset()} className="btn btn--outline">
              Try Again
            </button>
            <Link href="/" className="btn btn--outline">
              Back to Home
            </Link>
            <a href="tel:+919706817032" className="btn btn--primary">
              Call +91 97068 17032
            </a>
            <a
              href="https://wa.me/919706817032?text=Hi%2C%20I%20need%20support."
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--whatsapp"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
