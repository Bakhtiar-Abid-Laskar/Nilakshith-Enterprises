import type { Metadata } from 'next';
import Link from 'next/link';
import {
  JsonLd,
  buildFaqNode,
  buildLocalBusinessNode,
  buildWebsiteNode,
} from '@/lib/jsonld';
import { ConsentIframe } from '@/components/ConsentIframe';
import { EnquiryForm } from '@/components/EnquiryForm';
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
          cssSelector: ['h1', '.hero__subtext', '.service-card__title', '.service-card__desc'],
        },
      },
      buildFaqNode(HOME_FAQS),
    ],
  };

  return (
    <main id="main-content">
      <JsonLd data={schemaGraph} />

      {/* Hero Section */}
      <section className="hero" aria-label="Introduction">
        <div className="container">
          <div className="hero__inner">
            <div className="hero__content">
              <div className="hero__badge animate-load hero-badge-fade">
                <span className="hero__badge-dot" aria-hidden="true" />
                Trusted by 500+ Customers Across Barak Valley
              </div>

              <h1 className="hero__headline animate-load hero-title-line1-fade-up">
                IT, Security, Web &amp; Solar Solutions for{' '}
                <span className="hero__headline-highlight">Silchar</span>
              </h1>

              <p className="hero__subtext animate-load hero-subtext-fade-in">
                Enterprise network infrastructure, CCTV &amp; security surveillance, website &amp;
                mobile app development, IT support &amp; AMC, and solar energy solutions for homes,
                offices, and institutions across Barak Valley.
              </p>

              <div className="hero__ctas animate-load hero-cta-bounce">
                <Link href="/contact" className="btn btn--primary">
                  Get a Free Quote
                </Link>
                <a
                  href={SITE.whatsappDefaultUrl}
                  className="btn btn--whatsapp"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-wa-cta="hero"
                >
                  WhatsApp Us
                </a>
                <Link href="/services" className="btn btn--outline">
                  Explore Services
                </Link>
              </div>

              <div className="hero__stats-row animate-load hero-subtext-fade-in">
                <div className="hero__stat-item">
                  <span className="hero__stat-number">500+</span>
                  <span className="hero__stat-label">Active customers</span>
                </div>
                <span className="hero__stat-divider" aria-hidden="true">|</span>
                <div className="hero__stat-item">
                  <span className="hero__stat-number" data-count-up="10" data-suffix="+">
                    10+
                  </span>
                  <span className="hero__stat-label">Years of experience</span>
                </div>
                <span className="hero__stat-divider" aria-hidden="true">|</span>
                <div className="hero__stat-item">
                  <span className="hero__stat-number">Same-Day</span>
                  <span className="hero__stat-label">Local response</span>
                </div>
              </div>
            </div>

            <div className="hero__visual animate-load hero-image-scale">
              <img
                src="/assets/img/hero-solutions.webp"
                alt="Nilakshith Enterprise — Network Infrastructure, CCTV Surveillance, Website Design, IT Support and Solar Energy Solutions in Silchar"
                className="floating-illustration"
                width={420}
                height={315}
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="stats-strip" aria-label="Company highlights">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item" data-animate="fade-up">
              <div className="stat-item__number">500+</div>
              <div className="stat-item__label">Happy Clients</div>
            </div>
            <div className="stat-item" data-animate="fade-up" data-animate-delay="100">
              <div className="stat-item__number" data-count-up="10" data-suffix="+">
                0+
              </div>
              <div className="stat-item__label">Years Experience</div>
            </div>
            <div className="stat-item" data-animate="fade-up" data-animate-delay="200">
              <div className="stat-item__number">24/7</div>
              <div className="stat-item__label">Tech Support</div>
            </div>
            <div className="stat-item" data-animate="fade-up" data-animate-delay="300">
              <div className="stat-item__number">99.5%</div>
              <div className="stat-item__label">Uptime SLA</div>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted by Brands Strip (PROTECTED — unchanged) */}
      <section className="brands-section" aria-label="Trusted by Brands">
        <div className="container">
          <p className="brands-label">Trusted by Brands</p>
        </div>

        <div className="brands-track-wrapper" aria-hidden="true">
          <div className="brands-fade brands-fade--left" />
          <div className="brands-fade brands-fade--right" />

          <div className="brands-track">
            <ul className="brands-list" role="list">
              <li className="brand-item">
                <img
                  src="/brands/airtel_160.webp"
                  alt="Airtel"
                  className="brand-logo"
                  loading="lazy"
                  decoding="async"
                  width={80}
                  height={80}
                />
              </li>
              <li className="brand-item">
                <img
                  src="/brands/bharat-benz_160.webp"
                  alt="Bharat Benz"
                  className="brand-logo"
                  loading="lazy"
                  decoding="async"
                  width={80}
                  height={80}
                />
              </li>
              <li className="brand-item">
                <img
                  src="/brands/honda_160.webp"
                  alt="Honda"
                  className="brand-logo"
                  loading="lazy"
                  decoding="async"
                  width={80}
                  height={80}
                />
              </li>
              <li className="brand-item">
                <img
                  src="/brands/tata-motors_160.webp"
                  alt="Tata Motors"
                  className="brand-logo"
                  loading="lazy"
                  decoding="async"
                  width={80}
                  height={80}
                />
              </li>
              <li className="brand-item">
                <img
                  src="/brands/tvs_160.webp"
                  alt="TVS"
                  className="brand-logo"
                  loading="lazy"
                  decoding="async"
                  width={80}
                  height={80}
                />
              </li>
              <li className="brand-item">
                <img
                  src="/brands/uco-bank-1_160.webp"
                  alt="UCO Bank"
                  className="brand-logo"
                  loading="lazy"
                  decoding="async"
                  width={80}
                  height={80}
                />
              </li>
              <li className="brand-item">
                <img
                  src="/brands/zudio_160.webp"
                  alt="Zudio"
                  className="brand-logo"
                  loading="lazy"
                  decoding="async"
                  width={80}
                  height={80}
                />
              </li>
            </ul>

            <ul className="brands-list brands-list--dupe" role="list" aria-hidden="true">
              <li className="brand-item">
                <img
                  src="/brands/airtel_160.webp"
                  alt="Airtel"
                  className="brand-logo"
                  loading="lazy"
                  decoding="async"
                  width={80}
                  height={80}
                />
              </li>
              <li className="brand-item">
                <img
                  src="/brands/bharat-benz_160.webp"
                  alt="Bharat Benz"
                  className="brand-logo"
                  loading="lazy"
                  decoding="async"
                  width={80}
                  height={80}
                />
              </li>
              <li className="brand-item">
                <img
                  src="/brands/honda_160.webp"
                  alt="Honda"
                  className="brand-logo"
                  loading="lazy"
                  decoding="async"
                  width={80}
                  height={80}
                />
              </li>
              <li className="brand-item">
                <img
                  src="/brands/tata-motors_160.webp"
                  alt="Tata Motors"
                  className="brand-logo"
                  loading="lazy"
                  decoding="async"
                  width={80}
                  height={80}
                />
              </li>
              <li className="brand-item">
                <img
                  src="/brands/tvs_160.webp"
                  alt="TVS"
                  className="brand-logo"
                  loading="lazy"
                  decoding="async"
                  width={80}
                  height={80}
                />
              </li>
              <li className="brand-item">
                <img
                  src="/brands/uco-bank-1_160.webp"
                  alt="UCO Bank"
                  className="brand-logo"
                  loading="lazy"
                  decoding="async"
                  width={80}
                  height={80}
                />
              </li>
              <li className="brand-item">
                <img
                  src="/brands/zudio_160.webp"
                  alt="Zudio"
                  className="brand-logo"
                  loading="lazy"
                  decoding="async"
                  width={80}
                  height={80}
                />
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 5-Card Services Grid */}
      <section id="services" className="section section--surface" aria-labelledby="services-heading">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow" data-animate="fade-in">
              What We Do
            </span>
            <h2 id="services-heading" data-animate="fade-up" data-animate-delay="100">
              Our Core Services
            </h2>
            <p data-animate="fade-up" data-animate-delay="200">
              Complete IT, security surveillance, web &amp; mobile app engineering, technical
              support, and solar energy solutions across Silchar and Barak Valley.
            </p>
          </div>

          <div className="services-grid">
            {SERVICES_LIST.map((service, idx) => (
              <article
                key={service.slug}
                className="service-card"
                data-animate="fade-up"
                data-animate-delay={String(idx * 80)}
              >
                <div style={{ marginBottom: 'var(--space-3)' }}>
                  <img
                    src={service.imageSrc}
                    alt={service.imageAlt}
                    width={400}
                    height={220}
                    loading="lazy"
                    style={{
                      width: '100%',
                      height: '160px',
                      objectFit: 'contain',
                      background: 'var(--color-bg-surface)',
                      borderRadius: 'var(--radius-md)',
                      padding: 'var(--space-2)',
                    }}
                  />
                </div>
                <h3 className="service-card__title">{service.name}</h3>
                <p className="service-card__desc">{service.metaDescription}</p>
                <Link href={`/${service.slug}`} className="service-card__link">
                  Learn More <i>→</i>
                </Link>
              </article>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 'var(--space-6)' }}>
            <Link href="/services" className="btn btn--outline">
              View All Services Overview
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section" aria-labelledby="how-heading">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow" data-animate="fade-in">
              Simple Process
            </span>
            <h2 id="how-heading" data-animate="fade-up" data-animate-delay="100">
              How It Works
            </h2>
            <p data-animate="fade-up" data-animate-delay="200">
              From consultation to clean installation and ongoing support in three simple steps.
            </p>
          </div>

          <div className="steps-grid">
            <div className="step-card" data-animate="fade-up">
              <div className="step-card__number">1</div>
              <h3>Consult</h3>
              <p>
                Tell us what you need via enquiry form, phone, or WhatsApp and schedule a site
                visit in Silchar or Barak Valley.
              </p>
            </div>
            <div className="step-card" data-animate="fade-up" data-animate-delay="140">
              <div className="step-card__number">2</div>
              <h3>Install &amp; Deliver</h3>
              <p>
                Our engineers handle structured installation, configuration, testing, and clean
                handover on time.
              </p>
            </div>
            <div className="step-card" data-animate="fade-up" data-animate-delay="280">
              <div className="step-card__number">3</div>
              <h3>Ongoing Support</h3>
              <p>
                Count on our local Rangirkhari team for fast troubleshooting and Annual Maintenance
                Contracts (AMC).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About & Service Area */}
      <section className="section section--surface" aria-labelledby="about-heading">
        <div className="container">
          <div className="about-grid">
            <div data-animate="fade-right">
              <span className="eyebrow">About Us</span>
              <h2 id="about-heading" style={{ marginBottom: 'var(--space-4)' }}>
                Local IT, Security, Web &amp; Solar Partner in Silchar
              </h2>
              <p style={{ marginBottom: 'var(--space-4)' }}>
                Nilakshith Enterprise serves homes, retail stores, schools, clinics, and offices
                across Silchar and Barak Valley with structured network infrastructure, CCTV
                surveillance, website development, IT support &amp; AMC, and solar power systems.
              </p>
              <p style={{ marginBottom: 'var(--space-5)' }}>
                Based at Kathal Road, Rangirkhari, Silchar, our engineers bring 10+ years of
                practical field experience and transparent local service.
              </p>
              <Link href="/about" className="btn btn--outline">
                More About Nilakshith Enterprise
              </Link>
            </div>

            <div className="service-area-card" data-animate="fade-left">
              <div>
                <span className="eyebrow">Service Area</span>
                <h3>Where We Operate</h3>
              </div>
              <p className="service-area-card__sub">
                We serve Silchar and surrounding areas across Cachar and Barak Valley with prompt
                on-site response.
              </p>
              <div className="service-area-map-wrapper" style={{ marginBlock: 'var(--space-2)' }}>
                <ConsentIframe
                  src={SITE.address.mapsEmbedUrl}
                  title="Nilakshith Enterprise Service Area Map"
                  facadeImage="/assets/img/map_placeholder.webp"
                  facadeAlt="Nilakshith Enterprise service area map"
                  height="220px"
                />
              </div>
              <div>
                <span className="service-area-card__badge">Silchar · Barak Valley, Assam</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="section" aria-labelledby="faq-heading">
        <div className="container" style={{ maxWidth: '840px' }}>
          <div className="section-header">
            <span className="eyebrow" data-animate="fade-in">
              FAQs
            </span>
            <h2 id="faq-heading" data-animate="fade-up" data-animate-delay="100">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="faq-list">
            {HOME_FAQS.map((faq) => (
              <div key={faq.question} className="faq-item">
                <div className="faq-item__question">
                  <span>{faq.question}</span>
                  <span className="faq-item__icon" aria-hidden="true">
                    +
                  </span>
                </div>
                <div className="faq-item__answer">
                  <div className="faq-item__answer-inner">
                    <p>{faq.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact / Enquiry Section */}
      <section id="contact" className="section section--surface" aria-labelledby="contact-heading">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow" data-animate="fade-in">
              Get In Touch
            </span>
            <h2 id="contact-heading" data-animate="fade-up" data-animate-delay="100">
              Send Us an Enquiry
            </h2>
            <p data-animate="fade-up" data-animate-delay="200">
              We respond to all enquiries within the same business day. Fill the form or reach us on
              WhatsApp.
            </p>
          </div>

          <div className="contact-grid">
            <div className="enquiry-card animate-load" data-animate="fade-right">
              <EnquiryForm />
            </div>

            <div className="contact-info-card" data-animate="fade-left" data-animate-delay="200">
              <h3>Contact Information</h3>
              <div className="contact-rows-list">
                <div className="contact-row-item">
                  <div className="contact-row-item__icon-box">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </div>
                  <div className="contact-row-item__content">
                    <span className="contact-row-item__label">Phone</span>
                    <span className="contact-row-item__value">
                      <a href={`tel:${SITE.phone}`}>{SITE.phoneDisplay}</a>
                    </span>
                  </div>
                </div>

                <div className="contact-row-item">
                  <div className="contact-row-item__icon-box">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="m22 2-7 20-4-9-9-4Z" />
                      <path d="M22 2 11 13" />
                    </svg>
                  </div>
                  <div className="contact-row-item__content">
                    <span className="contact-row-item__label">Email</span>
                    <span className="contact-row-item__value">
                      <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                    </span>
                  </div>
                </div>

                <div className="contact-row-item">
                  <div className="contact-row-item__icon-box">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <div className="contact-row-item__content">
                    <span className="contact-row-item__label">Office Address</span>
                    <span className="contact-row-item__value">{SITE.address.shortStreet}</span>
                  </div>
                </div>

                <div className="contact-row-item">
                  <div className="contact-row-item__icon-box">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                  </div>
                  <div className="contact-row-item__content">
                    <span className="contact-row-item__label">Opening Hours</span>
                    <span className="contact-row-item__value">{SITE.hours.display}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
