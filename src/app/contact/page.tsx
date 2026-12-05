import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/lib/jsonld';
import { ConsentIframe } from '@/components/ConsentIframe';
import { EnquiryForm } from '@/components/EnquiryForm';
import { SITE } from '@/content/site';

export const metadata: Metadata = {
  title: "Contact Nilakshith Enterprise — IT, CCTV, Web & Solar Silchar",
  description: "Contact Nilakshith Enterprise in Rangirkhari, Silchar for network infrastructure, CCTV, website design, IT support, or solar energy. Call +91 97068 17032.",
  alternates: { canonical: "https://www.nilakshithenterprise.com/contact" },

  openGraph: {
    type: 'website',
    title: "Contact Nilakshith Enterprise — Silchar, Assam",
    description: "Contact Nilakshith Enterprise for Network Infrastructure, CCTV & Security, Website Design, IT Support & Solar Energy in Barak Valley.",
    url: "https://www.nilakshithenterprise.com/contact",
    siteName: 'Nilakshith Enterprise',
    locale: 'en_IN',
  },
};

export default function ContactPage() {
  return (
    <main id="main-content">
      <JsonLd key="ld-0" data={{"@context":"https://schema.org","@type":"LocalBusiness","name":"Nilakshith Enterprise","description":"Network infrastructure, CCTV & security surveillance, website design & development, IT support, and solar energy solutions in Barak Valley and Assam.","url":"https://www.nilakshithenterprise.com","telephone":"+919706817032","email":"info@nilakshithenterprise.com","address":{"@type":"PostalAddress","streetAddress":"Kathal Road, Near Maharishi Vidyamandir, Rangirkhari","addressLocality":"Silchar","addressRegion":"Assam","postalCode":"788005","addressCountry":"IN"},"geo":{"@type":"GeoCoordinates","latitude":24.8025006,"longitude":92.7847028},"areaServed":[{"@type":"AdministrativeArea","name":"Silchar"},{"@type":"AdministrativeArea","name":"Barak Valley"},{"@type":"AdministrativeArea","name":"Assam"}],"serviceType":["Network Infrastructure & IT Solutions","CCTV & Security Surveillance Solutions","Website Design & Development","Mobile App Development","IT Support & Technical Services","Solar Energy Solutions"],"openingHoursSpecification":[{"@type":"OpeningHoursSpecification","dayOfWeek":["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],"opens":"09:00","closes":"19:00"}]}} />
      
    <section className="page-hero">
      <div className="container">
        <div className="page-hero__inner">
          <nav aria-label="Breadcrumb" className="breadcrumb">
            <Link href="/">Home</Link> <span aria-hidden="true">/</span> <span aria-current="page">Contact</span>
          </nav>
          <span className="eyebrow animate-load hero-eyebrow-fade-up">Contact Us</span>
          <h1 className="animate-load hero-title-line1-fade-up">Get IT, Security, Web &amp; Solar Support in Barak Valley</h1>
          <p className="animate-load hero-subtext-fade-in">
            Get in touch with Nilakshith Enterprise today for network infrastructure, CCTV camera installation, website design &amp; development, IT support &amp; AMC, and solar energy solutions in Silchar and Cachar.
          </p>
        </div>
      </div>
    </section>

    
    <section className="section contact" aria-labelledby="contact-main-heading">
      <div className="container">
        <div className="contact-grid">
          
          <div data-animate="fade-right">
            <h2 id="contact-main-heading" style={{ color: 'var(--color-text-primary)', marginBottom: 'var(--space-4)', fontSize: 'var(--text-xl)', fontWeight: '700' }}>Send an Enquiry</h2>
            
            <div className="enquiry-card animate-load" data-animate="fade-right">
              <EnquiryForm />
            </div>
          </div>

          
          <div className="contact-info-card" data-animate="fade-left" data-animate-delay="160">
            <h3>Contact Information</h3>
            <p style={{ fontSize: 'var(--text-sm)', marginBottom: 'var(--space-2)', color: 'var(--color-text-secondary)' }}>Reach us through any of the channels below. Our team is available Mon–Sat, 9 AM to 7 PM.</p>

            <div className="contact-rows-list">
              
              <div className="contact-row-item">
                <div className="contact-row-item__icon-box">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                </div>
                <div className="contact-row-item__content">
                  <span className="contact-row-item__label">Phone</span>
                  <span className="contact-row-item__value"><a href="tel:+919706817032">+91 97068 17032</a></span>
                </div>
              </div>

              
              <div className="contact-row-item">
                <div className="contact-row-item__icon-box whatsapp-box">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984a9.96 9.96 0 0 0 1.333 4.965L2 22l5.233-1.371a9.944 9.944 0 0 0 4.773 1.216h.004c5.506 0 9.989-4.478 9.99-9.984A9.995 9.995 0 0 0 12.012 2zm5.793 13.593c-.319.897-1.558 1.637-2.146 1.745-.589.108-1.168.162-3.834-.912-3.41-1.376-5.607-4.85-5.777-5.077-.17-.228-1.357-1.802-1.357-3.437 0-1.636.852-2.438 1.157-2.775.305-.336.666-.42.887-.42h.638c.204 0 .476.006.697.528.221.522.756 1.834.821 1.971.066.137.108.297.017.476-.09.18-.135.297-.272.456-.137.159-.289.356-.413.476-.137.137-.282.287-.121.562.161.275.717 1.183 1.536 1.91.543.484.992.836 1.357 1.019.365.183.578.115.756-.09.178-.205.757-.88 1.012-1.222.256-.341.512-.284.862-.153.35.13.222.102 2.222 1.102.13.065.215.297.16.592z"/></svg>
                </div>
                <div className="contact-row-item__content">
                  <span className="contact-row-item__label">WhatsApp (fastest response)</span>
                  <span className="contact-row-item__value">
                    <a href="https://wa.me/919706817032?text=Hi%2C%20I%20would%20like%20to%20enquire%20about%20your%20services." target="_blank" rel="noopener noreferrer" data-wa-cta="contact-page-sidebar">+91 97068 17032</a>
                  </span>
                </div>
              </div>

              
              <div className="contact-row-item">
                <div className="contact-row-item__icon-box">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
                </div>
                <div className="contact-row-item__content">
                  <span className="contact-row-item__label">Email</span>
                  <span className="contact-row-item__value"><a href="mailto:info@nilakshithenterprise.com">info@nilakshithenterprise.com</a></span>
                </div>
              </div>

              
              <div className="contact-row-item">
                <div className="contact-row-item__icon-box">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                </div>
                <div className="contact-row-item__content">
                  <span className="contact-row-item__label">Office Address</span>
                  <span className="contact-row-item__value">
                    <a href="https://www.google.com/maps/place/NILAKSHITH+ENTERPRISE/@24.8025006,92.7847028,17z" target="_blank" rel="noopener noreferrer">
                      Kathal Road, Near Maharishi Vidyamandir, Rangirkhari, Silchar, Assam 788005
                    </a>
                  </span>
                </div>
              </div>

              
              <div className="contact-row-item">
                <div className="contact-row-item__icon-box">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                </div>
                <div className="contact-row-item__content">
                  <span className="contact-row-item__label">Business Hours (IST)</span>
                  <span className="contact-row-item__value">Mon – Sat: 9:00 AM – 7:00 PM · Sun: Closed</span><span className="footer__hours-status" data-business-status aria-live="polite"></span>
                </div>
              </div>
            </div>

            
            <a href="https://wa.me/919706817032?text=Hi%2C%20I%20would%20like%20to%20enquire%20about%20your%20services."
               className="btn btn--whatsapp btn--full contact-card__wa-cta"
               target="_blank" rel="noopener noreferrer"
               data-wa-cta="contact-page-main">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" style={{ marginRight: '8px' }} aria-hidden="true"><path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984a9.96 9.96 0 0 0 1.333 4.965L2 22l5.233-1.371a9.944 9.944 0 0 0 4.773 1.216h.004c5.506 0 9.989-4.478 9.99-9.984A9.995 9.995 0 0 0 12.012 2zm5.793 13.593c-.319.897-1.558 1.637-2.146 1.745-.589.108-1.168.162-3.834-.912-3.41-1.376-5.607-4.85-5.777-5.077-.17-.228-1.357-1.802-1.357-3.437 0-1.636.852-2.438 1.157-2.775.305-.336.666-.42.887-.42h.638c.204 0 .476.006.697.528.221.522.756 1.834.821 1.971.066.137.108.297.017.476-.09.18-.135.297-.272.456-.137.159-.289.356-.413.476-.137.137-.282.287-.121.562.161.275.717 1.183 1.536 1.91.543.484.992.836 1.357 1.019.365.183.578.115.756-.09.178-.205.757-.88 1.012-1.222.256-.341.512-.284.862-.153.35.13.222.102 2.222 1.102.13.065.215.297.16.592z"/></svg>
              Chat Instantly on WhatsApp
            </a>

            
            <a href="https://www.google.com/maps/place/NILAKSHITH+ENTERPRISE/@24.8025006,92.7847028,17z"
               target="_blank" rel="noopener noreferrer"
               className="btn btn--outline btn--full">
              View on Google Maps
            </a>

            
            <div style={{ background: 'var(--color-bg-page)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-4)' }}>
              <p className="logo-tagline" style={{ marginBottom: 'var(--space-2)' }}>SERVICE AREAS</p>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>Silchar · Cachar (Barak Valley, Assam)</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    
    <section className="section section--surface" aria-label="Map location">
      <div className="container">
        <div data-animate="fade-up">
          <ConsentIframe
            src={SITE.address.mapsEmbedUrl}
            title="Nilakshith Enterprise Office Location Map"
            facadeImage="/assets/img/map_placeholder.webp"
            facadeAlt="Nilakshith Enterprise location map"
            height="380px"
            style={{ borderRadius: 'var(--radius-xl)' }}
          />
        </div>
      </div>
    </section>

    
    <section className="section" aria-labelledby="quick-links-heading">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow" data-animate="fade-in">Explore Our Services</span>
          <h2 id="quick-links-heading" data-animate="fade-up" data-animate-delay="80">What Can We Help You With?</h2>
        </div>
        <div className="services-grid">
          <article className="service-card" data-animate="fade-up">
            <h3 className="service-card__title">Network Infrastructure &amp; IT Solutions</h3>
            <p className="service-card__desc">LAN/WAN design, structured cabling, fiber splicing, firewall &amp; wireless networking.</p>
            <Link href="/network-infrastructure" className="service-card__link">Learn More <i>→</i></Link>
          </article>
          <article className="service-card" data-animate="fade-up" data-animate-delay="80">
            <h3 className="service-card__title">CCTV &amp; Security Surveillance</h3>
            <p className="service-card__desc">IP &amp; HD camera installation, NVR/DVR setup, remote viewing, access control, and AMC.</p>
            <Link href="/cctv-security" className="service-card__link">Learn More <i>→</i></Link>
          </article>
          <article className="service-card" data-animate="fade-up" data-animate-delay="160">
            <h3 className="service-card__title">Website Design &amp; Development</h3>
            <p className="service-card__desc">Business, corporate, e-commerce, WordPress websites, domain/hosting &amp; speed optimization.</p>
            <Link href="/website-design" className="service-card__link">Learn More <i>→</i></Link>
          </article>
          <article className="service-card" data-animate="fade-up" data-animate-delay="200">
            <h3 className="service-card__title">Mobile App Development</h3>
            <p className="service-card__desc">Android, iOS &amp; cross-platform apps, UI/UX design, API integration, and maintenance.</p>
            <Link href="/mobile-app-development" className="service-card__link">Learn More <i>→</i></Link>
          </article>
          <article className="service-card" data-animate="fade-up" data-animate-delay="240">
            <h3 className="service-card__title">IT Support &amp; Technical Services</h3>
            <p className="service-card__desc">Office IT setup, hardware troubleshooting, network monitoring, and IT AMC contracts.</p>
            <Link href="/it-support" className="service-card__link">Learn More <i>→</i></Link>
          </article>
          <article className="service-card" data-animate="fade-up" data-animate-delay="320">
            <h3 className="service-card__title">Solar Energy Solutions</h3>
            <p className="service-card__desc">On-grid, off-grid &amp; hybrid solar systems, solar water pumps, and solar street lighting.</p>
            <Link href="/solar-energy" className="service-card__link">Learn More <i>→</i></Link>
          </article>
        </div>
      </div>
    </section>
    </main>
  );
}
