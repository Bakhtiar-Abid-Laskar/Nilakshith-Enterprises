# 06 — Startup Flow

Because this is a static website with a serverless API endpoint, there is no long-running application server startup. Startup happens in two contexts: **Build/Deploy Time** and **Browser Page Load**.

## 1. Vercel Build & Deploy Flow
1. Vercel clones the `master` branch (`package.json`, `vercel.json`, static files).
2. Vercel runs `npm install` (installs `sharp`, `clean-css-cli`, `uglify-js`).
3. Vercel executes `npm run build` (`package.json:5`):
   - `cleancss` compiles `assets/css/styles.css` → `styles.min.css` and `components.css` → `components.min.css`.
   - `uglifyjs` compiles `assets/js/main.js` → `main.min.js`.
   - `node scripts/generate_sitemap.js` scans indexable HTML files and writes `sitemap.xml`.
4. Vercel publishes the root directory (`"outputDirectory": "."`, `vercel.json:2`) and registers `api/contact.js` at `/api/contact`.

## 2. Browser Page Load Flow (e.g., `GET /`)
1. **DNS & TLS:** Browser connects to `https://www.nilakshithenterprise.com/` (non-www redirects `308` to `www`).
2. **HTML + Critical CSS:** Vercel returns static HTML (`200 OK`) with security headers (`vercel.json:9-34`). Subpages have inlined critical CSS; `styles.min.css` and `components.min.css` load.
3. **Preloader Skeleton:** `.preloader` overlays the viewport (`styles.css:346-357`). If JS is disabled, `<noscript>` hides `.preloader` immediately (`index.html:167`).
4. **Deferred JS Execution (`main.min.js`):**
   - `DOMContentLoaded` (`main.js:1009-1030`) runs all 19 `init*()` functions in order:
     1. `initPreloader()` injects skeleton HTML and binds `window.load` to add `.loaded` (fading out preloader).
     2. `initNavScroll()`, `initMobileMenu()`, `initActiveNav()`.
     3. `initScrollAnimations()`, `initCounters()`, `initFAQ()`, `initScrollToTop()`, `initFloatingWhatsApp()`, `initStepConnectors()`.
     4. `initWhatsAppModal()`, `initEnquiryForm()`, `initCookieConsent()`.
     5. `initBusinessHours()` (computes IST Open/Closed), `initStickyMobileCTA()`, `initTooltips()`, `initSiteSearch()`, `initBrandsCarouselScaling()`.
5. **Cookie Consent Check:** After `800ms`, if `localStorage.getItem('ne_consent_v1')` is absent, `#cookie-consent-banner` slides in (`main.js:779-785`).
