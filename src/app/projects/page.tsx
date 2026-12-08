import type { Metadata } from 'next';
import '@/styles/home.css';
import '@/styles/pages.css';
import { ProjectsShowcase } from '@/components/ProjectsShowcase';
import { ServiceHero } from '@/components/sections/ServiceHero';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { ConvergingCta } from '@/components/ui/ConvergingCta';
import { StripeBand } from '@/components/ui/StripeBand';
import { PROJECTS } from '@/content/projects';
import { SITE } from '@/content/site';
import { JsonLd, buildBreadcrumbNode, buildLocalBusinessNode } from '@/lib/jsonld';

export const metadata: Metadata = {
  title: 'Projects & Installations in Silchar | Nilakshith Enterprise',
  description:
    'Selected IT network, CCTV surveillance, web development, mobile app, IT support, and solar installations across Silchar and Barak Valley.',
  alternates: { canonical: `${SITE.url}/projects` },
  openGraph: {
    type: 'website',
    title: 'Projects & Installations | Nilakshith Enterprise Silchar',
    description:
      'Verified IT infrastructure, CCTV security, digital development, and solar installations delivered across Silchar and Barak Valley.',
    url: `${SITE.url}/projects`,
    siteName: SITE.name,
    locale: 'en_IN',
  },
};

export default function ProjectsPage() {
  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      buildLocalBusinessNode(),
      buildBreadcrumbNode([
        { name: 'Home', url: SITE.url },
        { name: 'Projects', url: `${SITE.url}/projects` },
      ]),
      {
        '@type': 'CollectionPage',
        '@id': `${SITE.url}/projects#webpage`,
        url: `${SITE.url}/projects`,
        name: 'Projects & Installations in Silchar — Nilakshith Enterprise',
        isPartOf: { '@id': `${SITE.url}/#website` },
        about: { '@id': `${SITE.url}/#business` },
      },
    ],
  };

  return (
    <main id="main-content" className="ds-stripe-notches">
      <JsonLd data={schemaGraph} />

      <ServiceHero
        breadcrumb={
          <Breadcrumb
            items={[
              { label: 'Home', href: '/' },
              { label: 'Projects' },
            ]}
          />
        }
        eyebrow="PORTFOLIO · SILCHAR & BARAK VALLEY"
        title="Projects & Installations"
        description="Real client deployments across structured networking, CCTV security, web systems, and solar power."
      />

      <StripeBand variant="hero-base" />

      <section
        className="ds-section ds-surface-white"
        data-strip-accent="2"
        aria-label="Project showcase"
      >
        <div className="ds-container">
          <ProjectsShowcase projects={PROJECTS} />
        </div>
      </section>

      <ConvergingCta
        title="Planning a Similar Installation?"
        subtitle="Talk to our Silchar engineering team for an on-site survey and itemized project estimate."
      />
    </main>
  );
}
