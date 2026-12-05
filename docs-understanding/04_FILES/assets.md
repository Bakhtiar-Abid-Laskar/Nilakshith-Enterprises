# 04 — `assets/` Folder

Contains source CSS, source JS, minified `.min.css`/`.min.js` build outputs, and image/icon files in `assets/img/`.

---

## `assets/js/main.js`
- **Type and line count:** Vanilla JavaScript (`'use strict'`), 1,151 lines.
- **Purpose:** Powers all interactive UI on every page: preloader fade, sticky navbar, accessible mobile drawer, active nav highlight, scroll reveal, counters, FAQ accordion, scroll-to-top, WhatsApp modal, enquiry form validation/submission, cookie consent, live IST business hours, sticky mobile CTA keyboard hiding, tooltips, site search, and brands carousel scaling.
- **Imports (depends on):** DOM APIs, `IntersectionObserver`, `Intl.DateTimeFormat`, `fetch('/api/contact')`, `localStorage`.
- **Used by:** All 17 HTML pages via `/assets/js/main.min.js?v=1.3`.
- **Exports:** None (executes on `DOMContentLoaded` at `1009–1030`).
- **Functions:**
  - `qs(sel, root)` / `qsAll(sel, root)` (`11–12`): Short DOM query helpers.
  - `initPreloader()` (`17–55`): Injects skeleton markup into `.preloader`, adds `.loaded` on `window.load`.
  - `initNavScroll()` (`60–74`): Toggles `.scrolled` on `.navbar` when `scrollY > 60`.
  - `initMobileMenu()` (`79–150`): Opens/closes `.nav-drawer`, traps Tab focus, locks body scroll, closes on Escape/overlay click, sets `aria-hidden` on `#main` and `footer`.
  - `initActiveNav()` (`155–176`): Normalizes `window.location.pathname` and sets `.is-active` + `aria-current="page"` (also highlights `/blog` for `/blog/*` posts).
  - `initScrollAnimations()` (`181–198`): Uses `IntersectionObserver` to add `.is-visible` to `[data-animate]` elements.
  - `initCounters()` (`203–247`): Animates `[data-count-up]` numbers with `requestAnimationFrame`.
  - `initFAQ()` (`252–308`): Binds click/Space/Enter accordion toggle on `.faq-item__question` with `aria-expanded` & `aria-controls`.
  - `initScrollToTop()` (`313–328`): Shows `.scroll-to-top` after `scrollY > 300`; smooth-scrolls to top on click.
  - `initFloatingWhatsApp()` (`333–349`): Shows `.wa-tooltip` on FAB focus/blur.
  - `initStepConnectors()` (`354–368`): Adds `.animated` to `.step-connector__line` on intersection.
  - `initWhatsAppModal()` (`374–513`): Injects `#wa-choice-modal` into `<body>`, handles service radio selection + custom note, and opens `https://wa.me/919706817032?text=...`.
  - `initEnquiryForm()` (`519–736`): Manages conditional form groups (`#form-cond-broadband`, `#form-cond-cctv`, `#form-cond-networking`), injects honeypot `website_url` and `_form_ts`, links errors via `aria-describedby`, validates on blur/input/submit, and `POST`s JSON to `/api/contact`.
  - `initCookieConsent()` (`741–836`): Manages `#cookie-consent-banner`, `#cookie-prefs-modal`, `localStorage` key `ne_consent_v1`, Google Consent Mode v2 (`gtag('consent', 'update', ...)`), and deferred `iframe[data-consent-src]`.
  - `initBusinessHours()` (`841–874`): Computes current day/time in `Asia/Kolkata` and updates `[data-business-status]` (`Mon–Sat 09:00–19:00`).
  - `initStickyMobileCTA()` (`879–898`): Hides `#sticky-mobile-cta` while form inputs are focused (mobile keyboard open).
  - `initTooltips()` (`903–935`): Converts `[data-tooltip]` spans into focusable/clickable/hoverable tooltips dismissible via Escape or outside click.
  - `initSiteSearch()` (`940–1039`): Client-side search across a hardcoded 14-item `INDEX` array with Levenshtein-style `editDist()` fuzzy matching (`<= 1` edit for tokens `>= 4` chars) and `?q=` URL sync.
  - `initBrandsCarouselScaling()` (`1097–1150`): `requestAnimationFrame` loop scaling `.brand-logo` items based on distance from viewport center (skipped if `prefers-reduced-motion: reduce`).
- **State and data handled:** `localStorage` (`ne_consent_v1`), `window.dataLayer`, form `FormData`, search `INDEX`.
- **Environment variables:** None.
- **Safe to change? What could break:** Always run `npm run build:js` after editing so `main.min.js` stays in sync.

---

## `assets/css/styles.css`
- **Type and line count:** Stylesheet, 3,308 lines.
- **Purpose:** Core design system tokens (`:root` variables at `8–95`), base reset (`100–165`), accessibility focus/skip-link (`168–188`), layout/button primitives (`193–341`), preloader (`346–401`), navbar & mobile drawer (`406–675`), load/scroll animations + `prefers-reduced-motion` (`680–873`), hero/stats/services/process/about/testimonials/plans/contact/footer/FAB/scroll-to-top/subpages/FAQ/Tagembed/WhatsApp modal/enquiry form (`878–3207`), and base cookie banner (`3212–3308`).
- **Used by:** Compiled into `styles.min.css` and loaded by all 17 HTML pages.
- **Safe to change? What could break:** Run `npm run build:css` after editing. Also note subpages inline a critical CSS subset in `<head>` (generated earlier by `scripts/inject_critical_css.js`).

---

## `assets/css/components.css`
- **Type and line count:** Stylesheet, 943 lines.
- **Purpose:** Additive styles for the brands carousel (`10–186`), mobile responsive grid/hero overrides (`192–424`), skeleton preloader (`429–600`), and SEO/UX/consent additions (`.sr-only`, `.breadcrumb`, `.navbar__actions`, `.footer__hours-status`, `.footer__cookie-btn`, compact `.cookie-banner` overrides, `.cookie-modal`, `.sticky-mobile-cta`, `.rich-tooltip-trigger`, 44x44px tap targets, `.map-consent-placeholder`, `605–943`).
- **Used by:** Compiled into `components.min.css` and loaded after `styles.min.css`.
- **Safe to change? What could break:** Run `npm run build:css` after editing. Note heavy use of `!important` in mobile overrides (`196–423`) and `.cookie-banner` (`694–706`).
