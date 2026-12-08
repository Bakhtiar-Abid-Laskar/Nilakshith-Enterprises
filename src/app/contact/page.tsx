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
import { JsonLd } from '@/lib/jsonld';

export const metadata: Metadata = {
  title: 'Contact Nilakshith Enterprise — IT, CCTV, Web & Solar Silchar',
  description:
    'Contact Nilakshith Enterprise in Rangirkhari, Silchar for network infrastructure, CCTV, website design, IT support, or solar energy. Call +91 97068 17032.',
  alternates: { canonical: 'https://www.nilakshithenterprise.com/contact' },
  openGraph: {
    type: 'website',
    title: 'Contact Nilakshith Enterprise — Silchar, Assam',
    description:
      'Contact Nilakshith Enterprise for Network Infrastructure, CCTV & Security, Website Design, IT Support & Solar Energy in Barak Valley.',
    url: 'https://www.nilakshithenterprise.com/contact',
    siteName: 'Nilakshith Enterprise',
    locale: 'en_IN',
  },
};

export default function ContactPage() {
  return (
    <main id="main-content">
      <JsonLd
        key="ld-0"
        data={{
          '@context': 'https://schema.org',
          '@type': 'LocalBusiness',
          name: 'Nilakshith Enterprise',
          description:
            'Network infrastructure, CCTV & security surveillance, website design & development, IT support, and solar energy solutions in Barak Valley and Assam.',
          url: 'https://www.nilakshithenterprise.com',
          telephone: '+919706817032',
          email: 'info@nilakshithenterprise.com',
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Kathal Road, Near Maharishi Vidyamandir, Rangirkhari',
            addressLocality: 'Silchar',
            addressRegion: 'Assam',
            postalCode: '788005',
            addressCountry: 'IN',
          },
          geo: { '@type': 'GeoCoordinates', latitude: 24.8025006, longitude: 92.7847028 },
          areaServed: [
            { '@type': 'AdministrativeArea', name: 'Silchar' },
            { '@type': 'AdministrativeArea', name: 'Barak Valley' },
            { '@type': 'AdministrativeArea', name: 'Assam' },
          ],
          serviceType: [
            'Network Infrastructure & IT Solutions',
            'CCTV & Security Surveillance Solutions',
            'Website Design & Development',
            'Mobile App Development',
            'IT Support & Technical Services',
            'Solar Energy Solutions',
          ],
          openingHoursSpecification: [
            {
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
              opens: '09:00',
              closes: '19:00',
            },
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
                Get IT, Security, Web &amp; Solar Support in Barak Valley
              </h1>
            </Reveal>
            <Reveal variant="up" immediate delay={0.06}>
              <p className="ds-body" style={{ marginTop: '10px' }}>
                Request a site survey or free quote in Silchar and Barak Valley.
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
              <h3 className="ds-h3" style={{ marginTop: '4px' }}>
                Contact Information
              </h3>
              <p className="ds-body" style={{ fontSize: '0.9375rem', marginTop: '6px' }}>
                Same-day local response during office hours.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '18px' }}>
                <div>
                  <span className="ds-spec-caption">PHONE</span>
                  <div>
                    <a href="tel:+919706817032" style={{ fontWeight: 700, color: 'var(--ink-950)' }}>
                      +91 97068 17032
                    </a>
                  </div>
                </div>

                <div>
                  <span className="ds-spec-caption">WHATSAPP (FASTEST RESPONSE)</span>
                  <div>
                    <a
                      href="https://wa.me/919706817032?text=Hi%2C%20I%20would%20like%20to%20enquire%20about%20your%20services."
                      target="_blank"
                      rel="noopener noreferrer"
                      data-wa-cta="contact-page-sidebar"
                      style={{ fontWeight: 600, color: 'var(--blue-600)' }}
                    >
                      +91 97068 17032
                    </a>
                  </div>
                </div>

                <div>
                  <span className="ds-spec-caption">EMAIL</span>
                  <div>
                    <a href="mailto:info@nilakshithenterprise.com" style={{ color: 'var(--ink-950)' }}>
                      info@nilakshithenterprise.com
                    </a>
                  </div>
                </div>

                <div>
                  <span className="ds-spec-caption">OFFICE ADDRESS</span>
                  <div style={{ fontSize: '0.9rem', color: 'var(--ink-700)', lineHeight: 1.5 }}>
                    <a
                      href="https://www.google.com/maps/place/NILAKSHITH+ENTERPRISE/@24.8025006,92.7847028,17z"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: 'var(--ink-950)' }}
                    >
                      {SITE.address.street}, {SITE.address.locality}, {SITE.address.region}{' '}
                      {SITE.address.postalCode}
                    </a>
                  </div>
                  <CopyAddressButton text="Kathal Road, Near Maharishi Vidyamandir, Rangirkhari, Silchar, Assam 788005" />
                </div>

                <div>
                  <span className="ds-spec-caption">OFFICE &amp; EMERGENCY HOURS (IST)</span>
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
                  href="https://wa.me/919706817032?text=Hi%2C%20I%20would%20like%20to%20enquire%20about%20your%20services."
                  className="ds-btn ds-btn--whatsapp"
                  style={{ width: '100%' }}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-wa-cta="contact-page-main"
                >
                  <WhatsAppIcon size={16} />
                  <span>Chat Instantly on WhatsApp</span>
                </a>
                <a
                  href="https://www.google.com/maps/place/NILAKSHITH+ENTERPRISE/@24.8025006,92.7847028,17z"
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
              What Can We Help You With?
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
                    Learn More →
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
