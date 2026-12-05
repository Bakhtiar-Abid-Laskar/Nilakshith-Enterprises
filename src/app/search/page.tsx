import type { Metadata } from 'next';
import Link from 'next/link';
import '@/styles/pages.css';
import { SiteSearch } from '@/components/SiteSearch';

export const metadata: Metadata = {
  title: 'Search — Nilakshith Enterprise',
  description:
    'Search Network Infrastructure, CCTV & Security, Website Design, IT Support, and Solar Energy solutions on Nilakshith Enterprise.',
  robots: { index: false, follow: true },
};

export default function SearchPage() {
  return (
    <main id="main-content">
      <section className="ne-page-hero">
        <div className="ds-container" style={{ maxWidth: '840px' }}>
          <nav aria-label="Breadcrumb" className="ne-breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Search</span>
          </nav>
          <span className="ds-spec-caption">SITE SEARCH</span>
          <h1 className="ds-h1" style={{ marginTop: '8px' }}>
            Search Nilakshith Enterprise
          </h1>
          <p className="ds-body" style={{ marginTop: '10px' }}>
            Find Network Infrastructure, CCTV &amp; Security, Website Design, IT Support, Solar
            Energy, or guides.
          </p>
        </div>
      </section>

      <section className="ds-section ds-surface-white">
        <div className="ds-container" style={{ maxWidth: '840px' }}>
          <SiteSearch />
        </div>
      </section>
    </main>
  );
}
