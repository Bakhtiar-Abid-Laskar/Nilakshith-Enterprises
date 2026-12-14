import type { Metadata } from 'next';
import Link from 'next/link';
import '@/styles/home.css';
import '@/styles/pages.css';
import { BusinessHoursBadge } from '@/components/BusinessHoursBadge';
import { ConsentIframe } from '@/components/ConsentIframe';
import { CopyAddressButton } from '@/components/CopyAddressButton';
import { EnquiryForm } from '@/components/EnquiryForm';
import { HeadingReveal } from '@/components/motion/HeadingReveal';
import { ImageReveal } from '@/components/motion/ImageReveal';
import { Reveal } from '@/components/motion/Reveal';
import { Stagger } from '@/components/motion/Stagger';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { DashedFrame } from '@/components/ui/DashedFrame';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';
import { SERVICES_LIST } from '@/content/services';
import { SITE } from '@/content/site';
import {
  JsonLd,
  buildBreadcrumbNode,
  buildLocalBusinessNode,
  buildWebPageNode,
  buildWebsiteNode,
} from '@/lib/jsonld';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Contact Nilakshith Enterprise in Silchar',
  description:
    'Contact our Silchar team about CCTV, network infrastructure, IT support, web development, or solar services.',
  path: '/contact',
  ogTitle: 'Contact Nilakshith Enterprise in Silchar',
  ogDescription:
    'Speak with our Silchar team about CCTV, networking, website and app development, IT support, or solar services.',
});

export default function ContactPage() {
  return (
    <main id="main-content">
      <JsonLd
        key="ld-0"
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            buildLocalBusinessNode(),
            buildWebsiteNode(),
            buildWebPageNode({
              url: `${SITE.url}/contact`,
              name: 'Contact Nilakshith Enterprise in Silchar',
              description:
                'Contact our Silchar team about CCTV, network infrastructure, IT support, web development, or solar services.',
              type: 'ContactPage',
            }),
            buildBreadcrumbNode([
              { name: 'Home', url: `${SITE.url}/` },
              { name: 'Contact', url: `${SITE.url}/contact` },
            ]),
          ],
        }}
      />

      <section className="ne-page-hero" data-strip-accent="1">
        <div className="ds-container">
          <div className="ne-page-hero__inner">
            <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Contact' }]} />
            <Reveal variant="up" immediate delay={0}>
              <span className="ds-spec-caption">CONTACT US · SILCHAR &amp; BARAK VALLEY</span>
            </Reveal>
            <Reveal variant="mask" immediate delay={0}>
              <h1 className="ds-h1" style={{ marginTop: '8px' }}>
                Contact our Silchar team
              </h1>
            </Reveal>
            <Reveal variant="up" immediate delay={0.06}>
              <p className="ds-body" style={{ marginTop: '10px' }}>
                Tell us about your project or call us directly. We’ll help you plan the next step.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="ds-section ds-surface-white" data-strip-accent="2" aria-labelledby="contact-main-heading">
        <div className="ds-container">
          <div className="ne-contact-layout">
            <div>
              <span className="ds-spec-caption">DIRECT ENQUIRY</span>
              <HeadingReveal align="left">
                <h2 id="contact-main-heading" className="ds-h2" style={{ marginTop: '6px', marginBottom: '20px' }}>
                  Send an Enquiry
                </h2>
              </HeadingReveal>
              <Reveal variant="up" delay={0.08}>
                <DashedFrame className="ne-form-frame" style={{ padding: 'clamp(16px, 3vw, 28px)' }}>
                  <EnquiryForm />
                </DashedFrame>
              </Reveal>
            </div>

            <aside className="ne-contact-sidebar ds-card-spec spec-frame">
              <span className="ds-spec-caption">RANGIRKHARI OFFICE</span>
              <h2 className="ds-h3" style={{ marginTop: '4px' }}>
                Contact Information
              </h2>
              <p className="ds-body" style={{ fontSize: '0.9375rem', marginTop: '6px' }}>
                Our team is based in Rangirkhari, Silchar.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '18px' }}>
                <div>
                  <span className="ds-spec-caption">PHONE</span>
                  <div>
                    <a href={`tel:${SITE.phone}`} style={{ fontWeight: 700, color: 'var(--ink-950)' }}>
                      {SITE.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div>
                  <span className="ds-spec-caption">WHATSAPP</span>
                  <div>
                    <a
                      href={SITE.whatsappDefaultUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-wa-cta="contact-page-sidebar"
                      style={{ fontWeight: 600, color: 'var(--blue-600)' }}
                    >
                      Message us
                    </a>
                  </div>
                </div>

                <div>
                  <span className="ds-spec-caption">EMAIL</span>
                  <div>
                    <a href={`mailto:${SITE.email}`} style={{ color: 'var(--ink-950)' }}>
                      {SITE.email}
                    </a>
                  </div>
                </div>

                <div>
                  <span className="ds-spec-caption">OFFICE ADDRESS</span>
                  <div style={{ fontSize: '0.9rem', color: 'var(--ink-700)', lineHeight: 1.5 }}>
                    <a
                      href={SITE.address.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: 'var(--ink-950)' }}
                    >
                      {SITE.address.fullAddress}
                    </a>
                  </div>
                  <CopyAddressButton text={SITE.address.fullAddress} />
                </div>

                <div>
                  <span className="ds-spec-caption">OFFICE HOURS &amp; URGENT SUPPORT (IST)</span>
                  <div style={{ fontSize: '0.9rem', color: 'var(--ink-700)' }}>
                    {SITE.hours.display}
                  </div>
                  <div style={{ fontSize: '0.9rem', color: 'var(--ink-950)', fontWeight: 600, marginTop: '4px' }}>
                    {SITE.hours.emergencyDisplay}{' '}
                    <a href={`tel:${SITE.phone}`} style={{ color: 'var(--blue-600)' }}>
                      ({SITE.phoneDisplay})
                    </a>
                  </div>
                  <BusinessHoursBadge />
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '20px' }}>
                <a
                  href={SITE.whatsappDefaultUrl}
                  className="ds-btn ds-btn--whatsapp"
                  style={{ width: '100%' }}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-wa-cta="contact-page-main"
                >
                  <WhatsAppIcon size={16} />
                  <span>Message us on WhatsApp</span>
                </a>
                <a
                  href={SITE.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ds-btn ds-btn--secondary"
                  style={{ width: '100%' }}
                >
                  View on Google Maps
                </a>
              </div>

              <div
                style={{
                  marginTop: '16px',
                  padding: '12px',
                  background: 'var(--paper)',
                  borderRadius: 'var(--r-sm)',
                  border: '1px solid var(--hairline)',
                }}
              >
                <span className="ds-spec-caption">SERVICE AREAS</span>
                <p style={{ margin: '4px 0 0', fontSize: '0.875rem', color: 'var(--ink-700)' }}>
                  {SITE.serviceArea}
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="ds-section ds-surface-paper" data-strip-accent="3" aria-label="Map location">
        <div className="ds-container">
          <ImageReveal curtain={false} zoomSettle={false} parallaxDistance={10}>
            <ConsentIframe
              src={SITE.address.mapsEmbedUrl}
              title="Nilakshith Enterprise Office Location Map"
              facadeImage="/assets/img/map_placeholder.webp"
              facadeAlt="Nilakshith Enterprise location map"
              height="360px"
            />
          </ImageReveal>
        </div>
      </section>

      <section className="ds-section ds-surface-white" data-strip-accent="1" aria-labelledby="quick-links-heading">
        <div className="ds-container">
          <span className="ds-spec-caption">EXPLORE OUR SERVICES</span>
          <HeadingReveal align="left">
            <h2 id="quick-links-heading" className="ds-h2" style={{ marginTop: '6px', marginBottom: '24px' }}>
              Choose a service
            </h2>
          </HeadingReveal>
          <Stagger alternating className="ne-grid-3">
            {SERVICES_LIST.map((svc, idx) => (
              <div key={svc.slug} data-stagger-item="">
                <article className="ds-card-spec" style={{ height: '100%' }}>
                  <span className="ds-spec-caption">0{idx + 1} / 06</span>
                  <h3 className="ds-h3" style={{ marginTop: '6px' }}>
                    {svc.name}
                  </h3>
                  <p className="ds-body" style={{ fontSize: '0.9rem', marginTop: '6px' }}>
                    {svc.metaDescription}
                  </p>
                  <Link href={`/${svc.slug}`} className="ds-link-arrow" style={{ marginTop: 'auto' }}>
                    Explore service →
                  </Link>
                </article>
              </div>
            ))}
          </Stagger>
        </div>
      </section>
    </main>
  );
}
