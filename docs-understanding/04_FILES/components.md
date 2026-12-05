# 04 — `components/` Folder

Shared HTML partials synced into all 17 HTML files by `scripts/sync_components.js`.

---

## `components/header.html`
- **Type and line count:** HTML partial, 72 lines.
- **Purpose:** Shared fixed top navigation bar and accessible mobile slide-out drawer.
- **Imports:** `/assets/img/logo_trans_136.webp` (`8-9`).
- **Used by:** All 17 HTML pages (injected between `<!-- HEADER_START -->` and `<!-- HEADER_END -->`).
- **Exports:** `<header>` markup.
- **Walkthrough:**
  - `1–49`: `<nav class="navbar">` with brand logo (`6–23`), 7 desktop links (`/`, `/broadband`, `/cctv`, `/networking`, `/blog`, `/about`, `/contact`, `26–33`), desktop search icon + WhatsApp CTA (`35–42`), and mobile hamburger `.nav-toggle` (`44–48`).
  - `52–68`: `.nav-overlay` modal dialog containing `.nav-drawer` with 8 mobile links + full-width WhatsApp button.
- **State and data handled:** Classes `.open`, `.scrolled`, `.is-active`, and `aria-expanded` managed by `main.js`.
- **Environment variables:** None.
- **Safe to change? What could break:** Always run `node scripts/sync_components.js` after editing. Keep `.nav-toggle`, `.nav-overlay`, `.nav-drawer`, `.nav-menu__link`, and `.nav-drawer__link` classes intact for `main.js`.

---

## `components/footer.html`
- **Type and line count:** HTML partial, 173 lines.
- **Purpose:** Shared site footer, live IST hours display, cookie consent banner, cookie preferences modal, sticky mobile CTA bar, floating WhatsApp button, scroll-to-top button, and `main.min.js` script tag.
- **Imports:** `/assets/img/refrens-accounting-software.webp` (`33`), `/assets/js/main.min.js?v=1.3` (`172`).
- **Used by:** All 17 HTML pages (injected between `<!-- FOOTER_START -->` and `<!-- FOOTER_END -->`).
- **Exports:** `<footer>`, consent UI, sticky CTA, WhatsApp FAB, scroll-to-top, and JS loader.
- **Walkthrough:**
  - `1–107`: 4-column footer (Brand + GSTIN + WhatsApp/Maps links + Refrens badge; Quick Links; Services; Contact & Hours with `[data-business-status]` at `89`), plus bottom bar with Privacy, Terms, `Cookie Settings` (`data-open-cookie-prefs`), and Sitemap.
  - `109–119`: `#cookie-consent-banner` with Reject (`#btn-reject-cookies`) and Accept (`#btn-accept-cookies`).
  - `121–156`: `#cookie-prefs-modal` with Essential (always on), Functional (`#pref-functional`), and Analytics (`#pref-analytics`) toggles.
  - `158–163`: `#sticky-mobile-cta` (Call Now, WhatsApp, Get Quote).
  - `165–170`: `.wa-float-wrapper` (WhatsApp FAB) and `.scroll-to-top` button.
  - `172–173`: Deferred `<script src="/assets/js/main.min.js?v=1.3" defer>`.
- **State and data handled:** Consent IDs and `[data-business-status]` bound by `main.js`.
- **Environment variables:** None.
- **Safe to change? What could break:** Always run `node scripts/sync_components.js` after editing. Removing IDs like `#cookie-consent-banner`, `#sticky-mobile-cta`, or `.wa-float` breaks `main.js` handlers.
