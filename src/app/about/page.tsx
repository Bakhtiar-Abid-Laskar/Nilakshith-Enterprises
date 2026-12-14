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
import { ProjectCard } from '@/components/ui/ProjectCard';
import { CertificatesShowcase } from '@/components/CertificatesShowcase';
import { Button } from '@/components/ui/Button';
import { CERTIFICATES } from '@/content/certificates';
import { getFeaturedProjects } from '@/content/projects';
import {
  JsonLd,
  buildBreadcrumbNode,
  buildLocalBusinessNode,
  buildWebPageNode,
  buildWebsiteNode,
} from '@/lib/jsonld';
import { buildPageMetadata } from '@/lib/seo';
import { SITE } from '@/content/site';

export const metadata: Metadata = buildPageMetadata({
  title: 'About Nilakshith Enterprise | Silchar',
  description:
    'Learn about Nilakshith Enterprise, a Silchar-based team providing CCTV, networking, IT support, website and app development, and solar services.',
  path: '/about',
  ogTitle: 'About Nilakshith Enterprise in Silchar',
  ogDescription:
    'Meet the Silchar-based team behind Nilakshith Enterprise’s CCTV, network, IT, web, app, and solar services.',
});

const CAPABILITIES = [
  {
    label: 'CCTV & Security Surveillance (IP/HD Cameras, NVR/DVR & AMC)',
    href: '/cctv-security',
  },
  {
    label: 'IT Network Infrastructure (LAN/WAN, Cat6, Fiber & Office Wireless)',
    href: '/network-infrastructure',
  },
  {
    label: 'IT Support & Annual Maintenance Contracts (AMC)',
    href: '/it-support',
  },
  {
    label: 'Website Design & Mobile App Development',
    href: '/website-design',
  },
  {
    label: 'On-Grid, Off-Grid & Hybrid Solar Energy',
    href: '/solar-energy',
  },
] as const;

const WHY_ITEMS = [
  {
    title: 'Established in 2022',
    desc: 'Our team brings more than 10 years of field engineering experience across homes, schools, clinics, and commercial sites.',
  },
  {
    title: 'Based in Silchar',
    desc: 'Our Rangirkhari office supports projects in Silchar and surrounding areas during business hours, Monday to Saturday.',
  },
  {
    title: 'Documented installations',
    desc: 'We label cabling and record the completed setup so equipment is easier to manage and maintain.',
  },
  {
    title: 'More than 500 customers',
    desc: 'We have served residential, commercial, and institutional customers across the region.',
  },
] as const;

export default function AboutPage() {
  return (
    <main id="main-content">
      <JsonLd
        key="ld-0"
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            buildLocalBusinessNode(),
            buildWebsiteNode(),
            buildWebPageNode({
              url: `${SITE.url}/about`,
              name: 'About Nilakshith Enterprise | Silchar',
              description:
                'Learn about Nilakshith Enterprise, a Silchar-based team providing CCTV, networking, IT support, website and app development, and solar services.',
              type: 'AboutPage',
            }),
            buildBreadcrumbNode([
              { name: 'Home', url: `${SITE.url}/` },
              { name: 'About Us', url: `${SITE.url}/about` },
            ]),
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
                Technology services based in Silchar
              </h1>
            </Reveal>
            <Reveal variant="up" immediate delay={0.06}>
              <p className="ds-body" style={{ marginTop: '10px' }}>
                Established in 2022, Nilakshith Enterprise provides CCTV, networking, IT support,
                web and app development, and solar services from Rangirkhari.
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
                Local
              </div>
              <div className="ds-spec-caption">On-site support</div>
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
                  <div style={{ fontWeight: 700, color: 'var(--ink-950)' }}>Est. {SITE.foundingYear}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--ink-700)' }}>{SITE.address.locality}, {SITE.address.region}</div>
                </div>
                <span className="ds-spec-caption">GSTIN: {SITE.gstin}</span>
              </div>
            </div>

            <div>
              <span className="ds-spec-caption">ABOUT US</span>
              <h2 id="story-heading" className="ds-h2" style={{ marginTop: '8px' }}>
                About Nilakshith Enterprise
              </h2>
              <p className="ds-body" style={{ marginTop: '12px' }}>
                We started in 2022 and are based in Rangirkhari, Silchar. Our team brings more than
                10 years of field engineering experience and works across CCTV, networking, IT
                support, web and app development, and solar projects.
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
                    key={cap.href}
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
                    <Link href={cap.href} style={{ color: 'var(--ink-900)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>
                      {cap.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <p className="ds-body" style={{ marginTop: '8px', fontWeight: 700, color: 'var(--ink-950)' }}>
                Practical technology services, delivered by a local team.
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
            A local team, clear project scopes, and support after installation.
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
            Technology for homes and businesses
          </h2>
          <p className="ds-body" style={{ marginTop: '14px' }}>
            We help homes, businesses, and institutions choose, install, and maintain the technology
            they need—from CCTV and networks to websites, IT support, and solar systems.
          </p>
        </div>
      </section>

      <section className="ds-section ds-surface-paper" aria-labelledby="about-certs-heading">
        <div className="ds-container">
          <div className="ne-projects-head" style={{ marginBottom: '24px' }}>
            <div>
              <span className="ds-spec-caption">CREDENTIALS &amp; FIELD WORK</span>
              <h2 id="about-certs-heading" className="ds-h2" style={{ marginTop: '8px' }}>
                Credentials &amp; Project Work
              </h2>
            </div>
            <Button href="/certifications" variant="secondary" compact>
              All Certifications ({CERTIFICATES.length}) →
            </Button>
          </div>

          <CertificatesShowcase certificates={CERTIFICATES.slice(0, 3)} />

          <div style={{ marginTop: '40px' }}>
            <div className="ne-projects-head">
              <h3 className="ds-h3">Selected installations</h3>
              <Button href="/projects" variant="text" compact>
                View All Projects →
              </Button>
            </div>
            <div className="ne-projects-grid">
              {getFeaturedProjects(3).map((project) => (
                <div key={project.slug} className="ne-projects-grid__item">
                  <ProjectCard project={project} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="ds-section ds-surface-white" aria-labelledby="about-coverage-heading">
        <div className="ds-container">
          <div className="ne-about-split">
            <div>
              <span className="ds-spec-caption">WHERE WE WORK</span>
              <h2 id="about-coverage-heading" className="ds-h2" style={{ marginTop: '8px' }}>
                Service Area
              </h2>
              <p className="ds-body" style={{ marginTop: '10px', marginBottom: '20px' }}>
                {SITE.serviceArea}. Contact us to confirm on-site availability for your project.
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
                src={SITE.address.mapsServiceAreaEmbedUrl}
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
        subtitle="Contact our Silchar team to discuss CCTV, networking, website development, IT support, or solar services."
      />
    </main>
  );
}
