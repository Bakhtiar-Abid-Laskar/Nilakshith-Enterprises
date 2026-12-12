'use client';

import { AnimatePresence, m } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import { hasCertificates } from '@/content/certificates';
import { hasProjects } from '@/content/projects';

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
  const { isScrolled: scrolled, direction, isPastSecondary } = useScrollProgress(24, 140);
  const reducedMotion = useReducedMotion();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const [servicesExpanded, setServicesExpanded] = useState<boolean>(false);
  const [dropdownHover, setDropdownHover] = useState(false);
  const [dropdownPinned, setDropdownPinned] = useState(false);
  const dropdownOpen = dropdownHover || dropdownPinned;
  const menuOpen = openForPath === pathname;

  const hiddenOnScroll =
    scrolled &&
    direction === 'down' &&
    isPastSecondary &&
    !menuOpen &&
    !dropdownOpen &&
    !reducedMotion;

  const isActive = useCallback(
    (href: string) => {
      if (href === '/') return pathname === '/';
      return pathname === href || pathname.startsWith(`${href}/`);
    },
    [pathname]
  );

  const isServicesActive = SERVICE_LINKS.some((s) => isActive(s.href));

  const setMenuOpen = useCallback(
    (next: boolean | ((prev: boolean) => boolean)) => {
      setOpenForPath((prevPath) => {
        const prevOpen = prevPath === pathname;
        const resolved = typeof next === 'function' ? next(prevOpen) : next;
        if (resolved) {
          setServicesExpanded(isServicesActive);
        }
        return resolved ? pathname : null;
      });
    },
    [pathname, isServicesActive]
  );

  const closeMenu = useCallback(
    (restoreFocus = false) => {
      setOpenForPath(null);
      if (restoreFocus) {
        requestAnimationFrame(() => toggleBtnRef.current?.focus());
      }
    },
    []
  );

  const drawerRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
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

  // Close mobile menu cleanly when crossing the desktop breakpoint
  useEffect(() => {
    if (!menuOpen || typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(min-width: 960px)');
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setOpenForPath(null);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [menuOpen]);

  // Mobile drawer scroll lock, initial focus, focus trap & Escape handler
  useEffect(() => {
    if (!menuOpen) {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeMenu(true);
        return;
      }
      if (e.key === 'Tab') {
        const panel = drawerRef.current;
        if (!panel) return;
        const focusable = Array.from(
          panel.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;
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
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [menuOpen, closeMenu]);

  const showProjectsLink = hasProjects();
  const showCertificationsLink = hasCertificates();
  const hubLink = SERVICE_LINKS[0];
  const gridServices = SERVICE_LINKS.slice(1);

  return (
    <>
      <header
        className={`ne-header${scrolled ? ' is-scrolled' : ''}${hiddenOnScroll ? ' is-hidden' : ''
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

            {showProjectsLink && (
              <li className="ne-nav__item">
                <Link
                  href="/projects"
                  className={`ne-nav__link${isActive('/projects') ? ' is-active' : ''}`}
                  aria-current={isActive('/projects') ? 'page' : undefined}
                >
                  Projects
                </Link>
              </li>
            )}

            {showCertificationsLink && (
              <li className="ne-nav__item">
                <Link
                  href="/certifications"
                  className={`ne-nav__link${isActive('/certifications') ? ' is-active' : ''}`}
                  aria-current={isActive('/certifications') ? 'page' : undefined}
                >
                  <span>Certifications</span>
                  {isActive('/certifications') && (
                    <m.span
                      layoutId="header-active-underline"
                      className="ne-nav__active-bar"
                      aria-hidden="true"
                      transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                    />
                  )}
                </Link>
              </li>
            )}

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
              href="/contact"
              className="ds-btn ds-btn--primary ds-btn--compact ne-header__cta"
            >
              Request Quote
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
              <span className="ne-menu-toggle__line" aria-hidden="true" />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <>
            <m.div
              key="mobile-backdrop"
              className="ne-mobile-backdrop"
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reducedMotion ? 0.1 : 0.2, ease: [0.23, 1, 0.32, 1] }}
              onClick={() => closeMenu(true)}
            />

            <m.div
              key="mobile-drawer"
              id="ne-mobile-drawer"
              ref={drawerRef}
              className="ne-mobile-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={reducedMotion ? { opacity: 0 } : { x: '100%' }}
              animate={reducedMotion ? { opacity: 1 } : { x: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { x: '100%' }}
              transition={{ duration: reducedMotion ? 0.12 : 0.24, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="ne-mobile-drawer__head">
                <span className="ne-mobile-drawer__title">Menu</span>
                <button
                  ref={closeBtnRef}
                  type="button"
                  className="ne-mobile-drawer__close"
                  aria-label="Close menu"
                  onClick={() => closeMenu(true)}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M18 6 6 18" />
                    <path d="m6 6 12 12" />
                  </svg>
                </button>
              </div>

              <nav className="ne-mobile-drawer__body" aria-label="Mobile links">
                <ul className="ne-mobile-drawer__list" role="list">
                  <li>
                    <Link
                      href="/"
                      className={`ne-mobile-drawer__link${isActive('/') ? ' is-active' : ''}`}
                      aria-current={isActive('/') ? 'page' : undefined}
                      onClick={() => closeMenu(false)}
                    >
                      <span>Home</span>
                    </Link>
                  </li>

                  <li>
                    <Link
                      href="/about"
                      className={`ne-mobile-drawer__link${isActive('/about') ? ' is-active' : ''}`}
                      aria-current={isActive('/about') ? 'page' : undefined}
                      onClick={() => closeMenu(false)}
                    >
                      <span>About</span>
                    </Link>
                  </li>

                  <li>
                    <button
                      type="button"
                      className={`ne-mobile-drawer__link ne-mobile-drawer__accordion${isServicesActive ? ' is-active' : ''}`}
                      aria-expanded={servicesExpanded}
                      aria-controls="ne-mobile-services-submenu"
                      onClick={() => setServicesExpanded((prev) => !prev)}
                    >
                      <span>Services</span>
                      <svg
                        className={`ne-mobile-drawer__chevron${servicesExpanded ? ' is-open' : ''}`}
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
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </button>

                    <div
                      id="ne-mobile-services-submenu"
                      className={`ne-mobile-drawer__submenu${servicesExpanded ? ' is-open' : ''}`}
                      hidden={!servicesExpanded}
                    >
                      <div className="ne-mobile-drawer__services">
                        {SERVICE_LINKS.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            className={`ne-mobile-drawer__sublink${isActive(item.href) ? ' is-active' : ''}`}
                            aria-current={isActive(item.href) ? 'page' : undefined}
                            onClick={() => closeMenu(false)}
                          >
                            <span
                              className="ds-mono"
                              style={{ color: 'var(--steel-600)', fontSize: '0.75rem' }}
                            >
                              [{item.idx}]
                            </span>
                            <span>{item.label}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </li>

                  {showCertificationsLink && (
                    <li>
                      <Link
                        href="/certifications"
                        className={`ne-mobile-drawer__link${isActive('/certifications') ? ' is-active' : ''}`}
                        aria-current={isActive('/certifications') ? 'page' : undefined}
                        onClick={() => closeMenu(false)}
                      >
                        <span>Certifications</span>
                      </Link>
                    </li>
                  )}

                  {showProjectsLink && (
                    <li>
                      <Link
                        href="/projects"
                        className={`ne-mobile-drawer__link${isActive('/projects') ? ' is-active' : ''}`}
                        aria-current={isActive('/projects') ? 'page' : undefined}
                        onClick={() => closeMenu(false)}
                      >
                        <span>Projects</span>
                      </Link>
                    </li>
                  )}

                  <li>
                    <Link
                      href="/blog"
                      className={`ne-mobile-drawer__link${isActive('/blog') ? ' is-active' : ''}`}
                      aria-current={isActive('/blog') ? 'page' : undefined}
                      onClick={() => closeMenu(false)}
                    >
                      <span>Blog</span>
                    </Link>
                  </li>

                  <li>
                    <Link
                      href="/contact"
                      className={`ne-mobile-drawer__link${isActive('/contact') ? ' is-active' : ''}`}
                      aria-current={isActive('/contact') ? 'page' : undefined}
                      onClick={() => closeMenu(false)}
                    >
                      <span>Contact</span>
                    </Link>
                  </li>
                </ul>
              </nav>

              <div className="ne-mobile-drawer__footer">
                <Link
                  href="/contact"
                  className="ds-btn ds-btn--primary ds-btn--pill"
                  style={{ width: '100%' }}
                  onClick={() => closeMenu(false)}
                >
                  Request Quote
                </Link>
              </div>
            </m.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
