import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/lib/jsonld';
import { ConsentIframe } from '@/components/ConsentIframe';

export const metadata: Metadata = {
  title: "About Nilakshith Enterprise — IT, CCTV, Web & Solar Silchar",
  description: "Learn about Nilakshith Enterprise in Silchar, Assam — delivering network infrastructure, CCTV surveillance, website design, IT support, and solar energy solutions.",
  alternates: { canonical: "https://www.nilakshithenterprise.com/about" },

  openGraph: {
    type: 'website',
    title: "About Nilakshith Enterprise — Barak Valley's Tech & Solar Team",
    description: "Barak Valley’s trusted IT, CCTV, website design, and solar energy partner. Serving Silchar and Cachar with local engineers.",
    url: "https://www.nilakshithenterprise.com/about",
    siteName: 'Nilakshith Enterprise',
    locale: 'en_IN',
  },
};

export default function AboutPage() {
  return (
    <main id="main-content">
      <JsonLd key="ld-0" data={{"@context":"https://schema.org","@type":"LocalBusiness","name":"Nilakshith Enterprise","description":"Network infrastructure, CCTV & security surveillance, website design & development, IT support, and solar energy solutions in Barak Valley and Assam.","url":"https://www.nilakshithenterprise.com","telephone":"+919706817032","email":"info@nilakshithenterprise.com","address":{"@type":"PostalAddress","streetAddress":"Kathal Road, Near Maharishi Vidyamandir, Rangirkhari","addressLocality":"Silchar","addressRegion":"Assam","postalCode":"788005","addressCountry":"IN"},"geo":{"@type":"GeoCoordinates","latitude":24.8025006,"longitude":92.7847028},"areaServed":[{"@type":"AdministrativeArea","name":"Silchar"},{"@type":"AdministrativeArea","name":"Barak Valley"},{"@type":"AdministrativeArea","name":"Assam"}],"serviceType":["Network Infrastructure & IT Solutions","CCTV & Security Surveillance Solutions","Website Design & Development","Mobile App Development","IT Support & Technical Services","Solar Energy Solutions"],"openingHoursSpecification":[{"@type":"OpeningHoursSpecification","dayOfWeek":["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],"opens":"09:00","closes":"19:00"}]}} />
      
    <section className="page-hero">
      <div className="container">
        <div className="page-hero__inner">
          <nav aria-label="Breadcrumb" className="breadcrumb">
            <Link href="/">Home</Link> <span aria-hidden="true">/</span> <span aria-current="page">About Us</span>
          </nav>
          <span className="eyebrow animate-load hero-eyebrow-fade-up">About Us</span>
          <h1 className="animate-load hero-title-line1-fade-up">IT, Security, Web &amp; Solar Solutions for Silchar</h1>
          <p className="animate-load hero-subtext-fade-in">Nilakshith Enterprise delivers network infrastructure, CCTV &amp; security surveillance, website design &amp; development, IT support &amp; AMC, and solar energy solutions to homes and businesses across Barak Valley.</p>
        </div>
      </div>
    </section>

    
    <section className="stats-banner" aria-label="Company statistics">
      <div className="container">
        <div className="stats-grid">
          <div className="stat-item" data-animate="fade-up">
            <div className="stat-item__number" >500+</div>
            <div className="stat-item__label">Active Customers</div>
          </div>
          <div className="stat-item" data-animate="fade-up" data-animate-delay="100">
            <div className="stat-item__number" data-count-up="10" data-suffix="+">0+</div>
            <div className="stat-item__label">Years Experience</div>
          </div>
          <div className="stat-item" data-animate="fade-up" data-animate-delay="200">
            <div className="stat-item__number">6</div>
            <div className="stat-item__label">Core Services</div>
          </div>
          <div className="stat-item" data-animate="fade-up" data-animate-delay="300">
            <div className="stat-item__number">24/7</div>
            <div className="stat-item__label">Support Response</div>
          </div>
        </div>
      </div>
    </section>

    
    <section className="section" aria-labelledby="story-heading">
      <div className="container">
        <div className="about-map-split">
          <div className="service-area-card" data-animate="fade-right">
            
            <div style={{ backgroundColor: '#FFFFFF', padding: 'var(--space-4)', borderRadius: 'var(--radius-lg)', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--color-border)', overflow: 'hidden' }}>
              <picture>
                <source srcSet="assets/img/LOGO.webp" type="image/webp" />
                <img src="/assets/img/LOGO.webp" width="600" height="400" loading="lazy" alt="Nilakshith Enterprise - IT, CCTV, Website Design, and Solar Energy Solutions in Silchar, Assam" style={{ maxWidth: '100%', height: 'auto', borderRadius: 'var(--radius-md)' }} />
              </picture>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', borderTop: '1px solid var(--color-border)', paddingTop: 'var(--space-4)' }}>
              <div className="contact-row-item__icon-box">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
              </div>
              <div>
                <div style={{ fontSize: '15px', fontWeight: '700', color: 'var(--color-text-primary)' }}>Est. 2022</div>
                <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>Silchar, Assam</div>
              </div>
            </div>
          </div>
          
          <div className="about-column" data-animate="fade-left" data-animate-delay="160">
            <span className="eyebrow">About Us</span>
            <h2 id="story-heading">About Nilakshith Enterprise</h2>
            
            <p>Nilakshith Enterprise is an IT, security surveillance, web engineering, and solar energy solutions company dedicated to delivering dependable technology infrastructure and technical support for homes, businesses, educational institutions, and corporate organizations.</p>
            
            <p>With 10+ years of hands-on experience in networking and technical systems, we specialize in building stable, secure, and scalable infrastructure across Silchar and Barak Valley.</p>
            
            <p>We provide complete deployment, configuration, troubleshooting, maintenance, and support across five core areas:</p>
            
            <ul className="feature-list" style={{ marginBlock: 'var(--space-4)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 'var(--space-2)', listStyle: 'none', paddingLeft: '0' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-brand)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
                LAN/WAN &amp; Enterprise Network Setup
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-brand)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
                Enterprise Network Solutions
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-brand)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
                L2 &amp; L3 Network Support
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-brand)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
                Router &amp; Switch Configuration
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-brand)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
                VLAN, Routing &amp; Network Optimization
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-brand)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
                CCTV Network Integration
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-brand)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
                Wireless Network Deployment
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-brand)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
                Fiber Optic Installation &amp; Splicing
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-brand)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
                Network Monitoring &amp; Maintenance
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-brand)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
                AMC &amp; Technical Support Services
              </li>
            </ul>
            
            <p>At Nilakshith Enterprise, networking is not just our profession—it is our passion. We understand that every minute of downtime impacts productivity, business operations, and customer experience. That is why we focus on proactive support, rapid troubleshooting, and dependable service delivery.</p>
            
            <p>Our mission is simple: to deliver reliable network infrastructure, security surveillance, modern websites, responsive IT support, and clean solar energy backed by local expertise and customer-first support.</p>
            
            <p>Whether you require structured office cabling, CCTV cameras, a business website, ongoing IT AMC, or a solar installation, Nilakshith Enterprise is committed to delivering solutions that are secure, efficient, and future-ready.</p>
            
            <p style={{ marginBlock: 'var(--space-4)' }}><strong>Strong Network. Strong Support. Strong Relationships.</strong></p>
            
            <div className="trust-badges-row" style={{ marginTop: 'var(--space-6)' }}>
              <span className="trust-pill">Certified Installations</span>
              <span className="trust-pill">Licensed Operator</span>
              <span className="trust-pill">Local &amp; Community-First</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    
    <section className="section section--surface" aria-labelledby="why-about-heading">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow" data-animate="fade-in">Why Choose Us</span>
          <h2 id="why-about-heading" data-animate="fade-up" data-animate-delay="100">Why Nilakshith Enterprise?</h2>
          <p data-animate="fade-up" data-animate-delay="200">Specific, verifiable reasons why hundreds of homes and businesses trust us every day.</p>
        </div>
        
        <div className="services-grid">
          <article className="service-card" data-animate="fade-up" data-animate-delay="100">
            <div className="service-card__icon-wrap">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="7"/><path d="M8.21 13.89 7 23l5-3 5 3-1.21-9.12"/></svg>
            </div>
            <h3 className="service-card__title">10+ Years in Assam</h3>
            <p className="service-card__desc">Over a decade of hands-on experience installing and maintaining network, security, and technical infrastructure across Barak Valley and nearby districts.</p>
          </article>
          
          <article className="service-card" data-animate="fade-up" data-animate-delay="200">
            <div className="service-card__icon-wrap">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l3 3"/><path d="m19 16-4 4h5l-1 3"/></svg>
            </div>
            <h3 className="service-card__title">Same-Day Support Response</h3>
            <p className="service-card__desc">When your network is down, every hour counts. We respond to support calls the same day — no waiting until the next business day.</p>
          </article>
          
          <article className="service-card" data-animate="fade-up" data-animate-delay="300">
            <div className="service-card__icon-wrap">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
            </div>
            <h3 className="service-card__title">Certified Installations</h3>
            <p className="service-card__desc">Our engineers are trained and certified, working with leading hardware brands to ensure your network is built to last and to spec.</p>
          </article>
          
          <article className="service-card" data-animate="fade-up" data-animate-delay="400">
            <div className="service-card__icon-wrap">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
            </div>
            <h3 className="service-card__title">Local Presence in Barak Valley</h3>
            <p className="service-card__desc">We&apos;re based here in Barak Valley — not a distant call centre. On-site visits, local knowledge, and community-first service set us apart.</p>
          </article>
          
          <article className="service-card" data-animate="fade-up" data-animate-delay="500">
            <div className="service-card__icon-wrap">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            </div>
            <h3 className="service-card__title">500+ Active Customers</h3>
            <p className="service-card__desc">Homes, schools, offices, and institutions across Assam rely on our network every day. Their continued trust is our best credential.</p>
          </article>
          
          <article className="service-card" data-animate="fade-up" data-animate-delay="600">
            <div className="service-card__icon-wrap">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="2" width="12" height="12" rx="2" ry="2"/><rect x="10" y="10" width="12" height="12" rx="2" ry="2"/></svg>
            </div>
            <h3 className="service-card__title">All Six Services Under One Team</h3>
            <p className="service-card__desc">Network infrastructure, CCTV surveillance, website &amp; mobile app development, IT support, and solar energy — managed by one local team.</p>
          </article>
        </div>
      </div>
    </section>

    
    <section className="section" aria-labelledby="mission-heading">
      <div className="container" style={{ maxWidth: '800px' }}>
        <div className="section-header">
          <span className="eyebrow" data-animate="fade-in">Our Mission</span>
          <h2 id="mission-heading" data-animate="fade-up" data-animate-delay="80">Securing &amp; Connecting Your World</h2>
        </div>
        <div data-animate="fade-up" data-animate-delay="160" style={{ textAlign: 'center' }}>
          <p style={{ fontSize: 'var(--text-lg)', color: 'var(--color-text-secondary)', lineHeight: '1.8', marginBottom: 'var(--space-6)' }}>
            Our mission is to bring dependable network infrastructure, security surveillance, web solutions, IT support, and solar energy within reach of every home and business in Barak Valley — delivered with the reliability, speed, and personal care that only a truly local team can provide.
          </p>
          <blockquote style={{ borderLeft: '4px solid var(--color-brand)', paddingLeft: 'var(--space-6)', textAlign: 'left', background: 'var(--color-bg-surface)', borderRadius: '0 var(--radius-lg) var(--radius-lg) 0', padding: 'var(--space-5)', margin: '0' }}>
            <p style={{ fontFamily: 'inherit', fontSize: '1.2rem', fontWeight: '700', color: 'var(--color-text-primary)', fontStyle: 'italic', marginBottom: 'var(--space-2)', lineHeight: '1.5' }}>
              &quot;We exist to make enterprise-grade technology accessible, affordable, and dependable — for everyone in Assam.&quot;
            </p>
            <cite style={{ fontSize: 'var(--text-sm)', color: 'var(--color-brand)', fontStyle: 'normal', fontWeight: '600' }}>— Nilakshith Enterprise Team</cite>
          </blockquote>
        </div>
      </div>
    </section>

    
    <section className="section section--surface" aria-labelledby="about-coverage-heading">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow" data-animate="fade-in">Where We Work</span>
          <h2 id="about-coverage-heading" data-animate="fade-up" data-animate-delay="80">Service Area</h2>
          <p data-animate="fade-up" data-animate-delay="160">We serve Silchar and all districts of Barak Valley, with on-site visits and fast response times.</p>
        </div>
        <div className="about-map-split">
          <div className="service-area-card" data-animate="fade-right" style={{ padding: '0', overflow: 'hidden', minHeight: '300px', display: 'flex', flexDirection: 'column' }}>
            <ConsentIframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d350000!2d92.54!3d24.80!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x374e4bf68d1d8b05%3A0xfc15cedc07960658!2sNILAKSHITH%20ENTERPRISE!5e0!3m2!1sen!2sin!4v1718500000000"
              title="Nilakshith Enterprise Service Area Map"
              height="300px"
              style={{ flexGrow: 1 }}
            />
          </div>
          
          <div className="about-column" data-animate="fade-left" data-animate-delay="160">
            <h3 style={{ color: 'var(--color-text-primary)', marginBottom: 'var(--space-2)' }}>Where We Operate</h3>
            <div className="zones-list" style={{ marginBottom: 'var(--space-4)' }}>
              <span className="zone-item">Silchar (headquarters)</span>
              <span className="zone-item">Rangirkhari & surrounding areas</span>
              <span className="zone-item">Cachar district</span>
              <span className="zone-item expanding">Expanding — enquire for your area</span>
            </div>
            <Link href="/contact" className="btn btn--primary">
              Get in Touch
            </Link>
          </div>
        </div>
      </div>
    </section>

    
    <section className="section">
      <div className="container">
        <div className="cta-banner" data-animate="fade-up">
          <span className="eyebrow">Work With Us</span>
          <h2>Ready to Get Started?</h2>
          <p>Contact us today to discuss your network infrastructure, CCTV, website, IT support, or solar needs. We&apos;ll get back to you the same day.</p>
          <div className="cta-banner__btns">
            <Link href="/contact" className="btn btn--primary"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '8px' }} aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg> Contact Us</Link>
            <a href="https://wa.me/919706817032?text=Hi%2C%20I%20would%20like%20to%20know%20more%20about%20Nilakshith%20Enterprise." className="btn btn--whatsapp" target="_blank" rel="noopener noreferrer" data-wa-cta="about-cta"><svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" style={{ marginRight: '8px' }} aria-hidden="true"><path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984a9.96 9.96 0 0 0 1.333 4.965L2 22l5.233-1.371a9.944 9.944 0 0 0 4.773 1.216h.004c5.506 0 9.989-4.478 9.99-9.984A9.995 9.995 0 0 0 12.012 2zm5.793 13.593c-.319.897-1.558 1.637-2.146 1.745-.589.108-1.168.162-3.834-.912-3.41-1.376-5.607-4.85-5.777-5.077-.17-.228-1.357-1.802-1.357-3.437 0-1.636.852-2.438 1.157-2.775.305-.336.666-.42.887-.42h.638c.204 0 .476.006.697.528.221.522.756 1.834.821 1.971.066.137.108.297.017.476-.09.18-.135.297-.272.456-.137.159-.289.356-.413.476-.137.137-.282.287-.121.562.161.275.717 1.183 1.536 1.91.543.484.992.836 1.357 1.019.365.183.578.115.756-.09.178-.205.757-.88 1.012-1.222.256-.341.512-.284.862-.153.35.13.222.102 2.222 1.102.13.065.215.297.16.592z"/></svg> WhatsApp Us</a>
          </div>
        </div>
      </div>
    </section>
    </main>
  );
}
