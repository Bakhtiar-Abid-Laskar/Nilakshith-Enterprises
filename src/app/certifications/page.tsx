import type { Metadata } from 'next';
import '@/styles/home.css';
import '@/styles/pages.css';
import { CertificatesShowcase } from '@/components/CertificatesShowcase';
import { ServiceHero } from '@/components/sections/ServiceHero';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { ConvergingCta } from '@/components/ui/ConvergingCta';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { StripeBand } from '@/components/ui/StripeBand';
import { CERTIFICATES } from '@/content/certificates';
import { SITE } from '@/content/site';
import {
  JsonLd,
  buildBreadcrumbNode,
  buildCredentialsNodes,
  buildLocalBusinessNode,
  buildWebsiteNode,
} from '@/lib/jsonld';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Certifications & Engineering Credentials | Nilakshith',
  description:
    'View partner appointments and technical training credentials held by Nilakshith Enterprise and its team.',
  path: '/certifications',
  ogTitle: 'Certifications & Partner Recognition | Nilakshith Enterprise',
  ogDescription:
    'Partner appointments and technical training credentials for the Silchar-based Nilakshith Enterprise team.',
});

export default function CertificationsPage() {
  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      buildLocalBusinessNode(),
      buildWebsiteNode(),
      buildBreadcrumbNode([
        { name: 'Home', url: `${SITE.url}/` },
        { name: 'Certifications', url: `${SITE.url}/certifications` },
      ]),
      {
        '@type': 'CollectionPage',
        '@id': `${SITE.url}/certifications#webpage`,
        url: `${SITE.url}/certifications`,
        name: 'Certifications & Partner Recognition — Nilakshith Enterprise',
        inLanguage: 'en-IN',
        isPartOf: { '@id': `${SITE.url}/#website` },
        about: { '@id': `${SITE.url}/#business` },
        mainEntity: buildCredentialsNodes(),
        associatedMedia: CERTIFICATES.map((cert) => ({
          '@type': 'ImageObject',
          url: `${SITE.url}${cert.src}`,
          contentUrl: `${SITE.url}${cert.src}`,
          name: cert.title,
          caption: cert.caption,
        })),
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
              { label: 'Certifications' },
            ]}
          />
        }
        eyebrow="CREDENTIALS"
        title="Certifications and partner appointments"
        description="Review the partner appointments and technical training credentials held by Nilakshith Enterprise and its team."
      />

      <StripeBand variant="hero-base" />

      <section
        className="ds-section ds-surface-white"
        data-strip-accent="2"
        aria-labelledby="certs-grid-heading"
      >
        <div className="ds-container">
          <div style={{ marginBottom: 'clamp(28px, 4vw, 36px)' }}>
            <SectionHeading
              eyebrow="DOCUMENTS"
              title="Partner appointments and training"
              subtitle="Select a card to view the corresponding credential."
              align="center"
              id="certs-grid-heading"
            />
          </div>

          <CertificatesShowcase certificates={CERTIFICATES} />
        </div>
      </section>

      <ConvergingCta
        title="Discuss a project with our team"
        subtitle="Contact our Silchar office about networking, CCTV, or solar installation."
      />
    </main>
  );
}
