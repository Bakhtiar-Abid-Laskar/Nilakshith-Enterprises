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
    <main id="main-content">
      <section className="section" style={{ paddingTop: 'var(--space-10)', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '640px' }}>
          <span className="eyebrow">404 Error</span>
          <h1 style={{ marginBottom: 'var(--space-3)' }}>Page Not Found</h1>
          <p style={{ marginBottom: 'var(--space-5)', color: 'var(--color-text-secondary)' }}>
            The link may have moved or been updated. Try searching or visit our service pages below.
          </p>
          <form
            action="/search"
            method="get"
            role="search"
            style={{
              display: 'flex',
              gap: 'var(--space-2)',
              justifyContent: 'center',
              flexWrap: 'wrap',
              marginBottom: 'var(--space-5)',
            }}
          >
            <label htmlFor="error-search-input" className="sr-only">
              Search site
            </label>
            <input
              id="error-search-input"
              name="q"
              type="search"
              className="form-input"
              placeholder="Search network, CCTV, website, IT support, solar..."
              style={{ flex: '1 1 240px', maxWidth: '340px' }}
            />
            <button type="submit" className="btn btn--primary">
              Search
            </button>
          </form>
          <div style={{ display: 'flex', gap: 'var(--space-3)', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/" className="btn btn--outline">
              Home
            </Link>
            <Link href="/services" className="btn btn--outline">
              All Services
            </Link>
            <Link href="/cctv-security" className="btn btn--outline">
              CCTV &amp; Security
            </Link>
            <Link href="/contact" className="btn btn--primary">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
