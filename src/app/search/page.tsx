import type { Metadata } from 'next';
import Link from 'next/link';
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
      <section className="page-hero">
        <div className="container" style={{ maxWidth: '800px' }}>
          <nav aria-label="Breadcrumb" className="breadcrumb">
            <Link href="/">Home</Link> <span aria-hidden="true">/</span>{' '}
            <span aria-current="page">Search</span>
          </nav>
          <span className="eyebrow">Site Search</span>
          <h1>Search Nilakshith Enterprise</h1>
          <p>
            Find Network Infrastructure, CCTV &amp; Security, Website Design, IT Support, Solar
            Energy, or guides.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: '800px' }}>
          <SiteSearch />
        </div>
      </section>
    </main>
  );
}
