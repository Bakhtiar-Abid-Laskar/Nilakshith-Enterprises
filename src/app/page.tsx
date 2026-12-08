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
import { WhatsAppIcon } from '@/components/WhatsAppIcon';
import {
  HeroConnectedBlockIllustration,
  ModelTeamIllustration,
  ServiceKeycapIcon,
} from '@/components/illustrations/IsometricIllustrations';
import { Counter } from '@/components/motion/Counter';
import { HeadingReveal } from '@/components/motion/HeadingReveal';
import { ImageReveal } from '@/components/motion/ImageReveal';
import { Magnetic } from '@/components/motion/Magnetic';
import { Parallax } from '@/components/motion/Parallax';
import { Reveal } from '@/components/motion/Reveal';
import { Stagger } from '@/components/motion/Stagger';
import { StripWipe } from '@/components/motion/StripWipe';
import { TimelineProcess } from '@/components/motion/TimelineProcess';
import { VelocityMarquee } from '@/components/motion/VelocityMarquee';
import { Button } from '@/components/ui/Button';
import { ConvergingCta } from '@/components/ui/ConvergingCta';
import { DashedFrame } from '@/components/ui/DashedFrame';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { IndexLabel } from '@/components/ui/IndexLabel';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ServiceCard } from '@/components/ui/ServiceCard';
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
  { src: '/brands/airtel.webp', alt: 'Airtel', width: 1237, height: 1234 },
  { src: '/brands/bharat benz.webp', alt: 'Bharat Benz', width: 679, height: 452 },
  { src: '/brands/honda.webp', alt: 'Honda', width: 225, height: 225 },
  { src: '/brands/tata motors.webp', alt: 'Tata Motors', width: 554, height: 554 },
  { src: '/brands/tvs.webp', alt: 'TVS', width: 225, height: 225 },
  { src: '/brands/uco bank (1).webp', alt: 'UCO Bank', width: 325, height: 325 },
  { src: '/brands/zudio.webp', alt: 'Zudio', width: 225, height: 225 },
] as const;

const WHY_BENTO = [
  {
    index: '01',
    title: 'Local Rangirkhari Team',
    body: 'Based on Kathal Road, Silchar — our own engineers handle surveys, installations, and repairs directly.',
    icon: 'local' as const,
    hasStripeGraphic: true,
  },
  {
    index: '02',
    title: '10+ Years & Same-Day Response',
    body: 'Over a decade across Barak Valley with prompt on-site support Mon–Sat, 9 AM – 7 PM IST.',
    icon: 'clock' as const,
  },
  {
    index: '03',
    title: '99.5% Uptime SLA & AMC',
    body: 'Scheduled preventive visits and priority fault resolution under CCTV and IT AMC plans.',
    icon: 'sla' as const,
  },
  {
    index: '04',
    title: '500+ Active Customers',
    body: 'Serving homes, showrooms, schools, clinics, and commercial offices across Cachar and Assam.',
    icon: 'shield' as const,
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
      <section className="ne-hero-split" data-strip-accent="1" aria-label="Introduction">
        <div className="ne-hero-light">
          <div className="ds-container">
            <div className="ne-hero-light__grid">
              <div className="ne-hero-light__inner">
                <Reveal variant="up" immediate delay={0}>
                  <Eyebrow align="left">SILCHAR · BARAK VALLEY, ASSAM</Eyebrow>
                </Reveal>
                <Reveal variant="mask" immediate delay={0}>
                  <h1 className="ne-hero-light__h1">
                    IT, Security, Web &amp; Solar Solutions for Silchar
                  </h1>
                </Reveal>
                <Reveal variant="up" immediate delay={0.06}>
                  <p className="ne-hero-light__sub">
                    One Silchar engineering team for networking, CCTV, websites, mobile apps, IT AMC,
                    and solar systems.
                  </p>
                </Reveal>
                <Reveal variant="up" immediate delay={0.12}>
                  <div className="ne-hero-actions">
                    <Magnetic>
                      <Button href="/contact" variant="primary">
                        Get a Free Quote
                      </Button>
                    </Magnetic>
                    <Magnetic>
                      <Button
                        href={SITE.whatsappDefaultUrl}
                        external
                        variant="whatsapp"
                        data-wa-cta="hero"
                      >
                        <WhatsAppIcon size={18} />
                        <span>WhatsApp Us</span>
                      </Button>
                    </Magnetic>
                    <Button href="/services" variant="text" compact>
                      Explore Services →
                    </Button>
                  </div>
                </Reveal>
              </div>

              <Parallax speed={14} scaleFrom={1.03} className="ne-hero-visual-card">
                <HeroConnectedBlockIllustration className="ne-hero-pedestal-svg" />
              </Parallax>
            </div>
          </div>
        </div>

        <StripeBand variant="hero-base" />

        {/* Dark Lower Band */}
        <div className="ne-hero-dark" data-strip-accent="4">
          <div className="ds-container">
            <div className="ne-hero-dark__top">
              <div>
                <p className="ne-hero-dark__hours">Mon–Sat 9–7 IST · Silchar</p>
                <div className="ne-hero-dark__stats">
                  <div>
                    <div className="ne-hero-dark__stat-val">
                      <Counter target={500} suffix="+" />
                    </div>
                    <div className="ne-hero-dark__stat-lbl">Active customers</div>
                  </div>
                  <div>
                    <div className="ne-hero-dark__stat-val">
                      <Counter target={10} suffix="+" />
                    </div>
                    <div className="ne-hero-dark__stat-lbl">Years experience</div>
                  </div>
                  <div>
                    <div className="ne-hero-dark__stat-val">Same-Day</div>
                    <div className="ne-hero-dark__stat-lbl">Local response</div>
                  </div>
                </div>
              </div>
              <p className="ne-hero-dark__descriptor">
                Serving homes, shops, schools, clinics, and offices across Barak Valley.
              </p>
            </div>

            <div className="ne-hero-dark__bottom">
              {/* Client Strip (Dark-Band Variant) */}
              <div className="ne-clients-dark" aria-label="Clients we've served">
                <p className="ne-clients-dark__label">Clients we&apos;ve served</p>
                <VelocityMarquee>
                  <div className="brands-track">
                    <ul className="brands-list" role="list">
                      {PROTECTED_BRANDS.map((b) => (
                        <li key={b.alt} className="brand-item">
                          <Image
                            src={b.src}
                            alt={b.alt}
                            className="brand-logo"
                            width={b.width}
                            height={b.height}
                            loading="eager"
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
                            width={b.width}
                            height={b.height}
                            loading="eager"
                          />
                        </li>
                      ))}
                    </ul>
                  </div>
                </VelocityMarquee>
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
      <section
        id="the-model"
        className="ds-section ds-surface-white"
        data-strip-accent="2"
        aria-labelledby="model-heading"
      >
        <div className="ds-container">
          <div className="ne-model-grid">
            <ImageReveal>
              <DashedFrame className="ne-model-frame">
                <ModelTeamIllustration />
              </DashedFrame>
            </ImageReveal>

            <div>
              <Reveal variant="up" delay={0}>
                <Eyebrow align="left">THE MODEL</Eyebrow>
              </Reveal>
              <HeadingReveal align="left">
                <h2 id="model-heading" className="ds-h2" style={{ marginTop: '10px' }}>
                  One local team, end to end.
                </h2>
              </HeadingReveal>
              <Reveal variant="up" delay={0.1}>
                <p className="ds-body" style={{ marginTop: '12px' }}>
                  One local Rangirkhari team handles planning, clean installation, and long-term AMC
                  support directly—no fragmented subcontractors.
                </p>
              </Reveal>
              <Reveal variant="up" delay={0.16}>
                <div style={{ marginTop: '20px' }}>
                  <Magnetic>
                    <Button href="/about" variant="secondary" compact>
                      About Our Team →
                    </Button>
                  </Magnetic>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Services Overview: 3-1-3 Index Composition */}
      <section
        id="services"
        className="ds-section ds-surface-paper"
        data-strip-accent="1"
        aria-labelledby="services-heading"
      >
        <div className="ds-container">
          <SectionHeading
            eyebrow="SERVICES"
            title="Core Services"
            subtitle="Six engineering and digital disciplines — tap any service for full specifications and pricing factors."
            id="services-heading"
          />

          <div className="ne-services-313">
            {/* Left Column [01]–[03] */}
            <Stagger alternating className="ne-services-313__col">
              {leftServices.map((service, i) => (
                <div key={service.slug} data-stagger-item="">
                  <ServiceCard
                    index={i + 1}
                    title={service.shortName}
                    description={service.cardSummary}
                    icon={
                      <ServiceKeycapIcon
                        kind={service.slug as Parameters<typeof ServiceKeycapIcon>[0]['kind']}
                        size={34}
                      />
                    }
                    action={
                      <Button href={`/${service.slug}`} variant="text" compact>
                        Explore {service.shortName} →
                      </Button>
                    }
                  />
                </div>
              ))}
            </Stagger>

            {/* Central Dashed Illustration Frame */}
            <div className="ne-services-313__center">
              <Parallax speed={14} scaleFrom={1.04}>
                <Reveal variant="scale" delay={0.1}>
                  <DashedFrame className="ne-services-313__center-frame">
                    <span className="ds-spec-caption">INTEGRATED STACK · 01–06</span>
                    <HeroConnectedBlockIllustration />
                  </DashedFrame>
                </Reveal>
              </Parallax>
            </div>

            {/* Right Column [04]–[06] */}
            <Stagger alternating className="ne-services-313__col">
              {rightServices.map((service, i) => (
                <div key={service.slug} data-stagger-item="">
                  <ServiceCard
                    index={i + 4}
                    title={service.shortName}
                    description={service.cardSummary}
                    icon={
                      <ServiceKeycapIcon
                        kind={service.slug as Parameters<typeof ServiceKeycapIcon>[0]['kind']}
                        size={34}
                      />
                    }
                    action={
                      <Button href={`/${service.slug}`} variant="text" compact>
                        Explore {service.shortName} →
                      </Button>
                    }
                  />
                </div>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      {/* 4. How It Works (Horizontal Stepped Stripe Timeline) */}
      <section
        className="ds-section ds-surface-white"
        data-strip-accent="3"
        aria-labelledby="how-heading"
      >
        <div className="ds-container">
          <SectionHeading
            eyebrow="PROCESS"
            title="How It Works"
            subtitle="Three simple steps from survey to ongoing AMC."
            id="how-heading"
          />

          <TimelineProcess>
            <div className="ne-stepped-process">
              <article className="ne-stepped-process__item">
                <div className="ne-stepped-process__bar" aria-hidden="true" />
                <div className="ne-stepped-process__body">
                  <IndexLabel index={1} />
                  <h3 className="ds-h3" style={{ marginTop: '8px' }}>
                    Consult &amp; Survey
                  </h3>
                  <p className="ds-body" style={{ marginTop: '8px' }}>
                    Share requirements via form or WhatsApp and schedule an on-site Silchar survey.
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
                  <p className="ds-body" style={{ marginTop: '8px' }}>
                    Clean cabling, hardware or software deployment, and verified handover testing.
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
                  <p className="ds-body" style={{ marginTop: '8px' }}>
                    Fast troubleshooting and scheduled AMC visits from our Rangirkhari office.
                  </p>
                </div>
              </article>
            </div>
          </TimelineProcess>
        </div>
      </section>

      {/* 5. Proof Section (hidden behind SHOW_PROOF until real assets/quotes are supplied) */}
      <ProofSection />

      {/* 6. "Why Nilakshith" Asymmetric Bento Grid */}
      <section
        className="ds-section ds-surface-paper"
        data-strip-accent="0"
        aria-labelledby="why-heading"
      >
        <div className="ds-container">
          <SectionHeading
            eyebrow="WHY US"
            title="Built for Reliability in Barak Valley"
            subtitle="Local presence, transparent execution, and accountable post-installation support."
            id="why-heading"
          />

          <Stagger alternating className="ne-why-bento">
            {WHY_BENTO.map((card) => (
              <div key={card.index} data-stagger-item="">
                <DashedFrame
                  as="article"
                  className="ne-why-card"
                >
                  <div className="ne-why-card__top">
                    <div>
                      <IndexLabel index={card.index} />
                      <h3 className="ne-why-card__title">{card.title}</h3>
                    </div>
                    <ServiceKeycapIcon kind={card.icon} size={42} />
                  </div>

                  {'hasStripeGraphic' in card && card.hasStripeGraphic && (
                    <StripWipe stagger={0.09} className="ne-why-card__stepped-graphic">
                      <span data-strip-bar="" aria-hidden="true" />
                      <span data-strip-bar="" aria-hidden="true" />
                      <span data-strip-bar="" aria-hidden="true" />
                      <span data-strip-bar="" aria-hidden="true" />
                    </StripWipe>
                  )}

                  <p className="ne-why-card__body">{card.body}</p>
                </DashedFrame>
              </div>
            ))}
          </Stagger>
        </div>
      </section>

      {/* 7. FAQ Accordion + CCTV Cost-Factors Explainer */}
      <section
        className="ds-section ds-surface-white"
        data-strip-accent="2"
        aria-labelledby="faq-heading"
      >
        <div className="ds-container">
          <div className="ne-faq-grid">
            <div className="ne-faq-sticky">
              <Reveal variant="up" delay={0}>
                <Eyebrow align="left">FAQS</Eyebrow>
              </Reveal>
              <HeadingReveal align="left">
                <h2 id="faq-heading" className="ds-h2" style={{ marginTop: '10px' }}>
                  Common Questions
                </h2>
              </HeadingReveal>
              <Reveal variant="up" delay={0.08}>
                <p className="ds-body" style={{ marginTop: '10px' }}>
                  Quick answers on installation, AMC plans, and project timelines in Silchar.
                </p>
              </Reveal>

              <Reveal variant="scale" delay={0.12}>
                <DashedFrame variant="dark" className="ne-cost-explainer">
                  <IndexLabel index="COST GUIDE" />
                  <h3 className="ds-h3" style={{ marginTop: '6px', color: 'var(--surface-white)' }}>
                    What affects CCTV cost?
                  </h3>
                  <ul className="ne-cost-explainer__list">
                    <li>Camera count (indoor dome vs. outdoor bullet)</li>
                    <li>Camera type (PoE IP vs. HD analog)</li>
                    <li>NVR/DVR storage days &amp; cabling layout</li>
                  </ul>
                  <p className="ds-spec-caption" style={{ marginTop: '12px' }}>
                    Custom quote provided after site assessment
                  </p>
                </DashedFrame>
              </Reveal>

              <div style={{ marginTop: '20px' }}>
                <Button href="/contact" variant="text" compact>
                  Ask a technical question →
                </Button>
              </div>
            </div>

            <Reveal variant="up" delay={0.08}>
              <FaqAccordion items={HOME_FAQS} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 8. Contact & Map Split */}
      <section
        id="contact"
        className="ds-section ds-surface-paper"
        data-strip-accent="3"
        aria-labelledby="contact-heading"
      >
        <div className="ds-container">
          <div className="ne-contact-grid">
            <div>
              <Reveal variant="up" delay={0}>
                <Eyebrow align="left">GET IN TOUCH</Eyebrow>
              </Reveal>
              <HeadingReveal align="left">
                <h2 id="contact-heading" className="ds-h2" style={{ marginTop: '10px' }}>
                  Request a Free Quote
                </h2>
              </HeadingReveal>
              <Reveal variant="up" delay={0.08}>
                <p className="ds-body" style={{ marginTop: '10px' }}>
                  Same-day responses during business hours. Send your project details or call our
                  Silchar office directly.
                </p>
              </Reveal>

              <Stagger stagger={0.08} className="ne-contact-meta">
                <div data-stagger-item="">
                  <div className="ne-contact-meta__lbl">Phone</div>
                  <div className="ne-contact-meta__val">
                    <a href={`tel:${SITE.phone}`}>{SITE.phoneDisplay}</a>
                  </div>
                </div>
                <div data-stagger-item="">
                  <div className="ne-contact-meta__lbl">Email</div>
                  <div className="ne-contact-meta__val">
                    <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                  </div>
                </div>
                <div data-stagger-item="">
                  <div className="ne-contact-meta__lbl">Office</div>
                  <div className="ne-contact-meta__val">{SITE.address.shortStreet}</div>
                </div>
                <div data-stagger-item="">
                  <div className="ne-contact-meta__lbl">Hours</div>
                  <div className="ne-contact-meta__val">{SITE.hours.display}</div>
                </div>
              </Stagger>

              <ImageReveal curtain={false} zoomSettle={false} parallaxDistance={10}>
                <ConsentIframe
                  src={SITE.address.mapsEmbedUrl}
                  title="Nilakshith Enterprise Service Area Map"
                  facadeImage="/assets/img/map_placeholder.webp"
                  facadeAlt="Nilakshith Enterprise service area map in Silchar"
                  height="240px"
                />
              </ImageReveal>
            </div>

            <Reveal variant="up" delay={0.1}>
              <DashedFrame className="ne-form-frame">
                <EnquiryForm />
              </DashedFrame>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 10. Final CTA ("Converging Stripes") */}
      <ConvergingCta />
    </main>
  );
}
