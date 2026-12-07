import type { Metadata } from 'next';
import Image from 'next/image';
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
import { ProofSection } from '@/components/ProofSection';
import {
  HeroConnectedBlockIllustration,
  ModelTeamIllustration,
  ServiceIllustration,
  ServiceKeycapIcon,
  type ServiceIllustrationKey,
} from '@/components/illustrations/IsometricIllustrations';
import { Button } from '@/components/ui/Button';
import { ConvergingCta } from '@/components/ui/ConvergingCta';
import { DashedFrame } from '@/components/ui/DashedFrame';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { IndexLabel } from '@/components/ui/IndexLabel';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { StripeBand } from '@/components/ui/StripeBand';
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

const WHY_BENTO = [
  {
    index: '01',
    title: 'Local Engineers in Rangirkhari, Silchar',
    body: 'Based on Kathal Road, Rangirkhari — our own technicians handle site surveys, structured cabling, and maintenance across Barak Valley without outsourcing.',
    icon: 'local' as const,
    span: 'ne-why-card--span4',
    hasStripeGraphic: true,
  },
  {
    index: '02',
    title: '10+ Years Field Experience',
    body: 'Practical hands-on deployment across homes, shops, schools, clinics, and commercial offices in Cachar and Barak Valley.',
    icon: 'clock' as const,
    span: 'ne-why-card--span2',
  },
  {
    index: '03',
    title: 'Same-Day Local Response',
    body: 'Prompt on-site troubleshooting and consultation during business hours (Mon–Sat, 9 AM – 7 PM IST).',
    icon: 'network-infrastructure' as const,
    span: 'ne-why-card--span2',
  },
  {
    index: '04',
    title: '99.5% Uptime SLA & AMC Plans',
    body: 'Scheduled preventive visits and priority fault resolution under CCTV and IT Annual Maintenance Contracts.',
    icon: 'sla' as const,
    span: 'ne-why-card--span2',
  },
  {
    index: '05',
    title: '500+ Customers Served',
    body: 'Trusted by 500+ residential, retail, educational, and commercial clients across Silchar and Barak Valley.',
    icon: 'shield' as const,
    span: 'ne-why-card--span2',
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
          cssSelector: ['h1', '.ne-hero-light__sub', '.ne-service-index-card__title'],
        },
      },
      buildFaqNode(HOME_FAQS),
    ],
  };

  const leftServices = SERVICES_LIST.slice(0, 3);
  const rightServices = SERVICES_LIST.slice(3, 6);

  return (
    <main id="main-content" className="ds-stripe-notches">
      <JsonLd data={schemaGraph} />

      {/* 1. Hero: Light/Dark Split with Horizon Stripe */}
      <section className="ne-hero-split" aria-label="Introduction">
        <div className="ne-hero-light">
          <div className="ds-container">
            <div className="ne-hero-light__inner">
              <Eyebrow align="left">SILCHAR · BARAK VALLEY, ASSAM</Eyebrow>
              <h1 className="ne-hero-light__h1">
                IT, Security, Web &amp; Solar Solutions for Silchar
              </h1>
              <p className="ne-hero-light__sub">
                Enterprise network infrastructure, CCTV &amp; security surveillance, website &amp;
                mobile app development, IT support &amp; AMC, and solar energy systems — delivered
                by one local engineering team.
              </p>
              <div className="ne-hero-light__actions">
                <Button href="/contact" variant="primary" compact>
                  Get a Free Quote
                </Button>
                <Button href="/services" variant="text" compact>
                  Explore Services →
                </Button>
                <a
                  href={SITE.whatsappDefaultUrl}
                  className="ne-hero-light__wa"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-wa-cta="hero"
                >
                  WhatsApp Us
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Horizon Stripe + Isometric Connected Block on Pedestal */}
        <div className="ne-hero-horizon-wrap">
          <StripeBand variant="horizon" />
          <div className="ne-hero-pedestal-slot">
            <HeroConnectedBlockIllustration className="ne-hero-pedestal-svg" />
          </div>
        </div>

        {/* Dark Lower Band */}
        <div className="ne-hero-dark">
          <div className="ds-container">
            <div className="ne-hero-dark__top">
              <div>
                <p className="ne-hero-dark__hours">Mon–Sat 9–7 IST · Silchar</p>
                <div className="ne-hero-dark__stats">
                  <div>
                    <div className="ne-hero-dark__stat-val">500+</div>
                    <div className="ne-hero-dark__stat-lbl">Active customers</div>
                  </div>
                  <div>
                    <div className="ne-hero-dark__stat-val">10+</div>
                    <div className="ne-hero-dark__stat-lbl">Years experience</div>
                  </div>
                  <div>
                    <div className="ne-hero-dark__stat-val">Same-Day</div>
                    <div className="ne-hero-dark__stat-lbl">Local response</div>
                  </div>
                </div>
              </div>
              <p className="ne-hero-dark__descriptor">
                Serving homes, retail showrooms, schools, clinics, and offices across Silchar,
                Cachar, and Barak Valley.
              </p>
            </div>

            <div className="ne-hero-dark__bottom">
              {/* Client Strip (Dark-Band Variant) */}
              <div className="ne-clients-dark" aria-label="Clients we've served">
                <p className="ne-clients-dark__label">Clients we&apos;ve served</p>
                <div className="brands-track-wrapper" aria-hidden="true">
                  <div className="brands-track">
                    <ul className="brands-list" role="list">
                      {PROTECTED_BRANDS.map((b) => (
                        <li key={b.alt} className="brand-item">
                          <Image
                            src={b.src}
                            alt={b.alt}
                            className="brand-logo"
                            width={80}
                            height={36}
                          />
                        </li>
                      ))}
                    </ul>
                    <ul className="brands-list brands-list--dupe" role="list" aria-hidden="true">
                      {PROTECTED_BRANDS.map((b) => (
                        <li key={`dupe-${b.alt}`} className="brand-item">
                          <Image
                            src={b.src}
                            alt={b.alt}
                            className="brand-logo"
                            width={80}
                            height={36}
                          />
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <a
                href="#the-model"
                className="ne-scroll-down"
                aria-label="Scroll down to explore services"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 5v14" />
                  <path d="m19 12-7 7-7-7" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. "The Model" Split Section */}
      <section id="the-model" className="ds-section ds-surface-white" aria-labelledby="model-heading">
        <div className="ds-container">
          <div className="ne-model-grid">
            <DashedFrame className="ne-model-frame">
              <ModelTeamIllustration />
            </DashedFrame>

            <div>
              <Eyebrow align="left">THE MODEL</Eyebrow>
              <h2 id="model-heading" className="ds-h2" style={{ marginTop: '12px' }}>
                One local team for everything that keeps your business running.
              </h2>
              <p className="ds-body" style={{ marginTop: '14px' }}>
                Instead of coordinating separate vendors for structured cabling, CCTV cameras,
                website engineering, IT maintenance, and solar power, Nilakshith Enterprise
                handles design, installation, and long-term AMC from our Rangirkhari, Silchar
                office.
              </p>
              <div style={{ marginTop: '22px' }}>
                <Button href="/about" variant="secondary" compact>
                  About Our Silchar Team →
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Services Overview: 3-1-3 Index Composition */}
      <section id="services" className="ds-section ds-surface-paper" aria-labelledby="services-heading">
        <div className="ds-container">
          <SectionHeading
            eyebrow="SERVICES"
            title="Our Core Services"
            subtitle="Six specialized engineering and digital disciplines delivered across Silchar and Barak Valley."
            id="services-heading"
          />

          <div className="ne-services-313">
            {/* Left Column [01]–[03] */}
            <div className="ne-services-313__col">
              {leftServices.map((service, i) => (
                <article key={service.slug} className="ne-service-index-card">
                  <IndexLabel index={i + 1} />
                  <h3 className="ne-service-index-card__title">{service.shortName}</h3>
                  <p className="ne-service-index-card__desc">{service.metaDescription}</p>
                  <div style={{ marginTop: '6px' }}>
                    <Button href={`/${service.slug}`} variant="text" compact>
                      Explore {service.shortName} →
                    </Button>
                  </div>
                </article>
              ))}
            </div>

            {/* Central Dashed Illustration Frame */}
            <div className="ne-services-313__center">
              <DashedFrame className="ne-services-313__center-frame">
                <span className="ds-spec-caption">INTEGRATED STACK · 01–06</span>
                <HeroConnectedBlockIllustration />
              </DashedFrame>
            </div>

            {/* Right Column [04]–[06] */}
            <div className="ne-services-313__col">
              {rightServices.map((service, i) => (
                <article key={service.slug} className="ne-service-index-card">
                  <IndexLabel index={i + 4} />
                  <h3 className="ne-service-index-card__title">{service.shortName}</h3>
                  <p className="ne-service-index-card__desc">{service.metaDescription}</p>
                  <div style={{ marginTop: '6px' }}>
                    <Button href={`/${service.slug}`} variant="text" compact>
                      Explore {service.shortName} →
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Service Deep-Dive Rows (All 6 Services, alternating & varied) */}
      <section className="ds-section ds-surface-white" aria-labelledby="deepdive-heading">
        <div className="ds-container">
          <SectionHeading
            eyebrow="SPECIFICATIONS"
            title="Inside Each Discipline"
            subtitle="Detailed capabilities, hardware scopes, and maintenance plans across all six services."
            id="deepdive-heading"
          />

          <div className="ne-deepdive-stack" style={{ marginTop: '40px' }}>
            {SERVICES_LIST.map((service, idx) => {
              const isDark = idx === 1; // CCTV row on dark navy for visual rhythm
              const isReverse = idx % 2 === 1;
              return (
                <DashedFrame
                  key={service.slug}
                  as="article"
                  variant={isDark ? 'dark' : 'default'}
                  className={`ne-deepdive-row${isReverse ? ' ne-deepdive-row--reverse' : ''}`}
                >
                  <div className="ne-deepdive-row__grid">
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <IndexLabel index={idx + 1} />
                        <Eyebrow align="left">{service.shortName}</Eyebrow>
                      </div>
                      <h3
                        className="ds-h2"
                        style={{
                          marginTop: '10px',
                          fontSize: 'clamp(1.5rem, 1.15rem + 1.2vw, 2.25rem)',
                          color: isDark ? 'var(--surface-white)' : undefined,
                        }}
                      >
                        {service.name}
                      </h3>
                      <p
                        className="ds-body"
                        style={{
                          marginTop: '10px',
                          color: isDark ? 'rgba(248, 250, 252, 0.82)' : undefined,
                        }}
                      >
                        {service.heroIntro}
                      </p>

                      <ul className="ne-deepdive-list ne-deepdive-desktop-list" role="list">
                        {service.offers.slice(0, 5).map((offer) => (
                          <li key={offer.title}>
                            <span className="ne-deepdive-list__dot" aria-hidden="true" />
                            <span>{offer.title}</span>
                          </li>
                        ))}
                      </ul>

                      <details className="ne-deepdive-mobile-details">
                        <summary>See what&apos;s included ({service.offers.slice(0, 5).length})</summary>
                        <ul className="ne-deepdive-list" role="list">
                          {service.offers.slice(0, 5).map((offer) => (
                            <li key={offer.title}>
                              <span className="ne-deepdive-list__dot" aria-hidden="true" />
                              <span>{offer.title}</span>
                            </li>
                          ))}
                        </ul>
                      </details>

                      <Button
                        href={`/${service.slug}`}
                        variant={isDark ? 'inverse' : 'primary'}
                        compact
                      >
                        View {service.shortName} →
                      </Button>
                    </div>

                    <DashedFrame
                      variant={isDark ? 'dark' : 'soft'}
                      className="ne-deepdive-row__visual"
                    >
                      <ServiceIllustration slug={service.slug as ServiceIllustrationKey} />
                      <div className="ne-deepdive-row__stripe-base">
                        <StripeBand />
                      </div>
                    </DashedFrame>
                  </div>
                </DashedFrame>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. How It Works (Horizontal Stepped Stripe) */}
      <section className="ds-section ds-surface-paper" aria-labelledby="how-heading">
        <div className="ds-container">
          <SectionHeading
            eyebrow="PROCESS"
            title="How It Works"
            subtitle="From initial consultation to clean installation and ongoing local support."
            id="how-heading"
          />

          <div className="ne-stepped-process">
            <article className="ne-stepped-process__item">
              <div className="ne-stepped-process__bar" aria-hidden="true" />
              <div className="ne-stepped-process__body">
                <IndexLabel index={1} />
                <h3 className="ds-h3" style={{ marginTop: '8px' }}>
                  Consult &amp; Survey
                </h3>
                <p className="ds-body" style={{ marginTop: '8px', fontSize: '0.92rem' }}>
                  Share your requirements via our enquiry form, phone, or WhatsApp and schedule an
                  on-site survey in Silchar or Barak Valley.
                </p>
              </div>
            </article>

            <article className="ne-stepped-process__item">
              <div className="ne-stepped-process__bar" aria-hidden="true" />
              <div className="ne-stepped-process__body">
                <IndexLabel index={2} />
                <h3 className="ds-h3" style={{ marginTop: '8px' }}>
                  Install &amp; Deliver
                </h3>
                <p className="ds-body" style={{ marginTop: '8px', fontSize: '0.92rem' }}>
                  Our engineers handle structured cabling, hardware setup, software deployment, and
                  thorough handover testing.
                </p>
              </div>
            </article>

            <article className="ne-stepped-process__item">
              <div className="ne-stepped-process__bar" aria-hidden="true" />
              <div className="ne-stepped-process__body">
                <IndexLabel index={3} />
                <h3 className="ds-h3" style={{ marginTop: '8px' }}>
                  Ongoing Support
                </h3>
                <p className="ds-body" style={{ marginTop: '8px', fontSize: '0.92rem' }}>
                  Count on our local Rangirkhari team for fast troubleshooting and Annual
                  Maintenance Contracts (AMC).
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 6. Proof Section (hidden behind SHOW_PROOF until real assets/quotes are supplied) */}
      <ProofSection />

      {/* 7. "Why Nilakshith" Asymmetric Bento Grid */}
      <section className="ds-section ds-surface-white" aria-labelledby="why-heading">
        <div className="ds-container">
          <SectionHeading
            eyebrow="WHY US"
            title="Built for Reliability in Barak Valley"
            subtitle="Local presence, transparent execution, and accountable post-installation support."
            id="why-heading"
          />

          <div className="ne-why-bento">
            {WHY_BENTO.map((card) => (
              <DashedFrame
                key={card.index}
                as="article"
                className={`ne-why-card ${card.span}`}
              >
                <div className="ne-why-card__top">
                  <div>
                    <IndexLabel index={card.index} />
                    <h3 className="ne-why-card__title">{card.title}</h3>
                  </div>
                  <ServiceKeycapIcon kind={card.icon} size={42} />
                </div>

                {'hasStripeGraphic' in card && card.hasStripeGraphic && (
                  <div className="ne-why-card__stepped-graphic" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                    <span />
                  </div>
                )}

                <p className="ne-why-card__body">{card.body}</p>
              </DashedFrame>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQ Accordion + CCTV Cost-Factors Explainer */}
      <section className="ds-section ds-surface-paper" aria-labelledby="faq-heading">
        <div className="ds-container">
          <div className="ne-faq-grid">
            <div className="ne-faq-sticky">
              <Eyebrow align="left">FAQS</Eyebrow>
              <h2 id="faq-heading" className="ds-h2" style={{ marginTop: '10px' }}>
                Frequently Asked Questions
              </h2>
              <p className="ds-body" style={{ marginTop: '10px' }}>
                Direct answers on CCTV installation, AMC plans, networking, web development, and
                solar systems in Silchar.
              </p>

              <DashedFrame className="ne-cost-explainer">
                <IndexLabel index="COST GUIDE" />
                <h3 className="ds-h3" style={{ marginTop: '6px', fontSize: '1.15rem' }}>
                  What affects CCTV installation cost?
                </h3>
                <ul className="ne-cost-explainer__list">
                  <li>Number of cameras (indoor dome vs. outdoor bullet)</li>
                  <li>Camera technology: PoE IP vs. HD analog</li>
                  <li>NVR/DVR recording storage days (1TB, 2TB, 4TB+)</li>
                  <li>Cabling distance, conduit routing &amp; site layout</li>
                </ul>
                <p
                  className="ds-spec-caption"
                  style={{ marginTop: '12px', color: 'var(--steel-600)' }}
                >
                  {/* TODO: Replace with verified starting-from pricing if owner approves */}
                  Custom quote provided after site assessment
                </p>
              </DashedFrame>

              <div style={{ marginTop: '20px' }}>
                <Button href="/contact" variant="text" compact>
                  Ask a technical question →
                </Button>
              </div>
            </div>

            <div>
              <FaqAccordion items={HOME_FAQS} />
            </div>
          </div>
        </div>
      </section>

      {/* 9. Contact & Map Split */}
      <section id="contact" className="ds-section ds-surface-white" aria-labelledby="contact-heading">
        <div className="ds-container">
          <div className="ne-contact-grid">
            <div>
              <Eyebrow align="left">GET IN TOUCH</Eyebrow>
              <h2 id="contact-heading" className="ds-h2" style={{ marginTop: '10px' }}>
                Request a Free Quote or Site Survey
              </h2>
              <p className="ds-body" style={{ marginTop: '12px' }}>
                We respond to all enquiries within the same business day. Reach our Silchar office
                directly or send your requirements using the form.
              </p>

              <div className="ne-contact-meta">
                <div>
                  <div className="ne-contact-meta__lbl">Phone</div>
                  <div className="ne-contact-meta__val">
                    <a href={`tel:${SITE.phone}`}>{SITE.phoneDisplay}</a>
                  </div>
                </div>
                <div>
                  <div className="ne-contact-meta__lbl">Email</div>
                  <div className="ne-contact-meta__val">
                    <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                  </div>
                </div>
                <div>
                  <div className="ne-contact-meta__lbl">Office</div>
                  <div className="ne-contact-meta__val">{SITE.address.shortStreet}</div>
                </div>
                <div>
                  <div className="ne-contact-meta__lbl">Hours</div>
                  <div className="ne-contact-meta__val">{SITE.hours.display}</div>
                </div>
              </div>

              <ConsentIframe
                src={SITE.address.mapsEmbedUrl}
                title="Nilakshith Enterprise Service Area Map"
                facadeImage="/assets/img/map_placeholder.webp"
                facadeAlt="Nilakshith Enterprise service area map in Silchar"
                height="240px"
              />
            </div>

            <DashedFrame className="ne-form-frame">
              <EnquiryForm />
            </DashedFrame>
          </div>
        </div>
      </section>

      {/* 10. Final CTA ("Converging Stripes") */}
      <ConvergingCta />
    </main>
  );
}
