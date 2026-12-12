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
    'Official partner appointments & training credentials of Nilakshith Enterprise in Silchar: Bharti Airtel Partner, APN Solar, Cisco Networking Academy, TGM.',
  path: '/certifications',
  ogTitle: 'Certifications & Partner Recognition | Nilakshith Enterprise',
  ogDescription:
    'Official manufacturer partnerships and networking/firewall engineering credentials backing our Silchar & Barak Valley installations.',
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
        eyebrow="CREDENTIALS & PARTNERSHIPS"
        title="Certifications & Partner Recognition"
        description="Official brand appointments and technical engineering training credentials held by Nilakshith Enterprise and our team."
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
              eyebrow="VERIFIED CREDENTIALS"
              title="Brand Partnerships & Training"
              subtitle="Company partner appointments and engineering certifications. Click any card to inspect the document."
              align="center"
              id="certs-grid-heading"
            />
          </div>

          <CertificatesShowcase certificates={CERTIFICATES} />
        </div>
      </section>

      <ConvergingCta
        title="Work With a Certified Local Engineering Team"
        subtitle="Reach out to our Silchar office for structured networking, CCTV security, or solar installation quotes."
      />
    </main>
  );
}
