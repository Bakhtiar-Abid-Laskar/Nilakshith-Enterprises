import fs from 'node:fs';
import path from 'node:path';
import Link from 'next/link';
import { BusinessHoursBadge } from './BusinessHoursBadge';
import { CookieConsent } from './CookieConsent';
import { ScrollToTop } from './ScrollToTop';
import { StickyMobileCta } from './StickyMobileCta';
import { WhatsAppFloat } from './WhatsAppFloat';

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

  return (
    <>
      <footer className="footer" role="contentinfo">
        <div className="footer__main">
          <div className="container">
            <div className="footer__grid">
              {/* Brand */}
              <div className="footer__brand">
                <div>
                  <span className="footer-logo-text">Nilakshith Enterprise</span>
                  <div className="footer-logo-sub">IT | Security | Web | Solar</div>
                </div>
                <p className="footer__tagline">
                  Providing network infrastructure, CCTV surveillance, website &amp; mobile app
                  development, IT support, and solar energy solutions in Silchar and Barak Valley.
                </p>
                <p className="footer__gst">GSTIN: 18AMXPD3978P1ZV</p>
                <div className="footer__social">
                  <a
                    href="https://wa.me/919706817032"
                    className="footer__social-link"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    data-wa-cta="footer-social"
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
                      <path d="M20.867 13.467A9 9 0 0 1 7.867 20L3 21l1-4.867A9 9 0 1 1 20.867 13.467Z" />
                      <path d="M8.667 10.933 10.2 9.4 9.8 8H8S7.6 10.533 10.533 13.467 16 16 16 16V14.2L14.6 13.8 13.067 15.333" />
                    </svg>
                  </a>
                  <a
                    href="https://www.google.com/maps/place/NILAKSHITH+ENTERPRISE/@24.8025006,92.7847028,17z"
                    className="footer__social-link"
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
                <div
                  style={{ display: 'contents' }}
                  dangerouslySetInnerHTML={{ __html: refrensBannerHtml }}
                />
              </div>

              {/* Quick Links */}
              <div>
                <p className="footer__heading">Quick Links</p>
                <ul className="footer__links" role="list">
                  <li>
                    <Link href="/">Home</Link>
                  </li>
                  <li>
                    <Link href="/about">About Us</Link>
                  </li>
                  <li>
                    <Link href="/blog">Blog</Link>
                  </li>
                  <li>
                    <Link href="/contact">Contact Us</Link>
                  </li>
                  <li>
                    <Link href="/search">Search</Link>
                  </li>
                  <li>
                    <a href="/sitemap.xml">Sitemap</a>
                  </li>
                </ul>
              </div>

              {/* Services */}
              <div>
                <p className="footer__heading">Services</p>
                <ul className="footer__links" role="list">
                  <li>
                    <Link href="/services">All Services</Link>
                  </li>
                  <li>
                    <Link href="/network-infrastructure">Network Infrastructure</Link>
                  </li>
                  <li>
                    <Link href="/cctv-security">CCTV &amp; Security</Link>
                  </li>
                  <li>
                    <Link href="/website-design">Website Design</Link>
                  </li>
                  <li>
                    <Link href="/mobile-app-development">Mobile App Development</Link>
                  </li>
                  <li>
                    <Link href="/it-support">IT Support &amp; AMC</Link>
                  </li>
                  <li>
                    <Link href="/solar-energy">Solar Energy</Link>
                  </li>
                </ul>
              </div>

              {/* Contact & Hours */}
              <div>
                <p className="footer__heading">Contact &amp; Hours</p>
                <ul className="footer__contact-list" role="list">
                  <li className="footer__contact-item">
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
                    <a href="tel:+919706817032">+91 97068 17032</a>
                  </li>
                  <li className="footer__contact-item">
                    <svg
                      viewBox="0 0 24 24"
                      width="16"
                      height="16"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984a9.96 9.96 0 0 0 1.333 4.965L2 22l5.233-1.371a9.944 9.944 0 0 0 4.773 1.216h.004c5.506 0 9.989-4.478 9.99-9.984A9.995 9.995 0 0 0 12.012 2zm5.793 13.593c-.319.897-1.558 1.637-2.146 1.745-.589.108-1.168.162-3.834-.912-3.41-1.376-5.607-4.85-5.777-5.077-.17-.228-1.357-1.802-1.357-3.437 0-1.636.852-2.438 1.157-2.775.305-.336.666-.42.887-.42h.638c.204 0 .476.006.697.528.221.522.756 1.834.821 1.971.066.137.108.297.017.476-.09.18-.135.297-.272.456-.137.159-.289.356-.413.476-.137.137-.282.287-.121.562.161.275.717 1.183 1.536 1.91.543.484.992.836 1.357 1.019.365.183.578.115.756-.09.178-.205.757-.88 1.012-1.222.256-.341.512-.284.862-.153.35.13.222.102 2.222 1.102.13.065.215.297.16.592z" />
                    </svg>
                    <a
                      href="https://wa.me/919706817032"
                      target="_blank"
                      rel="noopener noreferrer"
                      data-wa-cta="footer-contact"
                    >
                      WhatsApp us
                    </a>
                  </li>
                  <li className="footer__contact-item">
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
                    <a href="mailto:info@nilakshithenterprise.com">
                      info@nilakshithenterprise.com
                    </a>
                  </li>
                  <li className="footer__contact-item">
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
                    >
                      Kathal Road, Rangirkhari, Silchar, Assam 788005
                    </a>
                  </li>
                </ul>

                <div className="footer__areas">
                  <p className="footer__areas-label">Opening Hours (IST)</p>
                  <p className="footer__areas-text">Mon–Sat: 9:00 AM – 7:00 PM · Sun: Closed</p>
                  <BusinessHoursBadge />
                </div>

                <div className="footer__areas">
                  <p className="footer__areas-label">Service Areas</p>
                  <p className="footer__areas-text">Silchar (Barak Valley, Assam)</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer bottom bar */}
        <div className="footer__divider" />
        <div className="container">
          <div className="footer__bottom">
            <p className="footer__copyright">
              © 2026 Nilakshith Enterprise. All rights reserved. | Website Developed by{' '}
              <a
                href="https://bakhtiar-abid-laskar.github.io/bakhtiarabidlaskar.github.io/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Bakhtiar Abid
              </a>
            </p>
            <ul className="footer__bottom-links" role="list">
              <li>
                <Link href="/privacy">Privacy Policy</Link>
              </li>
              <li>
                <Link href="/terms">Terms of Service</Link>
              </li>
              <li>
                <button type="button" className="footer__cookie-btn" data-open-cookie-prefs>
                  Cookie Settings
                </button>
              </li>
              <li>
                <a href="/sitemap.xml">Sitemap</a>
              </li>
            </ul>
          </div>
        </div>
      </footer>

      <CookieConsent />
      <StickyMobileCta />
      <WhatsAppFloat />
      <ScrollToTop />
    </>
  );
}
