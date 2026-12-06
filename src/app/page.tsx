import type { Metadata } from 'next';
import Link from 'next/link';
import '@/styles/home.css';
import {
  JsonLd,
  buildFaqNode,
  buildLocalBusinessNode,
  buildWebsiteNode,
} from '@/lib/jsonld';
import { ConsentIframe } from '@/components/ConsentIframe';
import { EnquiryForm } from '@/components/EnquiryForm';
import { FaqAccordion } from '@/components/FaqAccordion';
import {
  ClosingCtaVisual,
  HomeSpotlights,
  SignalProcessPath,
} from '@/components/HomeClientSections';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';
import { Hero3DView } from '@/components/three/Hero3DView';
import { Lazy3DRoot } from '@/components/three/Lazy3DRoot';
import { SERVICES_LIST } from '@/content/services';
import { SITE } from '@/content/site';

export const metadata: Metadata = {
  title: 'IT, CCTV, Website & Solar Solutions in Silchar | Nilakshith',
  description:
    'Network infrastructure, CCTV surveillance, website design, IT support & solar energy solutions in Silchar, Assam. 500+ customers. Request a free quote.',
  alternates: { canonical: `${SITE.url}/` },
  openGraph: {
    type: 'website',
    title: 'Network, CCTV, Website, IT & Solar Solutions in Silchar — Nilakshith Enterprise',
    description:
      'Enterprise network infrastructure, CCTV installation, website design, IT support & solar energy solutions in Silchar & Barak Valley. 500+ customers.',
    url: `${SITE.url}/`,
    siteName: SITE.name,
    locale: 'en_IN',
    images: [
      {
        url: `${SITE.url}/assets/img/hero-solutions.webp`,
        alt: 'Nilakshith Enterprise — Network Infrastructure, CCTV, Website Design, IT Support and Solar Energy in Silchar, Assam',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Network, CCTV, Website, IT & Solar Solutions in Silchar — Nilakshith Enterprise',
    description:
      'Network infrastructure, CCTV surveillance, website design, IT support & solar energy in Silchar & Barak Valley. 500+ customers.',
    images: [`${SITE.url}/assets/img/hero-solutions.webp`],
  },
};

const HOME_FAQS = [
  {
    question: 'What services does Nilakshith Enterprise provide in Silchar?',
    answer:
      'Nilakshith Enterprise provides six core services across Silchar and Barak Valley: Network Infrastructure & IT Solutions, CCTV & Security Surveillance Solutions, Website Design & Development, Mobile App Development, IT Support & Technical Services, and Solar Energy Solutions.',
  },
  {
    question: 'How much does CCTV camera installation cost in Silchar?',
    answer:
      'CCTV installation costs depend on camera count, IP or HD camera type, NVR/DVR storage capacity, and cabling distance. Nilakshith Enterprise provides customized quotes after a site assessment for your home or business.',
  },
  {
    question: 'Do you offer CCTV and IT Annual Maintenance Contracts (AMC)?',
    answer:
      'Yes. We offer both CCTV AMC and IT AMC plans with scheduled preventive maintenance visits and priority on-site fault resolution for homes, shops, offices, and institutions in Silchar and Barak Valley.',
  },
  {
    question: 'Do you design business websites and e-commerce stores?',
    answer:
      'Yes. We design responsive business websites, corporate portals, WordPress sites, and e-commerce stores, and assist with domain registration, web hosting setup, and website speed optimization.',
  },
  {
    question: 'What solar energy systems do you install in Barak Valley?',
    answer:
      'We provide on-grid, off-grid, and hybrid solar power systems for residential and commercial buildings, along with solar water pumps, solar street lighting, and solar consultation.',
  },
] as const;

const PROTECTED_BRANDS = [
  { src: '/brands/airtel_160.webp', alt: 'Airtel' },
  { src: '/brands/bharat-benz_160.webp', alt: 'Bharat Benz' },
  { src: '/brands/honda_160.webp', alt: 'Honda' },
  { src: '/brands/tata-motors_160.webp', alt: 'Tata Motors' },
  { src: '/brands/tvs_160.webp', alt: 'TVS' },
  { src: '/brands/uco-bank-1_160.webp', alt: 'UCO Bank' },
  { src: '/brands/zudio_160.webp', alt: 'Zudio' },
] as const;

export default function HomePage() {
  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      buildLocalBusinessNode(),
      buildWebsiteNode(),
      {
        '@type': 'WebPage',
        '@id': `${SITE.url}/#webpage`,
        url: `${SITE.url}/`,
        name: 'IT, CCTV, Website & Solar Solutions in Silchar — Nilakshith Enterprise',
        description:
          'Network infrastructure, CCTV surveillance, website design, IT support & solar energy solutions in Silchar & Barak Valley. 500+ customers.',
        isPartOf: { '@id': `${SITE.url}/#website` },
        about: { '@id': `${SITE.url}/#business` },
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['h1', '.ne-hero__subtext', '.service-card__title', '.service-card__desc'],
        },
      },
      buildFaqNode(HOME_FAQS),
    ],
  };

  const featuredService = SERVICES_LIST[0];
  const gridServices = SERVICES_LIST.slice(1, 5);
  const solarService = SERVICES_LIST[5];

  return (
    <main id="main-content">
      <JsonLd data={schemaGraph} />
      <Lazy3DRoot />

      {/* 1. Invariant 2-Column Hero */}
      <section className="ne-hero" aria-label="Introduction">
        <div className="ds-container">
          <div className="ne-hero__grid">
            <div>
              <div className="ne-hero__badge">
                <span className="ne-hero__dot" aria-hidden="true" />
                <span>Mon–Sat 9–7 IST · Silchar, Barak Valley</span>
              </div>

              <h1 className="ne-hero__h1">
                IT, Security, Web &amp;{' '}
                <span className="ne-hero__solar-underline">Solar</span> Solutions for Silchar
              </h1>

              <p className="ne-hero__subtext">
                Enterprise network infrastructure, CCTV &amp; security surveillance, website &amp;
                mobile app development, IT support &amp; AMC, and solar energy solutions for homes,
                offices, and institutions across Barak Valley.
              </p>

              <div className="ne-hero__ctas">
                <Link href="/contact" className="ds-btn ds-btn--primary">
                  Get a Free Quote
                </Link>
                <a
                  href={SITE.whatsappDefaultUrl}
                  className="ds-btn ds-btn--whatsapp"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-wa-cta="hero"
                >
                  <WhatsAppIcon size={16} />
                  <span>WhatsApp Us</span>
                </a>
                <Link href="/services" className="ds-btn ds-btn--secondary">
                  Explore Services
                </Link>
              </div>

              <div className="ne-hero__stats">
                <div className="ne-hero__stat">
                  <span className="ne-hero__stat-val">500+</span>
                  <span className="ne-hero__stat-lbl">Active customers</span>
                </div>
                <div className="ne-hero__stat">
                  <span className="ne-hero__stat-val">10+</span>
                  <span className="ne-hero__stat-lbl">Years experience</span>
                </div>
                <div className="ne-hero__stat">
                  <span className="ne-hero__stat-val">Same-Day</span>
                  <span className="ne-hero__stat-lbl">Local response</span>
                </div>
              </div>
            </div>

            <div className="ne-hero__visual">
              <Hero3DView emphasis="all" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Trusted by Brands Strip (PROTECTED) */}
      <section className="brands-section" aria-label="Trusted by Brands">
        <div className="ds-container">
          <p className="brands-label">Trusted by Brands</p>
        </div>
        <div className="brands-track-wrapper" aria-hidden="true">
          <div className="brands-fade brands-fade--left" />
          <div className="brands-fade brands-fade--right" />
          <div className="brands-track">
            <ul className="brands-list" role="list">
              {PROTECTED_BRANDS.map((b) => (
                <li key={b.alt} className="brand-item">
                  <img
                    src={b.src}
                    alt={b.alt}
                    className="brand-logo"
                    loading="lazy"
                    decoding="async"
                    width={80}
                    height={80}
                  />
                </li>
              ))}
            </ul>
            <ul className="brands-list brands-list--dupe" role="list" aria-hidden="true">
              {PROTECTED_BRANDS.map((b) => (
                <li key={`dupe-${b.alt}`} className="brand-item">
                  <img
                    src={b.src}
                    alt={b.alt}
                    className="brand-logo"
                    loading="lazy"
                    decoding="async"
                    width={80}
                    height={80}
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 3. Asymmetric 6-Service Showcase */}
      <section id="services" className="ds-section ds-surface-paper" aria-labelledby="services-heading">
        <div className="ds-container">
          <div style={{ maxWidth: '640px', marginBottom: '32px' }}>
            <span className="ds-spec-caption">FIG. 01 — WHAT WE DO</span>
            <h2 id="services-heading" className="ds-h2" style={{ marginTop: '8px' }}>
              Our Core Services
            </h2>
            <p className="ds-body" style={{ marginTop: '10px' }}>
              Complete IT, security surveillance, web &amp; mobile app engineering, technical
              support, and solar energy solutions across Silchar and Barak Valley.
            </p>
          </div>

          <div className="ne-services-layout">
            {/* 01 Featured Wide Card */}
            <article className="ne-service-featured spec-frame">
              <div>
                <span className="ds-spec-caption" style={{ color: 'var(--blue-600)' }}>
                  01 / 06 · CORE INFRASTRUCTURE
                </span>
                <h3 className="service-card__title ds-h3" style={{ marginTop: '8px' }}>
                  {featuredService.name}
                </h3>
                <p className="service-card__desc ds-body" style={{ marginTop: '10px' }}>
                  {featuredService.metaDescription}
                </p>
                <div style={{ marginTop: '18px' }}>
                  <Link href={`/${featuredService.slug}`} className="ds-link-arrow">
                    Learn More →
                  </Link>
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <img
                  src={`/assets/img/3d/icon-${featuredService.slug}.webp`}
                  alt={featuredService.imageAlt}
                  width={220}
                  height={220}
                  loading="lazy"
                  style={{ width: '180px', height: '180px', objectFit: 'contain' }}
                />
              </div>
            </article>

            {/* 02–05 Balanced 2x2 Spec Grid */}
            {gridServices.map((service, i) => (
              <article key={service.slug} className="ds-card-spec spec-frame">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span className="ds-spec-caption">0{i + 2} / 06</span>
                  <img
                    src={`/assets/img/3d/icon-${service.slug}.webp`}
                    alt={service.imageAlt}
                    width={84}
                    height={84}
                    loading="lazy"
                    style={{ width: '72px', height: '72px', objectFit: 'contain' }}
                  />
                </div>
                <h3 className="service-card__title ds-h3">{service.name}</h3>
                <p className="service-card__desc ds-body" style={{ fontSize: '0.9375rem' }}>
                  {service.metaDescription}
                </p>
                <Link href={`/${service.slug}`} className="ds-link-arrow" style={{ marginTop: 'auto' }}>
                  Learn More →
                </Link>
              </article>
            ))}

            {/* 06 Solar Full-Width Accent Row (Zero Orphan Cards) */}
            <article className="ne-service-solar-row">
              <img
                src={`/assets/img/3d/icon-${solarService.slug}.webp`}
                alt={solarService.imageAlt}
                width={120}
                height={120}
                loading="lazy"
                style={{ width: '110px', height: '110px', objectFit: 'contain' }}
              />
              <div>
                <span className="ds-spec-caption">06 / 06 · RENEWABLE POWER</span>
                <h3 className="service-card__title ds-h3" style={{ marginTop: '4px' }}>
                  {solarService.name}
                </h3>
                <p className="service-card__desc ds-body" style={{ marginTop: '6px', fontSize: '0.9375rem' }}>
                  {solarService.metaDescription}
                </p>
              </div>
              <Link href={`/${solarService.slug}`} className="ds-btn ds-btn--secondary">
                Explore Solar →
              </Link>
            </article>
          </div>

          <div style={{ marginTop: '28px' }}>
            <Link href="/services" className="ds-btn ds-btn--secondary">
              View All Services Overview
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Dark Ink Stats Band + Signature Navy Stripe */}
      <div className="navy-stripe-band" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>
      <section className="ne-stats-band" aria-label="Company highlights">
        <div className="ds-container">
          <div className="ne-stats-grid">
            <div className="ne-stats-cell">
              <div className="ne-stats-cell__num">500+</div>
              <div className="ne-stats-cell__lbl">Happy Clients</div>
            </div>
            <div className="ne-stats-cell">
              <div className="ne-stats-cell__num" data-count-up="10" data-suffix="+">
                10+
              </div>
              <div className="ne-stats-cell__lbl">Years Experience</div>
            </div>
            <div className="ne-stats-cell">
              <div className="ne-stats-cell__num">24/7</div>
              <div className="ne-stats-cell__lbl">Tech Support</div>
            </div>
            <div className="ne-stats-cell">
              <div className="ne-stats-cell__num">99.5%</div>
              <div className="ne-stats-cell__lbl">Uptime SLA</div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Signal Line How It Works */}
      <section className="ds-section ds-surface-white" aria-labelledby="how-heading">
        <div className="ds-container">
          <div style={{ maxWidth: '620px' }}>
            <span className="ds-spec-caption">SIMPLE PROCESS</span>
            <h2 id="how-heading" className="ds-h2" style={{ marginTop: '8px' }}>
              How It Works
            </h2>
            <p className="ds-body" style={{ marginTop: '10px' }}>
              From consultation to clean installation and ongoing support in three simple steps.
            </p>
          </div>
          <SignalProcessPath />
        </div>
      </section>

      {/* 6. Interactive 3D Spotlights (CCTV & Solar) */}
      <section className="ds-section ds-surface-paper" aria-label="Interactive Engineering Spotlights">
        <div className="ds-container">
          <span className="ds-spec-caption">ENGINEERING SPOTLIGHTS</span>
          <h2 className="ds-h2" style={{ marginTop: '8px' }}>
            Security &amp; Solar Systems Built for Assam
          </h2>
          <HomeSpotlights />
        </div>
      </section>

      {/* 7. About Silchar & Useful Map */}
      <section className="ds-section ds-surface-white" aria-labelledby="about-heading">
        <div className="ds-container">
          <div className="ne-closing-grid">
            <div>
              <span className="ds-spec-caption">ABOUT US</span>
              <h2 id="about-heading" className="ds-h2" style={{ marginTop: '8px' }}>
                Local IT, Security, Web &amp; Solar Partner in Silchar
              </h2>
              <p className="ds-body" style={{ marginTop: '14px' }}>
                Nilakshith Enterprise serves homes, retail stores, schools, clinics, and offices
                across Silchar and Barak Valley with structured network infrastructure, CCTV
                surveillance, website development, IT support &amp; AMC, and solar power systems.
              </p>
              <p className="ds-body" style={{ marginTop: '12px', marginBottom: '22px' }}>
                Based at Kathal Road, Rangirkhari, Silchar, our engineers bring 10+ years of
                practical field experience and transparent local service.
              </p>
              <Link href="/about" className="ds-btn ds-btn--secondary">
                More About Nilakshith Enterprise
              </Link>
            </div>

            <div className="ds-card-spec spec-frame">
              <span className="ds-spec-caption">SERVICE AREA · BARAK VALLEY</span>
              <h3 className="ds-h3" style={{ marginTop: '4px' }}>
                Where We Operate
              </h3>
              <p className="ds-body" style={{ fontSize: '0.9rem' }}>
                We serve Silchar and surrounding areas across Cachar and Barak Valley with prompt
                on-site response.
              </p>
              <ConsentIframe
                src={SITE.address.mapsEmbedUrl}
                title="Nilakshith Enterprise Service Area Map"
                facadeImage="/assets/img/map_placeholder.webp"
                facadeAlt="Nilakshith Enterprise service area map in Silchar"
                height="240px"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 8. Sticky 2-Column FAQs */}
      <section className="ds-section ds-surface-paper" aria-labelledby="faq-heading">
        <div className="ds-container">
          <div className="ne-faq-grid">
            <div className="ne-faq-sticky">
              <span className="ds-spec-caption">FAQS</span>
              <h2 id="faq-heading" className="ds-h2" style={{ marginTop: '8px' }}>
                Frequently Asked Questions
              </h2>
              <p className="ds-body" style={{ marginTop: '10px', marginBottom: '20px' }}>
                Direct answers on CCTV installation, AMC plans, networking, web development, and
                solar systems in Silchar.
              </p>
              <Link href="/contact" className="ds-link-arrow">
                Ask a technical question →
              </Link>
            </div>

            <div>
              <FaqAccordion items={HOME_FAQS} />
            </div>
          </div>
        </div>
      </section>

      {/* 9. Closing 3D CTA & Inline Enquiry Band */}
      <section id="contact" className="ds-section ds-surface-ink" aria-labelledby="contact-heading">
        <div className="ds-container">
          <div className="ne-closing-grid">
            <div>
              <span className="ds-spec-caption">GET IN TOUCH</span>
              <h2 id="contact-heading" className="ds-h2" style={{ marginTop: '8px', color: 'var(--white)' }}>
                Send Us an Enquiry
              </h2>
              <p className="ds-body" style={{ marginTop: '12px' }}>
                We respond to all enquiries within the same business day. Fill the form or reach us
                on WhatsApp.
              </p>

              <ClosingCtaVisual />

              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                  marginTop: '20px',
                  paddingTop: '20px',
                  borderTop: '1px solid rgba(255,255,255,0.14)',
                  fontSize: '0.9375rem',
                }}
              >
                <div>
                  <span className="ds-spec-caption">PHONE</span>
                  <div>
                    <a href={`tel:${SITE.phone}`} style={{ color: 'var(--white)', fontWeight: 600 }}>
                      {SITE.phoneDisplay}
                    </a>
                  </div>
                </div>
                <div>
                  <span className="ds-spec-caption">EMAIL</span>
                  <div>
                    <a href={`mailto:${SITE.email}`} style={{ color: 'var(--white)' }}>
                      {SITE.email}
                    </a>
                  </div>
                </div>
                <div>
                  <span className="ds-spec-caption">OFFICE ADDRESS</span>
                  <div style={{ color: '#cbd5e1' }}>{SITE.address.shortStreet}</div>
                </div>
                <div>
                  <span className="ds-spec-caption">OPENING HOURS</span>
                  <div style={{ color: '#cbd5e1' }}>{SITE.hours.display}</div>
                </div>
              </div>
            </div>

            <div className="ds-card-featured" style={{ color: 'var(--ink-950)' }}>
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
