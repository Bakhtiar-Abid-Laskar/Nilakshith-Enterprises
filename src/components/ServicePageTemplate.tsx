import '@/styles/home.css';
import '@/styles/services.css';
import { FaqAccordion } from '@/components/FaqAccordion';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';
import {
  ServiceIllustration,
  type ServiceIllustrationKey,
} from '@/components/illustrations/IsometricIllustrations';
import { ServiceHero } from '@/components/sections/ServiceHero';
import { HeadingReveal } from '@/components/motion/HeadingReveal';
import { HorizontalGallery } from '@/components/motion/HorizontalGallery';
import { Magnetic } from '@/components/motion/Magnetic';
import { Reveal } from '@/components/motion/Reveal';
import { Stagger } from '@/components/motion/Stagger';
import { TimelineProcess } from '@/components/motion/TimelineProcess';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Button } from '@/components/ui/Button';
import { ConvergingCta } from '@/components/ui/ConvergingCta';
import { DashedFrame } from '@/components/ui/DashedFrame';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { IndexLabel } from '@/components/ui/IndexLabel';
import { ServiceCard } from '@/components/ui/ServiceCard';
import { StripeBand } from '@/components/ui/StripeBand';
import { SERVICES_LIST, type ServiceDefinition } from '@/content/services';
import { SITE } from '@/content/site';
import { JsonLd, buildBreadcrumbNode, buildFaqNode, buildLocalBusinessNode } from '@/lib/jsonld';

export function ServicePageTemplate({ service }: { service: ServiceDefinition }) {
  const relatedServices = SERVICES_LIST.filter((s) => s.slug !== service.slug);
  const canonicalUrl = `${SITE.url}/${service.slug}`;

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      buildLocalBusinessNode(),
      buildBreadcrumbNode([
        { name: 'Home', url: SITE.url },
        { name: 'Services', url: `${SITE.url}/services` },
        { name: service.name, url: canonicalUrl },
      ]),
      {
        '@type': 'Service',
        name: service.name,
        description: service.metaDescription,
        url: canonicalUrl,
        provider: { '@id': `${SITE.url}/#business` },
        areaServed: [
          { '@type': 'City', name: 'Silchar' },
          { '@type': 'AdministrativeArea', name: 'Barak Valley' },
        ],
      },
      buildFaqNode(service.faqs),
    ],
  };

  return (
    <main id="main-content" className="ds-stripe-notches">
      <JsonLd data={schemaGraph} />

      {/* Centralized Service Page Hero */}
      <ServiceHero
        breadcrumb={
          <Breadcrumb
            items={[
              { label: 'Home', href: '/' },
              { label: 'Services', href: '/services' },
              { label: service.shortName },
            ]}
          />
        }
        eyebrow="SILCHAR & BARAK VALLEY"
        title={service.name}
        description={service.heroIntro}
        actions={
          <>
            <Magnetic>
              <Button href={`/contact?service=${service.querySlug}`} variant="primary">
                Get a Free Quote
              </Button>
            </Magnetic>
            <Magnetic>
              <Button
                href={SITE.whatsappDefaultUrl}
                external
                variant="whatsapp"
                data-wa-cta={`service-${service.slug}`}
              >
                <WhatsAppIcon size={18} />
                <span>WhatsApp Us</span>
              </Button>
            </Magnetic>
          </>
        }
        illustration={<ServiceIllustration slug={service.slug as ServiceIllustrationKey} />}
      />

      <StripeBand variant="hero-base" />

      {/* What We Offer */}
      <section
        className="ds-section ds-surface-white"
        data-strip-accent="2"
        aria-labelledby="what-we-offer-heading"
      >
        <div className="ds-container">
          <div style={{ maxWidth: '640px' }}>
            <Reveal variant="up" immediate delay={0}>
              <Eyebrow align="left">WHAT&apos;S INCLUDED</Eyebrow>
            </Reveal>
            <HeadingReveal align="left">
              <h2 id="what-we-offer-heading" className="ds-h2" style={{ marginTop: '10px' }}>
                What We Offer
              </h2>
            </HeadingReveal>
            <Reveal variant="up" delay={0.08}>
              <p className="ds-body" style={{ marginTop: '10px' }}>
                {service.overviewText}
              </p>
            </Reveal>
          </div>

          <Stagger alternating className="ne-offers-grid">
            {service.offers.map((offer, i) => (
              <div key={offer.title} data-stagger-item="">
                <ServiceCard
                  index={i + 1}
                  title={offer.title}
                  description={offer.description}
                />
              </div>
            ))}
          </Stagger>
        </div>
      </section>

      {/* CCTV AMC Anchor Section (preserved for /cctv#amc and /cctv-security#amc) */}
      {service.hasAmcAnchor && (
        <section
          id="amc"
          className="ds-section ds-surface-paper"
          data-strip-accent="4"
          aria-labelledby="amc-heading"
        >
          <div className="ds-container">
            <Reveal variant="scale">
              <DashedFrame className="ne-offer-featured" variant="dark">
                <Eyebrow align="left">ANNUAL MAINTENANCE</Eyebrow>
                <h2
                  id="amc-heading"
                  className="ds-h2"
                  style={{ marginTop: '8px', color: 'var(--surface-white)' }}
                >
                  CCTV AMC (Annual Maintenance Contracts)
                </h2>
                <p className="ds-body" style={{ marginTop: '10px', color: 'rgba(248, 250, 252, 0.85)' }}>
                  Keep your cameras, NVR/DVR storage, power supplies, and cabling operating reliably
                  year-round with scheduled preventive visits and priority fault response in Silchar
                  and Barak Valley.
                </p>
                <div style={{ marginTop: '18px' }}>
                  <Magnetic>
                    <Button href="/contact?service=cctv-security" variant="inverse" compact>
                      Enquire About CCTV AMC
                    </Button>
                  </Magnetic>
                </div>
              </DashedFrame>
            </Reveal>
          </div>
        </section>
      )}

      {/* Process Strip */}
      <section
        className={`ds-section${service.hasAmcAnchor ? ' ds-surface-white' : ' ds-surface-paper'}`}
        data-strip-accent="3"
        aria-labelledby="how-it-works-heading"
      >
        <div className="ds-container">
          <Reveal variant="up" delay={0}>
            <Eyebrow align="left">PROCESS</Eyebrow>
          </Reveal>
          <HeadingReveal align="left">
            <h2 id="how-it-works-heading" className="ds-h2" style={{ marginTop: '10px' }}>
              How It Works
            </h2>
          </HeadingReveal>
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
                    Share your requirements and schedule a local site inspection in Silchar or Barak
                    Valley.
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
                    Clean installation, configuration, testing, and full handover by our local team.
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
                    Same-day response and optional Annual Maintenance Contracts (AMC).
                  </p>
                </div>
              </article>
            </div>
          </TimelineProcess>
        </div>
      </section>

      {/* FAQs */}
      <section
        className={`ds-section${service.hasAmcAnchor ? ' ds-surface-paper' : ' ds-surface-white'}`}
        data-strip-accent="0"
        aria-labelledby="service-faq-heading"
      >
        <div className="ds-container" style={{ maxWidth: '840px' }}>
          <Reveal variant="up" delay={0}>
            <Eyebrow align="left">FAQS</Eyebrow>
          </Reveal>
          <HeadingReveal align="left">
            <h2 id="service-faq-heading" className="ds-h2" style={{ marginTop: '10px', marginBottom: '24px' }}>
              Frequently Asked Questions
            </h2>
          </HeadingReveal>
          <Reveal variant="up" delay={0.08}>
            <FaqAccordion items={service.faqs} />
          </Reveal>
        </div>
      </section>

      {/* Related Services (Desktop horizontal scrubbed gallery, mobile swipeable/stack) */}
      <section
        className="ds-section ds-surface-white"
        data-strip-accent="1"
        aria-labelledby="related-services-heading"
      >
        <div className="ds-container">
          <Reveal variant="up" delay={0}>
            <Eyebrow align="left">EXPLORE MORE</Eyebrow>
          </Reveal>
          <HeadingReveal align="left">
            <h2 id="related-services-heading" className="ds-h2" style={{ marginTop: '10px' }}>
              Related Services
            </h2>
          </HeadingReveal>

          <HorizontalGallery>
            {relatedServices.map((rel, idx) => (
              <ServiceCard
                key={rel.slug}
                index={idx + 1}
                title={rel.shortName}
                description={rel.cardSummary}
                action={
                  <Button href={`/${rel.slug}`} variant="text" compact>
                    Explore {rel.shortName} →
                  </Button>
                }
              />
            ))}
          </HorizontalGallery>
        </div>
      </section>

      {/* Shared Converging Final CTA */}
      <ConvergingCta
        title={`Ready to Discuss ${service.shortName}?`}
        subtitle={`Request a free quote from our Silchar team and we will pre-select ${service.name} for you.`}
        ctaHref={`/contact?service=${service.querySlug}`}
      />
    </main>
  );
}
