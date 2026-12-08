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
import { SelectedProjectsSection } from '@/components/sections/SelectedProjectsSection';
import { ServiceKeycapIcon } from '@/components/illustrations/IsometricIllustrations';
import { Counter } from '@/components/motion/Counter';
import { HeadingReveal } from '@/components/motion/HeadingReveal';
import { ImageReveal } from '@/components/motion/ImageReveal';
import { Magnetic } from '@/components/motion/Magnetic';
import { Parallax } from '@/components/motion/Parallax';
import { Reveal } from '@/components/motion/Reveal';
import { Stagger } from '@/components/motion/Stagger';
import { TimelineProcess } from '@/components/motion/TimelineProcess';
import { VelocityMarquee } from '@/components/motion/VelocityMarquee';
import { Button } from '@/components/ui/Button';
import { DashedFrame } from '@/components/ui/DashedFrame';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { HeroImagePlaceholder } from '@/components/ui/HeroImagePlaceholder';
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
      'Six core services: Network Infrastructure, CCTV & Security, Website Design, Mobile App Development, IT Support & AMC, and Solar Energy Solutions.',
  },
  {
    question: 'How much does CCTV installation cost in Silchar?',
    answer:
      'Cost depends on camera count, type (IP/HD), storage, and cabling. Custom quotes provided after free site assessment.',
  },
  {
    question: 'Do you offer CCTV and IT Annual Maintenance Contracts (AMC)?',
    answer:
      'Yes. Both CCTV and IT AMC plans include scheduled preventive visits and priority on-site fault resolution.',
  },
  {
    question: 'Do you design business websites and e-commerce stores?',
    answer:
      'Yes. Responsive business sites, corporate portals, WordPress, and e-commerce stores with domain/hosting setup.',
  },
  {
    question: 'What solar systems do you install in Barak Valley?',
    answer:
      'On-grid, off-grid, hybrid solar, plus water pumps and street lighting. Free consultation available.',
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

const WHY_CHOOSE = [
  {
    index: '01',
    title: 'Local Rangirkhari Team',
    body: 'Based on Kathal Road, Silchar — our own engineers handle surveys, installations, and repairs directly.',
    icon: 'local' as const,
  },
  {
    index: '02',
    title: 'Fast Response During Business Hours',
    body: 'Prompt on-site support Mon–Sat, 9 AM – 7 PM IST across Barak Valley.',
    icon: 'clock' as const,
  },
  {
    index: '03',
    title: 'Reliable Support & AMC',
    body: 'Installation, maintenance, and annual contracts with 99.5% uptime SLA.',
    icon: 'sla' as const,
  },
  {
    index: '04',
    title: '500+ Customers',
    body: 'Trusted by homes, showrooms, schools, clinics, and offices based in Silchar and expanding across Barak Valley.',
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
          cssSelector: ['h1', '.ne-hero-light__sub', '.ne-service-card__title'],
        },
      },
      buildFaqNode(HOME_FAQS),
    ],
  };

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
                  <Eyebrow align="left">YOUR LOCAL TECHNOLOGY PARTNER · SILCHAR, ASSAM</Eyebrow>
                </Reveal>
                <Reveal variant="mask" immediate delay={0}>
                  <h1 className="ne-hero-light__h1">
                    Technology Solutions. Built Around Your Business.
                  </h1>
                </Reveal>
                <Reveal variant="up" immediate delay={0.06}>
                  <p className="ne-hero-light__sub">
                    One trusted team for IT infrastructure, CCTV security, digital development and
                    solar installations across Barak Valley.
                  </p>
                </Reveal>
                <Reveal variant="up" immediate delay={0.12}>
                  <div className="ne-hero-actions">
                    <Magnetic>
                      <Button href="#services" variant="primary">
                        Explore Services
                      </Button>
                    </Magnetic>
                    <Magnetic>
                      <Button
                        href="/contact"
                        variant="secondary"
                      >
                        Talk to Our Team
                      </Button>
                    </Magnetic>
                  </div>
                </Reveal>
                <Reveal variant="up" immediate delay={0.18}>
                  <div className="ne-hero-stats" aria-label="Key statistics">
                    <div className="ne-hero-stat">
                      <span className="ne-hero-stat__val">
                        <Counter target={500} suffix="+" />
                      </span>
                      <span className="ne-hero-stat__lbl">Customers</span>
                    </div>
                    <div className="ne-hero-stat">
                      <span className="ne-hero-stat__val">6</span>
                      <span className="ne-hero-stat__lbl">Service areas</span>
                    </div>
                    <div className="ne-hero-stat">
                      <span className="ne-hero-stat__val">Local</span>
                      <span className="ne-hero-stat__lbl">On-site support</span>
                    </div>
                  </div>
                </Reveal>
              </div>

              <Parallax speed={12} className="ne-hero-visual-wrapper">
                <HeroImagePlaceholder />
              </Parallax>
            </div>
          </div>
        </div>

        <StripeBand variant="hero-base" />

        {/* Dark Lower Band: Client Strip Only */}
        <div className="ne-hero-dark" data-strip-accent="4">
          <div className="ds-container">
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
                href="#services"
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

      {/* 4. Our Services: Responsive 1/2/3 Card Grid */}
      <section
        id="services"
        className="ds-section ds-surface-paper"
        data-strip-accent="1"
        aria-labelledby="services-heading"
      >
        <div className="ds-container">
          <SectionHeading
            eyebrow="OUR SERVICES"
            title="Our Services"
            subtitle="Six engineering and digital disciplines — tap any service for full specifications and pricing factors."
            id="services-heading"
          />

          <Stagger alternating className="ne-services-grid">
            {SERVICES_LIST.map((service, i) => (
              <div key={service.slug} data-stagger-item="">
                <ServiceCard
                  index={i + 1}
                  total={SERVICES_LIST.length}
                  title={service.shortName}
                  description={service.cardSummary}
                  href={`/${service.slug}`}
                  actionLabel="Explore service"
                  icon={
                    <ServiceKeycapIcon
                      kind={service.slug as Parameters<typeof ServiceKeycapIcon>[0]['kind']}
                      size={40}
                    />
                  }
                />
              </div>
            ))}
          </Stagger>
        </div>
      </section>

      {/* 5. Featured Projects (renders only when real projects exist in src/content/projects.ts) */}
      <SelectedProjectsSection />

      {/* 6. Why Choose Nilakshith — Compact Feature Cards */}
      <section
        id="why-choose"
        className="ds-section ds-surface-white"
        data-strip-accent="0"
        aria-labelledby="why-choose-heading"
      >
        <div className="ds-container">
          <SectionHeading
            eyebrow="WHY CHOOSE NILAKSHITH"
            title="Built for Reliability in Barak Valley"
            subtitle="Local presence, transparent execution, and accountable post-installation support."
            id="why-choose-heading"
          />

          <Stagger alternating className="ne-why-choose-grid">
            {WHY_CHOOSE.map((card) => (
              <div key={card.index} data-stagger-item="">
                <article className="ne-why-choose-card">
                  <div className="ne-why-choose-card__icon">
                    <ServiceKeycapIcon kind={card.icon} size={36} />
                  </div>
                  <h3 className="ne-why-choose-card__title">{card.title}</h3>
                  <p className="ne-why-choose-card__body">{card.body}</p>
                </article>
              </div>
            ))}
          </Stagger>
        </div>
      </section>

      {/* 7. Our Process (Consult -> Install -> Support) */}
      <section
        id="process"
        className="ds-section ds-surface-paper"
        data-strip-accent="3"
        aria-labelledby="process-heading"
      >
        <div className="ds-container">
          <SectionHeading
            eyebrow="OUR PROCESS"
            title="How We Deliver"
            subtitle="Three clear steps from initial site survey to ongoing AMC support."
            id="process-heading"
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

      {/* 8. Testimonials (renders only when real reviews exist in src/content/reviews.ts) */}
      <ProofSection />

      {/* 9. FAQs + CCTV Cost-Factors Explainer */}
      <section
        id="faqs"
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
                  Same-day local response during business hours. Send your project details or call
                  our Silchar office directly.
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
                  <div className="ne-contact-meta__val">
                    <div>{SITE.hours.officeDisplay}</div>
                    <div>
                      {SITE.hours.emergencyDisplay} ({SITE.phoneDisplay})
                    </div>
                  </div>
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

    </main>
  );
}
