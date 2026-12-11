'use client';

import Link from 'next/link';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';
import { SITE } from '@/content/site';

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main id="main-content" className="ds-surface-paper">
      <section className="ds-section" style={{ textAlign: 'center' }}>
        <div className="ds-container" style={{ maxWidth: '620px' }}>
          <span className="ds-spec-caption">500 · TEMPORARY FAULT</span>
          <h1 className="ds-h1" style={{ marginTop: '8px' }}>
            Something Went Wrong
          </h1>
          <p className="ds-body" style={{ marginTop: '12px', marginInline: 'auto' }}>
            Please refresh in a moment. If you need urgent network, CCTV, IT support, or solar
            assistance in Silchar, call us directly or message on WhatsApp.
          </p>
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap', marginTop: '24px' }}>
            <button type="button" onClick={() => reset()} className="ds-btn ds-btn--secondary">
              Try Again
            </button>
            <Link href="/" className="ds-btn ds-btn--secondary">
              Back to Home
            </Link>
            <a href={`tel:${SITE.phone}`} className="ds-btn ds-btn--primary">
              Call {SITE.phoneDisplay}
            </a>
            <a
              href={`${SITE.whatsappBaseUrl}?text=Hi%2C%20I%20need%20support.`}
              target="_blank"
              rel="noopener noreferrer"
              className="ds-btn ds-btn--whatsapp"
            >
              <WhatsAppIcon size={16} />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
