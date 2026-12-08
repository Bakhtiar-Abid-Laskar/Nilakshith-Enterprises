'use client';

import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import { SITE } from '@/content/site';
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

export function Header() {
  const pathname = usePathname() || '/';
  const { isScrolled: scrolled, direction, scrollY } = useScrollProgress(24);
  const reducedMotion = useReducedMotion();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const [dropdownHover, setDropdownHover] = useState(false);
  const [dropdownPinned, setDropdownPinned] = useState(false);
  const dropdownOpen = dropdownHover || dropdownPinned;
  const menuOpen = openForPath === pathname;
  const hiddenOnScroll =
    scrolled &&
    direction === 'down' &&
    scrollY > 140 &&
    !menuOpen &&
    !dropdownOpen &&
    !reducedMotion;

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

  // Close desktop mega-menu on Escape, outside click, or arrow-key navigation
  useEffect(() => {
    if (!dropdownOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDropdownPinned(false);
        setDropdownHover(false);
        dropdownTriggerRef.current?.focus();
        return;
      }
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        const links = Array.from(
          dropdownRef.current?.querySelectorAll<HTMLAnchorElement>('.ne-megamenu a') || []
        );
        if (links.length === 0) return;
        const currentIdx = links.indexOf(document.activeElement as HTMLAnchorElement);
        e.preventDefault();
        if (e.key === 'ArrowDown') {
          links[(currentIdx + 1) % links.length].focus();
        } else {
          links[(currentIdx - 1 + links.length) % links.length].focus();
        }
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownPinned(false);
        setDropdownHover(false);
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
    <header
      className={`ne-header${scrolled ? ' is-scrolled' : ''}${
        hiddenOnScroll ? ' is-hidden' : ''
      }`}
    >
      <nav className="ne-header__inner" aria-label="Main navigation">
        <Link href="/" className="ne-header__logo">
          <Image
            src="/assets/img/logo_trans_136.webp"
            alt=""
            className="ne-header__logo-img"
            width={44}
            height={44}
            loading="eager"
          />
          <div>
            <div className="ne-header__brand-name">Nilakshith Enterprise</div>
            <div className="ne-header__brand-sub">IT • Security • Web • Solar</div>
          </div>
          <span className="sr-only"> — Home</span>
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
            onMouseEnter={() => setDropdownHover(true)}
            onMouseLeave={() => setDropdownHover(false)}
          >
            <button
              ref={dropdownTriggerRef}
              type="button"
              className={`ne-nav__link nav-menu__dropdown-trigger${isServicesActive ? ' is-active' : ''}`}
              aria-expanded={dropdownOpen}
              aria-haspopup="true"
              onClick={() => setDropdownPinned((prev) => !prev)}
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

            <div className="ne-megamenu nav-dropdown" role="region" aria-label="Services menu">
              <Link
                href={hubLink.href}
                className={`ne-megamenu__hub${isActive(hubLink.href) ? ' is-active' : ''}`}
                onClick={() => {
                  setDropdownPinned(false);
                  setDropdownHover(false);
                }}
              >
                <span>{hubLink.label}</span>
                <span style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.06em' }}>
                  ALL 06 →
                </span>
              </Link>
              <ul className="ne-megamenu__grid" role="list">
                {gridServices.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`ne-megamenu__item-link${isActive(item.href) ? ' is-active' : ''}`}
                      onClick={() => {
                        setDropdownPinned(false);
                        setDropdownHover(false);
                      }}
                    >
                      <span className="ne-megamenu__idx">[{item.idx}]</span>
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

          <Link
            href="/contact"
            className="ds-btn ds-btn--primary ds-btn--compact ne-header__cta"
          >
            Get a Free Quote
          </Link>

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

      <MotionConfig reducedMotion="user">
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="ne-mobile-drawer"
              ref={overlayRef}
              className="ne-mobile-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ type: 'spring', visualDuration: 0.32, bounce: 0 }}
              drag="y"
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0.35, bottom: 0.08 }}
              onDragEnd={(_, info) => {
                if (info.velocity.y < -350 || info.offset.y < -80) {
                  setMenuOpen(false);
                  toggleBtnRef.current?.focus();
                }
              }}
            >
              <div className="ne-mobile-drawer__handle" aria-hidden="true" />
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
                  [01–06]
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
                    <span className="ds-mono" style={{ color: 'var(--steel-600)', fontSize: '0.75rem' }}>
                      [{item.idx}]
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

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '12px' }}>
            <a
              href={SITE.whatsappDefaultUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ds-btn ds-btn--whatsapp ds-btn--compact"
              style={{ width: '100%' }}
              data-wa-cta="mobile-menu"
            >
              <WhatsAppIcon size={18} />
              <span>WhatsApp</span>
            </a>
            <a
              href={`tel:${SITE.phone}`}
              className="ds-btn ds-btn--secondary ds-btn--compact"
              style={{ width: '100%' }}
            >
              Call {SITE.phoneDisplay}
            </a>
          </div>
            </motion.div>
          )}
        </AnimatePresence>
      </MotionConfig>
    </header>
  );
}
