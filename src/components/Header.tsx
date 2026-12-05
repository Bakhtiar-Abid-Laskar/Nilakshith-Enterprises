'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { WhatsAppIcon } from './WhatsAppIcon';

const SERVICE_LINKS = [
  { href: '/services', label: 'All Services (Overview)', isHub: true },
  { href: '/network-infrastructure', label: 'Network Infrastructure & IT Solutions' },
  { href: '/cctv-security', label: 'CCTV & Security Surveillance Solutions' },
  { href: '/website-design', label: 'Website Design & Development' },
  { href: '/mobile-app-development', label: 'Mobile App Development' },
  { href: '/it-support', label: 'IT Support & Technical Services' },
  { href: '/solar-energy', label: 'Solar Energy Solutions' },
] as const;

const WA_URL =
  'https://wa.me/919706817032?text=Hi%2C%20I%20would%20like%20to%20enquire%20about%20your%20services.';

export function Header() {
  const pathname = usePathname() || '/';
  const [scrolled, setScrolled] = useState(false);
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const menuOpen = openForPath === pathname;
  const setMenuOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    setOpenForPath((prevPath) => {
      const prevOpen = prevPath === pathname;
      const resolved = typeof next === 'function' ? next(prevOpen) : next;
      return resolved ? pathname : null;
    });
  };
  const overlayRef = useRef<HTMLDivElement>(null);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';
    const overlay = overlayRef.current;
    const focusable = overlay
      ? Array.from(
          overlay.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        )
      : [];

    if (focusable.length > 0) {
      focusable[0].focus();
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenForPath(null);
        toggleBtnRef.current?.focus();
        return;
      }
      if (e.key === 'Tab' && focusable.length > 0) {
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const isServicesActive = SERVICE_LINKS.some((s) => isActive(s.href));

  return (
    <header>
      <nav
        className={`navbar animate-load header-slide-down${scrolled ? ' navbar--scrolled' : ''}`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="navbar__inner">
          <Link href="/" className="navbar__logo" aria-label="Nilakshith Enterprise — home">
            <picture>
              <source srcSet="/assets/img/logo_trans_136.webp" type="image/webp" />
              <img
                src="/assets/img/logo_trans_136.webp"
                alt="Nilakshith Enterprise logo"
                className="navbar__logo-img"
                width={68}
                height={68}
                fetchPriority="high"
                decoding="async"
              />
            </picture>
            <div>
              <div>
                <span className="logo-name">Nilakshith</span>{' '}
                <span className="logo-suffix">Enterprise</span>
              </div>
              <div className="logo-tagline">IT | Security | Web | Solar</div>
            </div>
          </Link>

          <ul className="nav-menu" role="list">
            <li className="nav-menu__item">
              <Link
                href="/"
                className={`nav-menu__link${isActive('/') ? ' active' : ''}`}
                aria-current={isActive('/') ? 'page' : undefined}
              >
                Home
              </Link>
            </li>

            <li
              className={`nav-menu__item nav-menu__item--dropdown${dropdownOpen ? ' is-open' : ''}`}
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                type="button"
                className={`nav-menu__link nav-menu__dropdown-trigger${isServicesActive ? ' active' : ''}`}
                aria-expanded={dropdownOpen}
                aria-haspopup="true"
                onClick={() => setDropdownOpen((prev) => !prev)}
              >
                Services
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
              <ul className="nav-dropdown" role="menu">
                {SERVICE_LINKS.map((item) => (
                  <li key={item.href} role="none">
                    <Link
                      href={item.href}
                      role="menuitem"
                      className={`nav-dropdown__link${'isHub' in item && item.isHub ? ' nav-dropdown__link--hub' : ''}${isActive(item.href) ? ' active' : ''}`}
                      onClick={() => setDropdownOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>

            <li className="nav-menu__item">
              <Link
                href="/blog"
                className={`nav-menu__link${isActive('/blog') ? ' active' : ''}`}
                aria-current={isActive('/blog') ? 'page' : undefined}
              >
                Blog
              </Link>
            </li>
            <li className="nav-menu__item">
              <Link
                href="/about"
                className={`nav-menu__link${isActive('/about') ? ' active' : ''}`}
                aria-current={isActive('/about') ? 'page' : undefined}
              >
                About
              </Link>
            </li>
            <li className="nav-menu__item">
              <Link
                href="/contact"
                className={`nav-menu__link${isActive('/contact') ? ' active' : ''}`}
                aria-current={isActive('/contact') ? 'page' : undefined}
              >
                Contact
              </Link>
            </li>
          </ul>

          <div className="navbar__actions">
            <Link
              href="/search"
              className="navbar__search-link"
              aria-label="Search website"
              title="Search website"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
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
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </Link>
            <a
              href={WA_URL}
              className="navbar__cta-btn desktop-only"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              data-wa-cta="navbar"
            >
              <WhatsAppIcon size={17} />
              WhatsApp
            </a>
          </div>

          <button
            ref={toggleBtnRef}
            type="button"
            className={`nav-toggle${menuOpen ? ' open' : ''}`}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="nav-toggle__bar" />
            <span className="nav-toggle__bar" />
            <span className="nav-toggle__bar" />
          </button>
        </div>
      </nav>

      <div
        ref={overlayRef}
        className={`nav-overlay${menuOpen ? ' open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
        onClick={(e) => {
          if (e.target === overlayRef.current) setMenuOpen(false);
        }}
      >
        <div className="nav-drawer">
          <Link
            href="/"
            className={`nav-drawer__link${isActive('/') ? ' active' : ''}`}
            aria-current={isActive('/') ? 'page' : undefined}
            onClick={() => setMenuOpen(false)}
          >
            Home
          </Link>

          <div className="nav-drawer__group">
            <Link
              href="/services"
              className={`nav-drawer__link${isActive('/services') ? ' active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              Services
            </Link>
            {SERVICE_LINKS.filter((s) => !('isHub' in s)).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-drawer__sublink${isActive(item.href) ? ' active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <Link
            href="/blog"
            className={`nav-drawer__link${isActive('/blog') ? ' active' : ''}`}
            aria-current={isActive('/blog') ? 'page' : undefined}
            onClick={() => setMenuOpen(false)}
          >
            Blog
          </Link>
          <Link
            href="/about"
            className={`nav-drawer__link${isActive('/about') ? ' active' : ''}`}
            aria-current={isActive('/about') ? 'page' : undefined}
            onClick={() => setMenuOpen(false)}
          >
            About
          </Link>
          <Link
            href="/contact"
            className={`nav-drawer__link${isActive('/contact') ? ' active' : ''}`}
            aria-current={isActive('/contact') ? 'page' : undefined}
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </Link>
          <Link
            href="/search"
            className={`nav-drawer__link${isActive('/search') ? ' active' : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            Search
          </Link>
          <a
            href={WA_URL}
            className="btn btn--whatsapp btn--full nav-drawer__wa-btn"
            target="_blank"
            rel="noopener noreferrer"
            data-wa-cta="mobile-overlay"
          >
            <span style={{ marginRight: '8px', display: 'inline-flex' }}>
              <WhatsAppIcon size={17} />
            </span>
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}
