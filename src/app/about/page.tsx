import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import '@/styles/home.css';
import '@/styles/pages.css';
import { ConsentIframe } from '@/components/ConsentIframe';
import { Counter } from '@/components/motion/Counter';
import { HeadingReveal } from '@/components/motion/HeadingReveal';
import { ImageReveal } from '@/components/motion/ImageReveal';
import { Reveal } from '@/components/motion/Reveal';
import { Stagger } from '@/components/motion/Stagger';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { ConvergingCta } from '@/components/ui/ConvergingCta';
import { JsonLd } from '@/lib/jsonld';

export const metadata: Metadata = {
  title: 'About Nilakshith Enterprise — IT, CCTV, Web & Solar Silchar',
  description:
    'Learn about Nilakshith Enterprise in Silchar, Assam — delivering network infrastructure, CCTV surveillance, website design, IT support, and solar energy solutions.',
  alternates: { canonical: 'https://www.nilakshithenterprise.com/about' },
  openGraph: {
    type: 'website',
    title: "About Nilakshith Enterprise — Barak Valley's Tech & Solar Team",
    description:
      'Barak Valley’s trusted IT, CCTV, website design, and solar energy partner. Serving Silchar and Cachar with local engineers.',
    url: 'https://www.nilakshithenterprise.com/about',
    siteName: 'Nilakshith Enterprise',
    locale: 'en_IN',
  },
};

const CAPABILITIES = [
  'Network & Infrastructure (LAN/WAN, Fiber & Wi-Fi)',
  'Security & Surveillance (IP/HD CCTV & Access Control)',
  'Web & Mobile App Engineering',
  'IT Support & Annual Maintenance Contracts (AMC)',
  'On-Grid, Off-Grid & Hybrid Solar Energy',
] as const;

const WHY_ITEMS = [
  {
    title: 'Founded 2022 · 10+ Years Experience',
    desc: 'Founded in 2022, backed by 10+ years of field engineering experience across homes, schools, clinics, and commercial offices.',
  },
  {
    title: 'Same-Day Local Response',
    desc: 'Direct engineer dispatch from Rangirkhari, Silchar during business hours (Mon–Sat, 9 AM – 7 PM IST).',
  },
  {
    title: 'Certified & Clean Execution',
    desc: 'Warranty-backed hardware and documented cabling installed to specification.',
  },
  {
    title: '500+ Customers',
    desc: 'Accountable post-installation support relied upon across Silchar and Barak Valley.',
  },
] as const;

export default function AboutPage() {
  return (
    <main id="main-content">
      <JsonLd
        key="ld-0"
        data={{
          '@context': 'https://schema.org',
          '@type': 'LocalBusiness',
          name: 'Nilakshith Enterprise',
          foundingDate: '2022',
          description:
            'Founded in 2022, backed by 10+ years of field engineering experience. Network infrastructure, CCTV & security surveillance, website design & development, IT support, and solar energy solutions in Silchar and Barak Valley.',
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
            <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'About Us' }]} />
            <Reveal variant="up" immediate delay={0}>
              <span className="ds-spec-caption">ABOUT US · EST. 2022</span>
            </Reveal>
            <Reveal variant="mask" immediate delay={0}>
              <h1 className="ds-h1" style={{ marginTop: '8px' }}>
                IT, Security, Web &amp; Solar Solutions for Silchar
              </h1>
            </Reveal>
            <Reveal variant="up" immediate delay={0.06}>
              <p className="ds-body" style={{ marginTop: '10px' }}>
                Founded in 2022, backed by 10+ years of field engineering experience. Your local
                Silchar engineering partner for networking, CCTV, websites, IT support, and solar
                energy.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section
        className="ds-surface-ink"
        data-strip-accent="4"
        style={{ padding: '36px 0' }}
        aria-label="Company statistics"
      >
        <div className="ds-container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
              gap: '24px',
            }}
          >
            <div style={{ borderLeft: '2px solid var(--blue-600)', paddingLeft: '16px' }}>
              <div className="ds-h2" style={{ color: 'var(--white)' }}>
                <Counter target={500} suffix="+" />
              </div>
              <div className="ds-spec-caption">Customers</div>
            </div>
            <div style={{ borderLeft: '2px solid var(--blue-600)', paddingLeft: '16px' }}>
              <div className="ds-h2" style={{ color: 'var(--white)' }}>
                <Counter target={10} suffix="+" />
              </div>
              <div className="ds-spec-caption">Years Field Experience</div>
            </div>
            <div style={{ borderLeft: '2px solid var(--blue-600)', paddingLeft: '16px' }}>
              <div className="ds-h2" style={{ color: 'var(--white)' }}>
                <Counter target={6} />
              </div>
              <div className="ds-spec-caption">Core Services</div>
            </div>
            <div style={{ borderLeft: '2px solid var(--blue-600)', paddingLeft: '16px' }}>
              <div className="ds-h2" style={{ color: 'var(--white)' }}>
                Same-Day
              </div>
              <div className="ds-spec-caption">Local Response</div>
            </div>
          </div>
        </div>
      </section>

      <section className="ds-section ds-surface-white" data-strip-accent="2" aria-labelledby="story-heading">
        <div className="ds-container">
          <div className="ne-about-split">
            <div className="ds-card-spec spec-frame">
              <ImageReveal>
                <div
                  style={{
                    background: 'var(--surface-white)',
                    padding: '16px',
                    borderRadius: 'var(--r-sm)',
                    border: '1px solid var(--hairline)',
                    textAlign: 'center',
                  }}
                >
                  <Image
                    src="/assets/img/LOGO.webp"
                    width={600}
                    height={400}
                    alt="Nilakshith Enterprise - IT, CCTV, Website Design, and Solar Energy Solutions in Silchar, Assam"
                    style={{ maxWidth: '100%', height: 'auto', borderRadius: 'var(--r-xs)' }}
                  />
                </div>
              </ImageReveal>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingTop: '12px',
                  borderTop: '1px solid var(--hairline)',
                }}
              >
                <div>
                  <div style={{ fontWeight: 700, color: 'var(--ink-950)' }}>Est. 2022</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--ink-700)' }}>Silchar, Assam</div>
                </div>
                <span className="ds-spec-caption">GSTIN: 18AMXPD3978P1ZV</span>
              </div>
            </div>

            <div>
              <span className="ds-spec-caption">OUR STORY &amp; CAPABILITY INDEX</span>
              <h2 id="story-heading" className="ds-h2" style={{ marginTop: '8px' }}>
                About Nilakshith Enterprise
              </h2>
              <p className="ds-body" style={{ marginTop: '12px' }}>
                Founded in 2022, backed by 10+ years of field engineering experience. Based in
                Silchar and expanding across Barak Valley, Nilakshith Enterprise builds and
                maintains reliable technical systems with direct local AMC accountability.
              </p>

              <ul
                style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: '18px 0',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                }}
              >
                {CAPABILITIES.map((cap, idx) => (
                  <li
                    key={cap}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      fontSize: '0.9375rem',
                      color: 'var(--ink-900)',
                    }}
                  >
                    <span className="ds-mono" style={{ fontSize: '0.75rem', color: 'var(--blue-600)' }}>
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>

              <p className="ds-body" style={{ marginTop: '8px', fontWeight: 700, color: 'var(--ink-950)' }}>
                Strong Network. Strong Support. Strong Relationships.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="ds-section ds-surface-paper" aria-labelledby="why-about-heading">
        <div className="ds-container">
          <span className="ds-spec-caption">WHY CHOOSE US</span>
          <HeadingReveal align="left">
            <h2 id="why-about-heading" className="ds-h2" style={{ marginTop: '8px' }}>
              Why Nilakshith Enterprise?
            </h2>
          </HeadingReveal>
          <p className="ds-body" style={{ marginTop: '8px', marginBottom: '22px' }}>
            Local accountability, rapid response, and proven field reliability.
          </p>

          <Stagger alternating className="ne-grid-2">
            {WHY_ITEMS.map((item, idx) => (
              <div key={item.title} data-stagger-item="">
                <article className="ds-card-spec spec-frame" style={{ height: '100%' }}>
                  <span className="ds-spec-caption">0{idx + 1} / 04</span>
                  <h3 className="ds-h3" style={{ marginTop: '6px' }}>
                    {item.title}
                  </h3>
                  <p className="ds-body" style={{ fontSize: '0.9375rem', marginTop: '4px' }}>
                    {item.desc}
                  </p>
                </article>
              </div>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="ds-section ds-surface-white" aria-labelledby="mission-heading">
        <div className="ds-container" style={{ maxWidth: '800px' }}>
          <span className="ds-spec-caption">OUR MISSION</span>
          <h2 id="mission-heading" className="ds-h2" style={{ marginTop: '8px' }}>
            Securing &amp; Connecting Your World
          </h2>
          <p className="ds-body" style={{ marginTop: '14px' }}>
            Our mission is to bring dependable network infrastructure, security surveillance, web
            solutions, IT support, and solar energy within reach of every home and business in
            Barak Valley — delivered with the reliability, speed, and personal care that only a
            truly local team can provide.
          </p>
          <blockquote
            style={{
              margin: '24px 0 0',
              border: '1px solid var(--hairline-strong)',
              background: 'var(--paper)',
              padding: '20px 24px',
              borderRadius: 'var(--r-md)',
            }}
          >
            <p className="ds-h3" style={{ fontStyle: 'italic', margin: 0 }}>
              &quot;We exist to make enterprise-grade technology accessible, affordable, and
              dependable — for everyone in Assam.&quot;
            </p>
            <cite
              style={{
                display: 'block',
                marginTop: '10px',
                fontFamily: 'var(--font-body)',
                fontWeight: 600,
                letterSpacing: '0.08em',
                fontSize: '0.75rem',
                color: 'var(--blue-600)',
                fontStyle: 'normal',
              }}
            >
              — NILAKSHITH ENTERPRISE TEAM
            </cite>
          </blockquote>
        </div>
      </section>

      <section className="ds-section ds-surface-paper" aria-labelledby="about-coverage-heading">
        <div className="ds-container">
          <div className="ne-about-split">
            <div>
              <span className="ds-spec-caption">WHERE WE WORK</span>
              <h2 id="about-coverage-heading" className="ds-h2" style={{ marginTop: '8px' }}>
                Service Area
              </h2>
              <p className="ds-body" style={{ marginTop: '10px', marginBottom: '20px' }}>
                We serve Silchar and all districts of Barak Valley, with on-site visits and fast
                response times.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '22px' }}>
                <span className="ds-card-spec" style={{ padding: '8px 14px', fontSize: '0.875rem' }}>
                  Silchar (headquarters)
                </span>
                <span className="ds-card-spec" style={{ padding: '8px 14px', fontSize: '0.875rem' }}>
                  Rangirkhari &amp; surrounding areas
                </span>
                <span className="ds-card-spec" style={{ padding: '8px 14px', fontSize: '0.875rem' }}>
                  Cachar district
                </span>
                <span className="ds-card-spec" style={{ padding: '8px 14px', fontSize: '0.875rem' }}>
                  Expanding — enquire for your area
                </span>
              </div>
              <Link href="/contact" className="ds-btn ds-btn--primary">
                Get in Touch
              </Link>
            </div>

            <div>
              <ConsentIframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d350000!2d92.54!3d24.80!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x374e4bf68d1d8b05%3A0xfc15cedc07960658!2sNILAKSHITH%20ENTERPRISE!5e0!3m2!1sen!2sin!4v1718500000000"
                title="Nilakshith Enterprise Service Area Map"
                facadeImage="/assets/img/map_placeholder.webp"
                facadeAlt="Nilakshith Enterprise service area map"
                height="280px"
              />
            </div>
          </div>
        </div>
      </section>

      <ConvergingCta
        title="Ready to Get Started?"
        subtitle="Contact us today to discuss your network infrastructure, CCTV, website, IT support, or solar needs. We'll get back to you the same day."
      />
    </main>
  );
}
