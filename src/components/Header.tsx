'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { WhatsAppIcon } from './WhatsAppIcon';

const SERVICE_LINKS = [
  { href: '/services', label: 'All Services (Overview)', idx: '00', isHub: true },
  { href: '/network-infrastructure', label: 'Network Infrastructure & IT Solutions', idx: '01' },
  { href: '/cctv-security', label: 'CCTV & Security Surveillance', idx: '02' },
  { href: '/website-design', label: 'Website Design & Development', idx: '03' },
  { href: '/mobile-app-development', label: 'Mobile App Development', idx: '04' },
  { href: '/it-support', label: 'IT Support & Technical Services', idx: '05' },
  { href: '/solar-energy', label: 'Solar Energy Solutions', idx: '06' },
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
  const dropdownRef = useRef<HTMLLIElement>(null);
  const dropdownTriggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close desktop mega-menu on Escape or outside click
  useEffect(() => {
    if (!dropdownOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
        dropdownTriggerRef.current?.focus();
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, [dropdownOpen]);

  // Mobile drawer focus trap + body scroll lock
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
  const hubLink = SERVICE_LINKS[0];
  const gridServices = SERVICE_LINKS.slice(1);

  return (
    <header className={`ne-header${scrolled ? ' is-scrolled' : ''}`}>
      <nav className="ne-header__inner" aria-label="Main navigation">
        <Link href="/" className="ne-header__logo" aria-label="Nilakshith Enterprise — home">
          <img
            src="/assets/img/logo_trans_136.webp"
            alt="Nilakshith Enterprise logo"
            className="ne-header__logo-img"
            width={44}
            height={44}
            fetchPriority="high"
            decoding="async"
          />
          <div>
            <div className="ne-header__brand-name">Nilakshith Enterprise</div>
            <div className="ne-header__brand-sub">IT | Security | Web | Solar</div>
          </div>
        </Link>

        <ul className="ne-nav" role="list">
          <li className="ne-nav__item">
            <Link
              href="/"
              className={`ne-nav__link${isActive('/') ? ' is-active' : ''}`}
              aria-current={isActive('/') ? 'page' : undefined}
            >
              Home
            </Link>
          </li>

          <li
            ref={dropdownRef}
            className={`ne-nav__item ne-nav__item--dropdown${dropdownOpen ? ' is-open' : ''}`}
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button
              ref={dropdownTriggerRef}
              type="button"
              className={`ne-nav__link${isServicesActive ? ' is-active' : ''}`}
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

            <div className="ne-megamenu" role="region" aria-label="Services menu">
              <Link
                href={hubLink.href}
                className={`ne-megamenu__hub${isActive(hubLink.href) ? ' is-active' : ''}`}
                onClick={() => setDropdownOpen(false)}
              >
                <span>{hubLink.label}</span>
                <span className="ds-mono" style={{ fontSize: '0.75rem' }}>
                  ALL 06 →
                </span>
              </Link>
              <ul className="ne-megamenu__grid" role="list">
                {gridServices.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`ne-megamenu__item-link${isActive(item.href) ? ' is-active' : ''}`}
                      onClick={() => setDropdownOpen(false)}
                    >
                      <span className="ne-megamenu__idx">{item.idx}</span>
                      <span className="ne-megamenu__title">{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </li>

          <li className="ne-nav__item">
            <Link
              href="/blog"
              className={`ne-nav__link${isActive('/blog') ? ' is-active' : ''}`}
              aria-current={isActive('/blog') ? 'page' : undefined}
            >
              Blog
            </Link>
          </li>

          <li className="ne-nav__item">
            <Link
              href="/about"
              className={`ne-nav__link${isActive('/about') ? ' is-active' : ''}`}
              aria-current={isActive('/about') ? 'page' : undefined}
            >
              About
            </Link>
          </li>

          <li className="ne-nav__item">
            <Link
              href="/contact"
              className={`ne-nav__link${isActive('/contact') ? ' is-active' : ''}`}
              aria-current={isActive('/contact') ? 'page' : undefined}
            >
              Contact
            </Link>
          </li>
        </ul>

        <div className="ne-header__actions">
          <Link
            href="/search"
            className="ne-header__search"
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
            target="_blank"
            rel="noopener noreferrer"
            className="ds-btn ds-btn--whatsapp ne-header__wa"
            data-wa-cta="navbar"
          >
            <WhatsAppIcon size={16} />
            <span>WhatsApp</span>
          </a>

          <button
            ref={toggleBtnRef}
            type="button"
            className={`ne-menu-toggle${menuOpen ? ' is-open' : ''}`}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="ne-mobile-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="ne-menu-toggle__line" aria-hidden="true" />
            <span className="ne-menu-toggle__line" aria-hidden="true" />
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div
          id="ne-mobile-drawer"
          ref={overlayRef}
          className="ne-mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <ul className="ne-mobile-drawer__list" role="list">
            <li>
              <Link
                href="/"
                className={`ne-mobile-drawer__link${isActive('/') ? ' is-active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                <span>Home</span>
              </Link>
            </li>
            <li>
              <Link
                href="/services"
                className={`ne-mobile-drawer__link${isServicesActive ? ' is-active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                <span>Services</span>
                <span className="ds-mono" style={{ fontSize: '0.75rem' }}>
                  01–06
                </span>
              </Link>
              <div className="ne-mobile-drawer__services">
                {gridServices.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`ne-mobile-drawer__sublink${isActive(item.href) ? ' is-active' : ''}`}
                    onClick={() => setMenuOpen(false)}
                  >
                    <span className="ds-mono" style={{ color: 'var(--blue-600)', fontSize: '0.75rem' }}>
                      {item.idx}
                    </span>
                    <span>{item.label}</span>
                  </Link>
                ))}
              </div>
            </li>
            <li>
              <Link
                href="/blog"
                className={`ne-mobile-drawer__link${isActive('/blog') ? ' is-active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                <span>Blog</span>
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                className={`ne-mobile-drawer__link${isActive('/about') ? ' is-active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                <span>About</span>
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className={`ne-mobile-drawer__link${isActive('/contact') ? ' is-active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                <span>Contact</span>
              </Link>
            </li>
          </ul>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '8px' }}>
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="ds-btn ds-btn--whatsapp"
              style={{ width: '100%' }}
              data-wa-cta="mobile-menu"
            >
              <WhatsAppIcon size={18} />
              <span>WhatsApp</span>
            </a>
            <a href="tel:+919706817032" className="ds-btn ds-btn--secondary" style={{ width: '100%' }}>
              Call +91 97068 17032
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
