import fs from 'node:fs';
import path from 'node:path';
import Link from 'next/link';
import { BusinessHoursBadge } from './BusinessHoursBadge';
import { CookieConsent } from './CookieConsent';
import { Parallax } from './motion/Parallax';
import { Stagger } from './motion/Stagger';
import { ScrollToTop } from './ScrollToTop';
import { StripeBand } from './ui/StripeBand';
import { WhatsAppIcon } from './WhatsAppIcon';
import { hasProjects } from '@/content/projects';
import { SITE } from '@/content/site';

// DO NOT MODIFY: Refrens banner is frozen
const REFRENS_BANNER_PATH = path.join(
  process.cwd(),
  'src',
  'components',
  'footer',
  'refrens-banner.html'
);

// DO NOT MODIFY: Refrens banner is frozen
function getRefrensBannerHtml(): string {
  return fs.readFileSync(REFRENS_BANNER_PATH, 'utf8');
}

export function Footer() {
  // DO NOT MODIFY: Refrens banner is frozen
  const refrensBannerHtml = getRefrensBannerHtml();
  const showProjectsLink = hasProjects();

  return (
    <>
      <StripeBand variant="divider" />
      <footer className="ne-footer" role="contentinfo">
        <div className="ne-footer__container">
          <div className="ne-footer__grid">
            {/* Brand + Frozen Refrens Badge */}
            <div>
              <Parallax speed={10}>
                <div className="ne-footer__brand-title">Nilakshith Enterprise</div>
              </Parallax>
              <div className="ne-footer__brand-sub">IT | Security | Web | Solar</div>
              <p className="ne-footer__tagline">
                Providing network infrastructure, CCTV surveillance, website &amp; mobile app
                development, IT support, and solar energy solutions in Silchar and Barak Valley.
              </p>
              <p className="ne-footer__gst">GSTIN: 18AMXPD3978P1ZV</p>
              <div className="ne-footer__social">
                <a
                  href="https://wa.me/919706817032"
                  className="ne-footer__social-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  data-wa-cta="footer-social"
                >
                  <WhatsAppIcon size={16} />
                </a>
                <a
                  href="https://www.google.com/maps/place/NILAKSHITH+ENTERPRISE/@24.8025006,92.7847028,17z"
                  className="ne-footer__social-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Google Maps Location"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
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
                </a>
              </div>
              {/* DO NOT MODIFY: Refrens banner is frozen */}
              <div className="ne-footer__refrens-slot">
                <div
                  style={{ display: 'contents' }}
                  dangerouslySetInnerHTML={{ __html: refrensBannerHtml }}
                />
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <p className="ne-footer__heading">Quick Links</p>
              <Stagger stagger={0.07}>
                <ul className="ne-footer__list" role="list">
                  <li data-stagger-item="">
                    <Link href="/" className="ne-footer__link">
                      Home
                    </Link>
                  </li>
                  <li data-stagger-item="">
                    <Link href="/about" className="ne-footer__link">
                      About Us
                    </Link>
                  </li>
                  {showProjectsLink && (
                    <li data-stagger-item="">
                      <Link href="/projects" className="ne-footer__link">
                        Projects
                      </Link>
                    </li>
                  )}
                  <li data-stagger-item="">
                    <Link href="/blog" className="ne-footer__link">
                      Blog
                    </Link>
                  </li>
                  <li data-stagger-item="">
                    <Link href="/contact" className="ne-footer__link">
                      Contact Us
                    </Link>
                  </li>
                  <li data-stagger-item="">
                    <Link href="/search" className="ne-footer__link">
                      Search
                    </Link>
                  </li>
                  <li data-stagger-item="">
                    <a href="/sitemap.xml" className="ne-footer__link">
                      Sitemap
                    </a>
                  </li>
                </ul>
              </Stagger>
            </div>

            {/* Services */}
            <div>
              <p className="ne-footer__heading">Services</p>
              <Stagger stagger={0.07}>
                <ul className="ne-footer__list" role="list">
                  <li data-stagger-item="">
                    <Link href="/services" className="ne-footer__link">
                      All Services
                    </Link>
                  </li>
                  <li data-stagger-item="">
                    <Link href="/network-infrastructure" className="ne-footer__link">
                      Network Infrastructure
                    </Link>
                  </li>
                  <li data-stagger-item="">
                    <Link href="/cctv-security" className="ne-footer__link">
                      CCTV &amp; Security
                    </Link>
                  </li>
                  <li data-stagger-item="">
                    <Link href="/website-design" className="ne-footer__link">
                      Website Design
                    </Link>
                  </li>
                  <li data-stagger-item="">
                    <Link href="/mobile-app-development" className="ne-footer__link">
                      Mobile App Development
                    </Link>
                  </li>
                  <li data-stagger-item="">
                    <Link href="/it-support" className="ne-footer__link">
                      IT Support &amp; AMC
                    </Link>
                  </li>
                  <li data-stagger-item="">
                    <Link href="/solar-energy" className="ne-footer__link">
                      Solar Energy
                    </Link>
                  </li>
                </ul>
              </Stagger>
            </div>

            {/* Contact & Hours */}
            <div>
              <p className="ne-footer__heading">Contact &amp; Hours</p>
              <ul className="ne-footer__list" role="list">
                <li className="ne-footer__contact-item">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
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
                  <a href="tel:+919706817032" className="ne-footer__link">
                    +91 97068 17032
                  </a>
                </li>
                <li className="ne-footer__contact-item">
                  <WhatsAppIcon size={16} />
                  <a
                    href="https://wa.me/919706817032"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-wa-cta="footer-contact"
                    className="ne-footer__link"
                  >
                    WhatsApp us
                  </a>
                </li>
                <li className="ne-footer__contact-item">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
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
                  <a href="mailto:info@nilakshithenterprise.com" className="ne-footer__link">
                    info@nilakshithenterprise.com
                  </a>
                </li>
                <li className="ne-footer__contact-item">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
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
                  <a
                    href="https://maps.google.com/?q=Kathal+Road,+Rangirkhari,+Silchar,+Assam+788005"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ne-footer__link"
                  >
                    Kathal Road, Rangirkhari, Silchar, Assam 788005
                  </a>
                </li>
              </ul>

              <div className="ne-footer__meta-block">
                <p className="ne-footer__meta-label">Support &amp; Office Hours (IST)</p>
                <p className="ne-footer__meta-text">{SITE.hours.display}</p>
                <p className="ne-footer__meta-text">
                  {SITE.hours.emergencyDisplay} ({SITE.phoneDisplay})
                </p>
                <BusinessHoursBadge />
              </div>

              <div className="ne-footer__meta-block">
                <p className="ne-footer__meta-label">Service Areas</p>
                <p className="ne-footer__meta-text">{SITE.serviceArea}</p>
              </div>
            </div>
          </div>

          <div className="ne-footer__divider" />

          <div className="ne-footer__bottom">
            <p className="ne-footer__copyright">
              © 2026 Nilakshith Enterprise. All rights reserved. | Website Developed by{' '}
              <a
                href="https://bakhtiar-abid-laskar.github.io/bakhtiarabidlaskar.github.io/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Bakhtiar Abid
              </a>
            </p>
            <ul className="ne-footer__legal-links" role="list">
              <li>
                <Link href="/privacy" className="ne-footer__legal-link">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="ne-footer__legal-link">
                  Terms of Service
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  className="ne-footer__legal-link"
                  data-open-cookie-prefs
                >
                  Cookie Settings
                </button>
              </li>
              <li>
                <a href="/sitemap.xml" className="ne-footer__legal-link">
                  Sitemap
                </a>
              </li>
            </ul>
          </div>
        </div>
      </footer>

      <CookieConsent />
      <ScrollToTop />
    </>
  );
}
