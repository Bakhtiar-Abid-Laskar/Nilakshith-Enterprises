import type { Metadata } from 'next';
import Link from 'next/link';
import '@/styles/pages.css';
import { ConsentIframe } from '@/components/ConsentIframe';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';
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
  'LAN/WAN & Enterprise Network Setup',
  'Enterprise Network Solutions',
  'L2 & L3 Network Support',
  'Router & Switch Configuration',
  'VLAN, Routing & Network Optimization',
  'CCTV Network Integration',
  'Wireless Network Deployment',
  'Fiber Optic Installation & Splicing',
  'Network Monitoring & Maintenance',
  'AMC & Technical Support Services',
] as const;

const WHY_ITEMS = [
  {
    title: '10+ Years in Assam',
    desc: 'Over a decade of hands-on experience installing and maintaining network, security, and technical infrastructure across Barak Valley and nearby districts.',
  },
  {
    title: 'Same-Day Support Response',
    desc: 'When your network is down, every hour counts. We respond to support calls the same day — no waiting until the next business day.',
  },
  {
    title: 'Certified Installations',
    desc: 'Our engineers are trained and certified, working with leading hardware brands to ensure your network is built to last and to spec.',
  },
  {
    title: 'Local Presence in Barak Valley',
    desc: "We're based here in Barak Valley — not a distant call centre. On-site visits, local knowledge, and community-first service set us apart.",
  },
  {
    title: '500+ Active Customers',
    desc: 'Homes, schools, offices, and institutions across Assam rely on our network every day. Their continued trust is our best credential.',
  },
  {
    title: 'All Six Services Under One Team',
    desc: 'Network infrastructure, CCTV surveillance, website & mobile app development, IT support, and solar energy — managed by one local team.',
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

      <section className="ne-page-hero">
        <div className="ds-container">
          <div className="ne-page-hero__inner">
            <nav aria-label="Breadcrumb" className="ne-breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">About Us</span>
            </nav>
            <span className="ds-spec-caption">ABOUT US · EST. 2022</span>
            <h1 className="ds-h1" style={{ marginTop: '8px' }}>
              IT, Security, Web &amp; Solar Solutions for Silchar
            </h1>
            <p className="ds-body" style={{ marginTop: '12px' }}>
              Nilakshith Enterprise delivers network infrastructure, CCTV &amp; security
              surveillance, website design &amp; development, IT support &amp; AMC, and solar energy
              solutions to homes and businesses across Barak Valley.
            </p>
          </div>
        </div>
      </section>

      <section className="ds-surface-ink" style={{ padding: '36px 0' }} aria-label="Company statistics">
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
                500+
              </div>
              <div className="ds-spec-caption">Active Customers</div>
            </div>
            <div style={{ borderLeft: '2px solid var(--blue-600)', paddingLeft: '16px' }}>
              <div className="ds-h2" style={{ color: 'var(--white)' }}>
                10+
              </div>
              <div className="ds-spec-caption">Years Experience</div>
            </div>
            <div style={{ borderLeft: '2px solid var(--blue-600)', paddingLeft: '16px' }}>
              <div className="ds-h2" style={{ color: 'var(--white)' }}>
                6
              </div>
              <div className="ds-spec-caption">Core Services</div>
            </div>
            <div style={{ borderLeft: '2px solid var(--blue-600)', paddingLeft: '16px' }}>
              <div className="ds-h2" style={{ color: 'var(--white)' }}>
                24/7
              </div>
              <div className="ds-spec-caption">Support Response</div>
            </div>
          </div>
        </div>
      </section>

      <section className="ds-section ds-surface-white" aria-labelledby="story-heading">
        <div className="ds-container">
          <div className="ne-about-split">
            <div className="ds-card-spec spec-frame">
              <div
                style={{
                  background: '#FFFFFF',
                  padding: '16px',
                  borderRadius: 'var(--r-sm)',
                  border: '1px solid var(--hairline)',
                  textAlign: 'center',
                }}
              >
                <img
                  src="/assets/img/LOGO.webp"
                  width={600}
                  height={400}
                  loading="lazy"
                  alt="Nilakshith Enterprise - IT, CCTV, Website Design, and Solar Energy Solutions in Silchar, Assam"
                  style={{ maxWidth: '100%', height: 'auto', borderRadius: 'var(--r-xs)' }}
                />
              </div>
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
              <p className="ds-body" style={{ marginTop: '14px' }}>
                Nilakshith Enterprise is an IT, security surveillance, web engineering, and solar
                energy solutions company dedicated to delivering dependable technology infrastructure
                and technical support for homes, businesses, educational institutions, and corporate
                organizations.
              </p>
              <p className="ds-body" style={{ marginTop: '12px' }}>
                With 10+ years of hands-on experience in networking and technical systems, we
                specialize in building stable, secure, and scalable infrastructure across Silchar
                and Barak Valley.
              </p>
              <p className="ds-body" style={{ marginTop: '12px' }}>
                We provide complete deployment, configuration, troubleshooting, maintenance, and
                support across our core technical capabilities:
              </p>

              <ul
                className="ne-grid-2"
                style={{ listStyle: 'none', padding: 0, margin: '20px 0', gap: '10px 18px' }}
              >
                {CAPABILITIES.map((cap, idx) => (
                  <li
                    key={cap}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      fontSize: '0.9rem',
                      color: 'var(--ink-900)',
                    }}
                  >
                    <span className="ds-mono" style={{ fontSize: '0.72rem', color: 'var(--blue-600)' }}>
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>

              <p className="ds-body">
                At Nilakshith Enterprise, networking is not just our profession—it is our passion. We
                understand that every minute of downtime impacts productivity, business operations,
                and customer experience. That is why we focus on proactive support, rapid
                troubleshooting, and dependable service delivery.
              </p>
              <p className="ds-body" style={{ marginTop: '12px', fontWeight: 700, color: 'var(--ink-950)' }}>
                Strong Network. Strong Support. Strong Relationships.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="ds-section ds-surface-paper" aria-labelledby="why-about-heading">
        <div className="ds-container">
          <span className="ds-spec-caption">WHY CHOOSE US</span>
          <h2 id="why-about-heading" className="ds-h2" style={{ marginTop: '8px' }}>
            Why Nilakshith Enterprise?
          </h2>
          <p className="ds-body" style={{ marginTop: '8px', marginBottom: '28px' }}>
            Specific, verifiable reasons why hundreds of homes and businesses trust us every day.
          </p>

          <div className="ne-grid-3">
            {WHY_ITEMS.map((item, idx) => (
              <article key={item.title} className="ds-card-spec spec-frame">
                <span className="ds-spec-caption">0{idx + 1} / 06</span>
                <h3 className="ds-h3" style={{ marginTop: '6px' }}>
                  {item.title}
                </h3>
                <p className="ds-body" style={{ fontSize: '0.9rem', marginTop: '6px' }}>
                  {item.desc}
                </p>
              </article>
            ))}
          </div>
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
              borderLeft: '4px solid var(--blue-600)',
              background: 'var(--paper)',
              padding: '20px 24px',
              borderRadius: '0 var(--r-md) var(--r-md) 0',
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
                fontFamily: 'var(--font-mono)',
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

      <section className="ds-section ds-surface-ink" style={{ textAlign: 'center' }}>
        <div className="ds-container" style={{ maxWidth: '640px' }}>
          <span className="ds-spec-caption">WORK WITH US</span>
          <h2 className="ds-h2" style={{ color: 'var(--white)', marginTop: '8px' }}>
            Ready to Get Started?
          </h2>
          <p className="ds-body" style={{ marginTop: '12px', marginInline: 'auto' }}>
            Contact us today to discuss your network infrastructure, CCTV, website, IT support, or
            solar needs. We&apos;ll get back to you the same day.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap', marginTop: '24px' }}>
            <Link href="/contact" className="ds-btn ds-btn--primary">
              Contact Us
            </Link>
            <a
              href="https://wa.me/919706817032?text=Hi%2C%20I%20would%20like%20to%20know%20more%20about%20Nilakshith%20Enterprise."
              className="ds-btn ds-btn--whatsapp"
              target="_blank"
              rel="noopener noreferrer"
              data-wa-cta="about-cta"
            >
              <WhatsAppIcon size={16} />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
