import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Page Not Found (404) — Nilakshith Enterprise',
  description:
    'The page you are looking for could not be found. Explore Network Infrastructure, CCTV, Website Design, IT Support, and Solar Energy services.',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main id="main-content" className="ds-surface-paper">
      <section className="ds-section" style={{ textAlign: 'center' }}>
        <div className="ds-container" style={{ maxWidth: '640px' }}>
          <svg
            viewBox="0 0 360 36"
            width="280"
            height="28"
            aria-hidden="true"
            style={{ margin: '0 auto 18px', display: 'block' }}
          >
            <line x1="8" y1="18" x2="148" y2="18" stroke="var(--navy-950)" strokeWidth="2.5" />
            <line
              x1="158"
              y1="18"
              x2="202"
              y2="18"
              stroke="var(--dusty-400)"
              strokeWidth="2.5"
              strokeDasharray="6 6"
            />
            <line x1="212" y1="18" x2="352" y2="18" stroke="var(--steel-600)" strokeWidth="2.5" />
            <circle cx="148" cy="18" r="5" fill="var(--navy-950)" />
            <circle cx="212" cy="18" r="5" fill="var(--steel-600)" />
          </svg>

          <span className="ds-spec-caption">404 · SIGNAL INTERRUPTED</span>
          <h1 className="ds-h1" style={{ marginTop: '8px' }}>
            Page Not Found
          </h1>
          <p className="ds-body" style={{ marginTop: '12px', marginInline: 'auto' }}>
            The link may have moved or been updated. Try searching or visit our service pages
            below.
          </p>

          <form
            action="/search"
            method="get"
            role="search"
            style={{
              display: 'flex',
              gap: '8px',
              justifyContent: 'center',
              flexWrap: 'wrap',
              margin: '24px 0',
            }}
          >
            <label htmlFor="error-search-input" className="sr-only">
              Search site
            </label>
            <input
              id="error-search-input"
              name="q"
              type="search"
              className="ds-input"
              placeholder="Search network, CCTV, website, IT support, solar..."
              style={{ flex: '1 1 240px', maxWidth: '340px' }}
            />
            <button type="submit" className="ds-btn ds-btn--primary">
              Search
            </button>
          </form>

          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/" className="ds-btn ds-btn--secondary">
              Home
            </Link>
            <Link href="/services" className="ds-btn ds-btn--secondary">
              All Services
            </Link>
            <Link href="/cctv-security" className="ds-btn ds-btn--secondary">
              CCTV &amp; Security
            </Link>
            <Link href="/contact" className="ds-btn ds-btn--primary">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
