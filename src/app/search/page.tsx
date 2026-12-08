import type { Metadata } from 'next';
import '@/styles/pages.css';
import { SiteSearch } from '@/components/SiteSearch';
import { Reveal } from '@/components/motion/Reveal';
import { Breadcrumb } from '@/components/ui/Breadcrumb';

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
          <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Search' }]} />
          <Reveal variant="up" immediate delay={0}>
            <span className="ds-spec-caption">SITE SEARCH</span>
          </Reveal>
          <Reveal variant="mask" immediate delay={0}>
            <h1 className="ds-h1" style={{ marginTop: '8px' }}>
              Search Nilakshith Enterprise
            </h1>
          </Reveal>
          <Reveal variant="up" immediate delay={0.06}>
            <p className="ds-body" style={{ marginTop: '10px' }}>
              Find Network Infrastructure, CCTV &amp; Security, Website Design, IT Support, Solar
              Energy, or guides.
            </p>
          </Reveal>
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
