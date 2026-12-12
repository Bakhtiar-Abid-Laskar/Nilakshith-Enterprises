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
    'Verified field installations by Nilakshith Enterprise across Silchar & Barak Valley: 42U server racks, Cat6 & wireless cabling, CCTV monitoring & rooftop solar.',
  path: '/projects',
  ogTitle: 'Projects & Field Installations | Nilakshith Enterprise Silchar',
  ogDescription:
    'Verified IT network infrastructure, CCTV surveillance, structured server racks, and solar installations delivered by our Silchar engineering team.',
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
        eyebrow="PORTFOLIO · VERIFIED INSTALLATIONS"
        title="Projects & Installations"
        description="Real client deployments across enterprise structured networking racks, commercial Wi-Fi, CCTV monitoring, and rooftop solar energy."
      />

      <StripeBand variant="hero-base" />

      <section
        className="ds-section ds-surface-white"
        data-strip-accent="2"
        aria-labelledby="projects-gallery-heading"
      >
        <div className="ds-container">
          <h2 id="projects-gallery-heading" className="ds-h2" style={{ marginBottom: '20px' }}>
            Completed Engineering Installations
          </h2>
          <ProjectsShowcase projects={PROJECTS} syncWithUrl />
        </div>
      </section>

      <ConvergingCta
        title="Planning a Similar Installation?"
        subtitle="Talk to our Silchar engineering team for an on-site survey and itemized project estimate."
      />
    </main>
  );
}
