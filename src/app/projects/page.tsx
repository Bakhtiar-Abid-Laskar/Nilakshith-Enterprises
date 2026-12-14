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
import {
  JsonLd,
  buildBreadcrumbNode,
  buildLocalBusinessNode,
  buildProjectImageObjects,
  buildWebsiteNode,
} from '@/lib/jsonld';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'CCTV, Network & Solar Projects in Silchar | Nilakshith',
  description:
    'Project examples from Silchar and Barak Valley, including server racks, structured cabling, CCTV systems, and rooftop solar installations.',
  path: '/projects',
  ogTitle: 'Projects & Field Installations | Nilakshith Enterprise Silchar',
  ogDescription:
    'Examples include network infrastructure, CCTV systems, server rooms, and solar installations delivered by our Silchar team.',
});

export default function ProjectsPage() {
  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      buildLocalBusinessNode(),
      buildWebsiteNode(),
      buildBreadcrumbNode([
        { name: 'Home', url: `${SITE.url}/` },
        { name: 'Projects', url: `${SITE.url}/projects` },
      ]),
      {
        '@type': 'CollectionPage',
        '@id': `${SITE.url}/projects#webpage`,
        url: `${SITE.url}/projects`,
        name: 'Projects & Field Installations — Nilakshith Enterprise',
        inLanguage: 'en-IN',
        isPartOf: { '@id': `${SITE.url}/#website` },
        about: { '@id': `${SITE.url}/#business` },
        mainEntity: {
          '@type': 'ImageGallery',
          name: 'Nilakshith Enterprise Installation Portfolio',
          image: buildProjectImageObjects(),
        },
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
        eyebrow="PROJECTS"
        title="Installation portfolio"
        description="Browse examples of network infrastructure, server racks, CCTV systems, and rooftop solar installations."
      />

      <StripeBand variant="hero-base" />

      <section
        className="ds-section ds-surface-white"
        data-strip-accent="2"
        aria-labelledby="projects-gallery-heading"
      >
        <div className="ds-container">
          <h2 id="projects-gallery-heading" className="ds-h2" style={{ marginBottom: '20px' }}>
            Completed installations
          </h2>
          <ProjectsShowcase projects={PROJECTS} syncWithUrl />
        </div>
      </section>

      <ConvergingCta
        title="Planning a similar project?"
        subtitle="Contact our Silchar team to discuss your requirements and arrange a site assessment."
      />
    </main>
  );
}
