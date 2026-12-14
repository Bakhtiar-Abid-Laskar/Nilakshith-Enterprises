import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import '@/styles/home.css';
import {
  JsonLd,
  buildFaqNode,
  buildLocalBusinessNode,
  buildProjectImageObjects,
  buildWebPageNode,
  buildWebsiteNode,
} from '@/lib/jsonld';
import { ConsentIframe } from '@/components/ConsentIframe';
import { EnquiryForm } from '@/components/EnquiryForm';
import { FaqAccordion } from '@/components/FaqAccordion';
import { ProofSection } from '@/components/ProofSection';
import { CertifiedTrustStrip } from '@/components/sections/CertifiedTrustStrip';
import { SelectedProjectsSection } from '@/components/sections/SelectedProjectsSection';
import {
  ItSupportIllustration,
  NetworkIllustration,
  SolarIllustration,
} from '@/components/illustrations/IsometricIllustrations';
import { Counter } from '@/components/motion/Counter';
import { ImageReveal } from '@/components/motion/ImageReveal';
import { ProcessSignalTrack } from '@/components/motion/ProcessSignalTrack';
import { Reveal } from '@/components/motion/Reveal';
import { Stagger } from '@/components/motion/Stagger';
import { Button } from '@/components/ui/Button';
import { DashedFrame } from '@/components/ui/DashedFrame';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { HeroImagePlaceholder } from '@/components/ui/HeroImagePlaceholder';
import { IndexLabel } from '@/components/ui/IndexLabel';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ServiceCard } from '@/components/ui/ServiceCard';
import { StripeBand } from '@/components/ui/StripeBand';
import { SERVICES_LIST } from '@/content/services';
import { SITE, SITE_HOME_DESCRIPTION, SITE_HOME_TITLE } from '@/content/site';

export const metadata: Metadata = {
  title: SITE_HOME_TITLE,
  description: SITE_HOME_DESCRIPTION,
  alternates: { canonical: `${SITE.url}/` },
  openGraph: {
    type: 'website',
    title: SITE_HOME_TITLE,
    description: SITE_HOME_DESCRIPTION,
    url: `${SITE.url}/`,
    siteName: SITE.name,
    locale: 'en_IN',
    images: [
      {
        url: `${SITE.url}/images/og-nilakshith.webp`,
        width: 1200,
        height: 630,
        alt: 'Nilakshith Enterprise — CCTV, IT Networking, Website Design, IT Support and Solar Energy in Silchar, Assam',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_HOME_TITLE,
    description: SITE_HOME_DESCRIPTION,
    images: [`${SITE.url}/images/og-nilakshith.webp`],
  },
};

const HOME_FAQS = [
  {
    question: 'Which services does Nilakshith Enterprise provide in Silchar?',
    answer:
      'From our office in Rangirkhari, Silchar, we provide CCTV installation and maintenance, network infrastructure, IT support, website and mobile app development, and solar installations across Silchar, Cachar, and Barak Valley.',
  },
  {
    question: 'Where do you provide on-site service?',
    answer:
      'We are based in Rangirkhari, Silchar, and serve Silchar and Cachar. Contact us to confirm availability for your location elsewhere in Barak Valley.',
  },
  {
    question: 'How do you price CCTV or office network projects?',
    answer:
      'The estimate depends on your site, equipment, cabling, and installation requirements. After reviewing the scope, we provide an itemized quotation before work begins.',
  },
  {
    question: 'What can an Annual Maintenance Contract include?',
    answer:
      'Coverage depends on the agreed plan. It may include scheduled inspections, equipment checks, troubleshooting, and on-site support. The quotation or AMC will set out the included visits and response terms.',
  },
  {
    question: 'What network setup might a small office need?',
    answer:
      'It depends on the building and the number of users and devices. A typical setup may include structured cabling, a managed switch, a router, and access points. We can assess your site and recommend a suitable design.',
  },
  {
    question: 'When is your team available?',
    answer:
      'Our office is open Monday to Saturday, 9 AM–7 PM IST, and closed on Sunday. For urgent support, call +91 97068 17032.',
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
    index: '1',
    title: 'Careful installation',
    body: 'Our Silchar team labels cabling, organizes equipment, and tests the installation before handover.',
    href: '/about',
    visual: 'network' as const,
  },
  {
    index: '2',
    title: 'Local support',
    body: 'Speak directly with our team in Silchar during office hours. Call our support line for urgent issues.',
    href: '/contact',
    visual: 'support' as const,
  },
  {
    index: '3',
    title: 'Experience across services',
    body: 'Established in 2022, with more than 10 years of field engineering experience and over 500 customers served.',
    href: '/services',
    visual: 'solar' as const,
  },
] as const;

const PROCESS_STEPS = [
  {
    step: 1,
    title: 'Tell us what you need',
    body: 'Call, message us on WhatsApp, or send an enquiry with a few details about your project.',
  },
  {
    step: 2,
    title: 'Review the scope',
    body: 'We discuss your requirements and, where needed, arrange a site visit in Silchar or the surrounding area.',
  },
  {
    step: 3,
    title: 'Receive a quotation',
    body: 'We prepare an itemized quotation based on the agreed scope and site requirements.',
  },
  {
    step: 4,
    title: 'Installation and support',
    body: 'We install and test the agreed solution, then provide support as set out in your quotation or AMC.',
  },
] as const;

function ProcessStepIcon({ step }: { step: number }) {
  if (step === 1) {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    );
  }
  if (step === 2) {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </svg>
    );
  }
  if (step === 3) {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
      </svg>
    );
  }
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

export default function HomePage() {
  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      buildLocalBusinessNode(),
      buildWebsiteNode(),
      buildWebPageNode({
        url: `${SITE.url}/`,
        name: SITE_HOME_TITLE,
        description: SITE_HOME_DESCRIPTION,
      }),
      {
        '@type': 'ImageGallery',
        '@id': `${SITE.url}/#work-gallery`,
        name: 'Nilakshith Enterprise Field Installations',
        image: buildProjectImageObjects(6),
      },
      buildFaqNode(HOME_FAQS),
    ],
  };

  return (
    <main id="main-content">
      <JsonLd data={schemaGraph} />

      {/* 1. Spacious Split Hero (Reference A inspired, crisp white container & pastel brand tint) */}
      <section className="ne-hero-light" data-strip-accent="1" aria-label="Introduction">
        <div className="ds-container">
          <div className="ne-hero-light__card">
            <div className="ne-hero-light__grid">
              <div className="ne-hero-light__inner">
                <Reveal variant="up" immediate delay={0}>
                  <Eyebrow align="left" className="ne-hero-eyebrow">
                    TECHNOLOGY SERVICES · SILCHAR, ASSAM
                  </Eyebrow>
                </Reveal>
                <Reveal variant="up" immediate delay={0.04}>
                  <h1 className="ne-hero-light__h1">
                    CCTV, IT, web and solar services in{' '}
                    <span className="ne-hero-light__accent">Silchar.</span>
                  </h1>
                </Reveal>
                <Reveal variant="up" immediate delay={0.08}>
                  <p className="ne-hero-light__sub">
                    CCTV, network infrastructure, IT support, website and app development, and solar
                    services from our team in Rangirkhari.
                  </p>
                </Reveal>
                <Reveal variant="up" immediate delay={0.12}>
                  <div className="ne-hero-actions">
                    <Button href="/contact" variant="primary" className="ds-btn--pill ne-hero-cta">
                      <span>Request a Quote</span>
                      <span className="ne-hero-cta__arrow" aria-hidden="true">
                        →
                      </span>
                    </Button>
                    <Button href="#services" variant="secondary" className="ds-btn--pill ne-hero-cta">
                      <span>Explore Services</span>
                      <span className="ne-hero-cta__arrow" aria-hidden="true">
                        →
                      </span>
                    </Button>
                  </div>
                </Reveal>
                <Reveal variant="up" immediate delay={0.16}>
                  <div className="ne-hero-stats" aria-label="Key company indicators">
                    <div className="ne-hero-stat">
                      <span className="ne-hero-stat__val">
                        <Counter target={500} suffix="+" disabled />
                      </span>
                      <span className="ne-hero-stat__lbl">Customers</span>
                    </div>
                    <div className="ne-hero-stat">
                      <span className="ne-hero-stat__val">6</span>
                      <span className="ne-hero-stat__lbl">Services</span>
                    </div>
                    <div className="ne-hero-stat">
                      <span className="ne-hero-stat__val">Local</span>
                      <span className="ne-hero-stat__lbl">On-site support</span>
                    </div>
                  </div>
                </Reveal>
              </div>

              <div className="ne-hero-visual-wrapper">
                <HeroImagePlaceholder />
              </div>
            </div>
          </div>
        </div>
      </section>

      <StripeBand variant="hero-base" />

      {/* 2. Client Logo Trust Band (Calm original-colour grid, zero ticker motion) */}
      <section className="ne-clients-band" data-strip-accent="4" aria-label="Clients we have served">
        <div className="ds-container">
          <p className="ne-clients-band__label">ORGANIZATIONS WE HAVE WORKED WITH</p>
          <ul className="ne-clients-band__list" role="list">
            {PROTECTED_BRANDS.map((b) => (
              <li key={b.alt} className="ne-clients-band__item">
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
          <p style={{ marginTop: '16px', textAlign: 'center' }}>
            <Link href="/projects" className="ds-link-arrow">
              View selected installations →
            </Link>
          </p>
        </div>
      </section>

      {/* 3. Our Services: Reference B Centered Heading + 3x2 Image-Led Cards */}
      <section
        id="services"
        className="ds-section ds-surface-paper"
        data-strip-accent="1"
        aria-labelledby="services-heading"
      >
        <div className="ds-container">
          <SectionHeading
            eyebrow="OUR SERVICES"
            title="Services for businesses and institutions"
            subtitle="Explore CCTV, networking, IT support, web and app development, and solar services from our Silchar team."
            align="center"
            id="services-heading"
          />

          <Stagger className="ne-services-grid">
            {SERVICES_LIST.map((service, i) => (
              <div key={service.slug} data-stagger-item="">
                <ServiceCard
                  index={i + 1}
                  total={SERVICES_LIST.length}
                  title={service.shortName}
                  description={service.cardSummary}
                  imageSrc={service.imageSrc}
                  imageAlt={service.imageAlt}
                  href={`/${service.slug}`}
                  actionLabel={`Explore ${service.shortName}`}
                />
              </div>
            ))}
          </Stagger>

          <div className="ne-section-cta" style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center' }}>
            <Button href="/services" variant="primary" className="ds-btn--pill">
              View All Services →
            </Button>
            <Button href="/blog" variant="secondary" className="ds-btn--pill">
              Read CCTV &amp; IT Guides
            </Button>
          </div>
        </div>
      </section>

      {/* 4. Featured Projects (renders real verified installation photography & detail links) */}
      <SelectedProjectsSection />

      {/* 4b. Compact Certified & Trusted Credentials Row */}
      <CertifiedTrustStrip compact />

      {/* 5. Why Choose Us: Reference B Centered Heading + 3 Equal Image-Led Cards */}
      <section
        id="why-choose"
        className="ds-section ds-surface-white"
        data-strip-accent="0"
        aria-labelledby="why-choose-heading"
      >
        <div className="ds-container">
          <SectionHeading
            eyebrow="WHY CHOOSE US"
            title="Working with Nilakshith Enterprise"
            subtitle="A local team for project planning, installation, and ongoing technical support."
            align="center"
            id="why-choose-heading"
          />

          <Stagger className="ne-why-choose-grid">
            {WHY_CHOOSE.map((card) => (
              <div key={card.index} data-stagger-item="" className="ne-why-choose-grid__item">
                <article className="ne-why-choose-card">
                  <div className="ne-why-choose-card__media" aria-hidden="true">
                    {card.visual === 'network' && (
                      <NetworkIllustration className="ne-why-choose-card__svg" />
                    )}
                    {card.visual === 'support' && (
                      <ItSupportIllustration className="ne-why-choose-card__svg" />
                    )}
                    {card.visual === 'solar' && (
                      <SolarIllustration className="ne-why-choose-card__svg" />
                    )}
                  </div>
                  <h3 className="ne-why-choose-card__title">{card.title}</h3>
                  <p className="ne-why-choose-card__body">{card.body}</p>
                  <div className="ne-why-choose-card__action">
                    <Link href={card.href} className="ne-service-card__link">
                      <span>Explore</span>
                      <span className="ne-service-card__arrow" aria-hidden="true">
                        →
                      </span>
                    </Link>
                  </div>
                </article>
              </div>
            ))}
          </Stagger>

          <div className="ne-section-cta">
            <Button href="/about" variant="secondary" className="ds-btn--pill">
              About Our Team →
            </Button>
          </div>
        </div>
      </section>

      {/* 6. How It Works: 4 Clear Horizontal Steps */}
      <section
        id="process"
        className="ds-section ds-surface-paper"
        data-strip-accent="3"
        aria-labelledby="process-heading"
      >
        <div className="ds-container">
          <SectionHeading
            eyebrow="HOW IT WORKS"
            title="From first conversation to handover"
            subtitle="We review your requirements, agree on the scope, and test the completed installation."
            align="center"
            id="process-heading"
          />

          <ProcessSignalTrack />

          <Stagger className="ne-process-4step">
            {PROCESS_STEPS.map((item) => (
              <article key={item.step} className="ne-process-4step__card">
                <div className="ne-process-4step__top">
                  <span className="ne-process-4step__icon" aria-hidden="true">
                    <ProcessStepIcon step={item.step} />
                  </span>
                  <IndexLabel index={item.step} total={PROCESS_STEPS.length} />
                </div>
                <h3 className="ne-process-4step__title">{item.title}</h3>
                <p className="ne-process-4step__body">{item.body}</p>
              </article>
            ))}
          </Stagger>
        </div>
      </section>

      {/* 7. Testimonials (renders only when real reviews exist in src/content/reviews.ts) */}
      <ProofSection />

      {/* 8. Frequently Asked Questions */}
      <section
        id="faqs"
        className="ds-section ds-surface-white"
        data-strip-accent="2"
        aria-labelledby="faq-heading"
      >
        <div className="ds-container" style={{ maxWidth: '880px' }}>
          <SectionHeading
            eyebrow="FAQS"
            title="Frequently asked questions"
            subtitle="Find answers about service coverage, project estimates, support hours, and maintenance plans."
            align="center"
            id="faq-heading"
          />

          <div style={{ marginTop: '32px' }}>
            <Reveal variant="up" delay={0.04}>
              <FaqAccordion items={HOME_FAQS} />
            </Reveal>
          </div>

          <div className="ne-section-cta">
            <Button href="/contact" variant="text" compact>
              Ask a technical question →
            </Button>
          </div>
        </div>
      </section>

      {/* 9. Contact & Map Split */}
      <section
        id="contact"
        className="ds-section ds-surface-paper"
        data-strip-accent="3"
        aria-labelledby="contact-heading"
      >
        <div className="ds-container">
          <div className="ne-contact-grid">
            <div>
              <SectionHeading
                eyebrow="GET IN TOUCH"
                title="Request a Free Quote"
                subtitle="Tell us what you need, or contact our Silchar office by phone or WhatsApp."
                align="left"
                id="contact-heading"
              />

              <Stagger className="ne-contact-meta">
                <div data-stagger-item="">
                  <div className="ne-contact-meta__lbl">Phone</div>
                  <div className="ne-contact-meta__val">
                    <a href={`tel:${SITE.phone}`}>{SITE.phoneDisplay}</a>
                  </div>
                </div>
                <div data-stagger-item="">
                  <div className="ne-contact-meta__lbl">WhatsApp</div>
                  <div className="ne-contact-meta__val">
                    <a
                      href={SITE.whatsappDefaultUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-wa-cta="home-contact-meta"
                    >
                      Chat on WhatsApp →
                    </a>
                  </div>
                </div>
                <div data-stagger-item="">
                  <div className="ne-contact-meta__lbl">Email</div>
                  <div className="ne-contact-meta__val">
                    <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                  </div>
                </div>
                <div data-stagger-item="">
                  <div className="ne-contact-meta__lbl">Office &amp; Coverage</div>
                  <div className="ne-contact-meta__val">
                    {SITE.address.shortStreet} · Serving Silchar, Cachar &amp; Barak Valley
                  </div>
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

              <ImageReveal curtain={false}>
                <ConsentIframe
                  src={SITE.address.mapsEmbedUrl}
                  title="Nilakshith Enterprise Service Area Map"
                  facadeImage="/assets/img/map_placeholder.webp"
                  facadeAlt="Nilakshith Enterprise service area map in Silchar"
                  height="240px"
                />
              </ImageReveal>
            </div>

            <Reveal variant="up" delay={0.05}>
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
