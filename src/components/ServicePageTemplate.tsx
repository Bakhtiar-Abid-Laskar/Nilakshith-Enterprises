import Image from 'next/image';
import Link from 'next/link';
import '@/styles/home.css';
import '@/styles/services.css';
import { FaqAccordion, type FaqItemData } from '@/components/FaqAccordion';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';
import {
  ServiceIllustration,
  type ServiceIllustrationKey,
} from '@/components/illustrations/IsometricIllustrations';
import { ServiceHero } from '@/components/sections/ServiceHero';
import { HeadingReveal } from '@/components/motion/HeadingReveal';
import { Reveal } from '@/components/motion/Reveal';
import { Stagger } from '@/components/motion/Stagger';
import { TimelineProcess } from '@/components/motion/TimelineProcess';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Button } from '@/components/ui/Button';
import { ConvergingCta } from '@/components/ui/ConvergingCta';
import { DashedFrame } from '@/components/ui/DashedFrame';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { IndexLabel } from '@/components/ui/IndexLabel';
import { ProjectCard } from '@/components/ui/ProjectCard';
import { ServiceCard } from '@/components/ui/ServiceCard';
import { StripeBand } from '@/components/ui/StripeBand';
import { PROJECTS, getProjectsByCategory, type ProjectCategory } from '@/content/projects';
import { CERTIFICATES } from '@/content/certificates';
import { SERVICES_LIST, type ServiceDefinition } from '@/content/services';
import { SITE } from '@/content/site';
import {
  JsonLd,
  SITE_AREA_SERVED,
  buildBreadcrumbNode,
  buildFaqNode,
  buildLocalBusinessNode,
  buildWebPageNode,
  buildWebsiteNode,
} from '@/lib/jsonld';

export function ServicePageTemplate({ service }: { service: ServiceDefinition }) {
  const relatedServices = SERVICES_LIST.filter((s) => s.slug !== service.slug);
  const topOffers = service.offers.slice(0, 4);
  const remainingOffers = service.offers.slice(4);
  const relatedProjects = getProjectsByCategory(service.slug as ProjectCategory).slice(0, 3);
  const serviceCerts = CERTIFICATES.filter((c) => c.tags.some((t) => service.slug.includes(t) || (service.slug === 'network-infrastructure' && (t === 'cisco' || t === 'ccna' || t === 'palo-alto' || t === 'airtel')) || (service.slug === 'solar-energy' && t === 'solar-energy'))).slice(0, 3);
  const hasAnyProjects = PROJECTS.some((p) => p.category === service.slug);
  const canonicalUrl = `${SITE.url}/${service.slug}`;

  const specAccordionItems: FaqItemData[] = [
    ...remainingOffers.map((offer, idx) => ({
      question: `${String(idx + 5).padStart(2, '0')} · ${offer.title}`,
      answer: offer.description,
    })),
    {
      question: `Technical Specifications & Applications (${service.offers.length} covered items)`,
      answer: `${service.overviewText} Full deployment coverage includes: ${service.offers
        .map((o) => o.title)
        .join(', ')}. Based in Silchar, Assam — site surveys, installation, and ongoing technical support are handled directly by our engineering team.`,
    },
  ];

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      buildLocalBusinessNode(),
      buildWebsiteNode(),
      buildWebPageNode({
        url: canonicalUrl,
        name: service.metaTitle,
        description: service.metaDescription,
        mainEntityId: `${canonicalUrl}#service`,
        speakableSelectors: ['h1', '.ds-card-spec .ds-body'],
      }),
      buildBreadcrumbNode([
        { name: 'Home', url: `${SITE.url}/` },
        { name: 'Services', url: `${SITE.url}/services` },
        { name: service.name, url: canonicalUrl },
      ]),
      {
        '@type': 'Service',
        '@id': `${canonicalUrl}#service`,
        name: service.name,
        serviceType: service.shortName,
        description: service.metaDescription,
        url: canonicalUrl,
        provider: { '@id': `${SITE.url}/#business` },
        areaServed: SITE_AREA_SERVED,
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: `${service.name} Scope`,
          itemListElement: service.offers.map((offer) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: offer.title,
              description: offer.description,
            },
          })),
        },
      },
      buildFaqNode(service.faqs),
    ],
  };

  return (
    <main id="main-content" className="ds-stripe-notches">
      <JsonLd data={schemaGraph} />

      {/* 1. Hero with service-specific image slot + service-specific CTA */}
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
        eyebrow="SILCHAR · CACHAR · BARAK VALLEY"
        title={service.h1 ?? service.name}
        description={service.heroIntro}
        actions={
          <>
            <Button href={`/contact?service=${service.querySlug}`} variant="primary">
              Get a Free {service.shortName} Quote
            </Button>
            <Button
              href={SITE.whatsappDefaultUrl}
              external
              variant="whatsapp"
              data-wa-cta={`service-${service.slug}`}
            >
              <WhatsAppIcon size={18} />
              <span>WhatsApp Us</span>
            </Button>
          </>
        }
        illustration={
          service.photoSrc ? (
            <div className="ne-svc-hero__photo-wrap">
              <Image
                src={service.photoSrc}
                alt={service.photoAlt ?? service.imageAlt}
                fill
                priority
                placeholder={service.photoBlurDataUrl ? 'blur' : 'empty'}
                blurDataURL={service.photoBlurDataUrl}
                sizes="(max-width: 899px) 100vw, 42vw"
                className="ne-svc-hero__img"
              />
            </div>
          ) : (
            <ServiceIllustration slug={service.slug as ServiceIllustrationKey} />
          )
        }
      />

      <StripeBand variant="hero-base" />

      {/* 2. Compact Overview of Top Offerings + 3. Technical Details & Full Offerings Accordions */}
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
                Core {service.shortName} Offerings
              </h2>
            </HeadingReveal>
            <Reveal variant="up" delay={0.08}>
              <p className="ds-body" style={{ marginTop: '10px' }}>
                {service.overviewText}
              </p>
            </Reveal>
          </div>

          <div
            className="ds-card-spec"
            style={{ marginTop: '20px', maxWidth: '880px' }}
            aria-label={`${service.shortName} quick summary`}
          >
            <span className="ds-spec-caption">QUICK ANSWER · {service.shortName.toUpperCase()} IN SILCHAR</span>
            <p className="ds-body" style={{ marginTop: '8px' }}>
              {service.answerSummary}
            </p>
            {service.audienceNote && (
              <p className="ds-body" style={{ marginTop: '10px', fontSize: '0.9375rem' }}>
                {service.audienceNote}
              </p>
            )}
            <p className="ds-body" style={{ marginTop: '10px', fontSize: '0.9375rem' }}>
              <strong>Areas Served:</strong> Silchar (Rangirkhari), Cachar District, and expanding
              across Barak Valley, Assam.{' '}
              <Link href={`/contact?service=${service.querySlug}`} style={{ color: 'var(--blue-600)', fontWeight: 600 }}>
                Request a site survey &amp; quotation →
              </Link>
            </p>
          </div>

          <Stagger alternating className="ne-offers-grid">
            {topOffers.map((offer, i) => (
              <div key={offer.title} data-stagger-item="" className="ne-offers-grid__item">
                <ServiceCard
                  index={i + 1}
                  total={service.offers.length}
                  title={offer.title}
                  description={offer.description}
                />
              </div>
            ))}
          </Stagger>

          {/* 3. Technical Details, Specifications & Additional Offerings Accordions */}
          <div className="ne-svc-specs" aria-labelledby="tech-specs-heading">
            <HeadingReveal align="left">
              <h3 id="tech-specs-heading" className="ds-h3" style={{ marginBottom: '16px' }}>
                Technical Details, Specifications &amp; Full Scope ({service.offers.length} items)
              </h3>
            </HeadingReveal>
            <Reveal variant="up" delay={0.06}>
              <FaqAccordion items={specAccordionItems} />
            </Reveal>
          </div>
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
                  <Button href="/contact?service=cctv-security" variant="inverse" compact>
                    Enquire About CCTV AMC
                  </Button>
                </div>
              </DashedFrame>
            </Reveal>
          </div>
        </section>
      )}

      {/* 4. Short Consult -> Install -> Support Process */}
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
              Consult → Install → Support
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
                    Prompt local support during business hours and optional Annual Maintenance
                    Contracts (AMC).
                  </p>
                </div>
              </article>
            </div>
          </TimelineProcess>
        </div>
      </section>

      {/* 5a. Related Projects (hidden cleanly when none exist in src/content/projects.ts) */}
      {(relatedProjects.length > 0 || serviceCerts.length > 0) && (
        <section
          className="ds-section ds-surface-white"
          data-strip-accent="2"
          aria-labelledby="service-projects-heading"
        >
          <div className="ds-container">
            {relatedProjects.length > 0 && (
              <>
                <div className="ne-projects-head">
                  <div>
                    <Reveal variant="up" delay={0}>
                      <Eyebrow align="left">PORTFOLIO</Eyebrow>
                    </Reveal>
                    <HeadingReveal align="left">
                      <h2 id="service-projects-heading" className="ds-h2" style={{ marginTop: '10px' }}>
                        Related {service.shortName} Projects
                      </h2>
                    </HeadingReveal>
                  </div>
                  {hasAnyProjects && (
                    <Button href={`/projects?category=${service.slug}`} variant="secondary" compact>
                      View All {service.shortName} Work →
                    </Button>
                  )}
                </div>
                <Stagger alternating className="ne-projects-grid">
                  {relatedProjects.map((project) => (
                    <div key={project.slug} data-stagger-item="" className="ne-projects-grid__item">
                      <ProjectCard project={project} />
                    </div>
                  ))}
                </Stagger>
              </>
            )}

            {serviceCerts.length > 0 && (
              <div className="ne-svc-certs-bar">
                <div>
                  <span className="ds-spec-caption">APPLICABLE CREDENTIALS</span>
                  <p className="ds-body" style={{ marginTop: '4px', fontSize: '0.9375rem' }}>
                    {serviceCerts.map((c) => c.title).join(' · ')}
                  </p>
                </div>
                <Button href="/certifications" variant="text" compact>
                  View Certifications →
                </Button>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 5b. Compact FAQs */}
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

          {service.relatedGuides && service.relatedGuides.length > 0 && (
            <div className="ds-card-spec" style={{ marginTop: '28px' }}>
              <span className="ds-spec-caption">PRACTICAL GUIDES &amp; RESOURCES</span>
              <ul
                className="ds-body"
                style={{
                  marginTop: '10px',
                  paddingLeft: '20px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                  fontSize: '0.9375rem',
                }}
              >
                {service.relatedGuides.map((guide) => (
                  <li key={guide.href}>
                    <Link href={guide.href} style={{ color: 'var(--blue-600)', fontWeight: 600 }}>
                      {guide.label} →
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* Related Services (1/2-col vertical stack on mobile/tablet, horizontal scrubbed gallery on desktop) */}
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

          <div className="ne-related-services-grid">
            {relatedServices.map((rel, idx) => (
              <ServiceCard
                key={rel.slug}
                index={idx + 1}
                total={relatedServices.length}
                title={rel.shortName}
                description={rel.cardSummary}
                href={`/${rel.slug}`}
                actionLabel="Explore service"
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5c. Shared Converging Final CTA */}
      <ConvergingCta
        title={`Ready to Discuss ${service.shortName}?`}
        subtitle={`Request a free quote from our Silchar team and we will pre-select ${service.name} for you.`}
        ctaHref={`/contact?service=${service.querySlug}`}
      />
    </main>
  );
}
