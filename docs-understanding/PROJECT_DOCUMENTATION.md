# Nilakshith Enterprise — Complete Project Documentation

> Consolidated, read-only architecture and developer guide covering **41 / 41 first-party files (100% coverage)**.

## Table of Contents
1. [Project Overview](#01--project-overview)
2. [Tech Stack](#02--tech-stack)
3. [Project Structure](#03--project-structure)
4. File Walkthroughs:
   - [Root HTML Pages](#04--root-html-pages)
   - [Blog Folder](#04--blog-folder)
   - [Components Folder](#04--components-folder)
   - [API Folder](#04--api-folder)
   - [Assets Folder](#04--assets-folder)
   - [Scripts Folder](#04--scripts-folder)
   - [Root Config & Metadata Files](#04--root-config--metadata-files)
5. [Architecture](#05--architecture)
6. [Startup Flow](#06--startup-flow)
7. [Routes and UI](#07--routes-and-ui)
8. [API Documentation](#08--api-documentation)
9. [Database & Persistence](#09--database--persistence)
10. [Feature Flows](#10--feature-flows)
11. [Authentication and Roles](#11--authentication-and-roles)
12. [Integrations and Configuration](#12--integrations-and-configuration)
13. [Setup and Deployment](#13--setup-and-deployment)
14. [Change Guide](#14--change-guide)
15. [Risks, Bugs, and Unknowns](#15--risks-bugs-and-unknowns)
16. [Glossary and Learning Path](#16--glossary-and-learning-path)
17. [File Reading Coverage](#file-reading-coverage)

---
# 01 — Project Overview

## Plain-Language Summary
**Nilakshith Enterprise** (`https://www.nilakshithenterprise.com`) is a multi-page business website and lead-capture platform for a Silchar, Assam-based technology service provider established in 2022 (`about.html:202`, `index.html:54`). Built without a heavy JavaScript framework, it uses static HTML5 pages, a custom CSS design system, vanilla JavaScript interactivity, and a single Vercel serverless function (`api/contact.js`) that validates customer enquiries and forwards them to a Google Form. Its goal is to explain the company's three core services—Fiber Broadband, CCTV & AMC (Annual Maintenance Contracts), and IT Networking—and convert local visitors in Silchar and Cachar (Barak Valley) into leads via an enquiry form, phone call, or WhatsApp chat.

## What Problem It Solves
Local residential and commercial customers in Silchar need clear service information, transparent process/FAQ details, and fast ways to request a site survey or quote without calling a distant national call centre. The site centralizes service explanations, a live internet speed test embed (`index.html:685-694`, `broadband.html:363-372`), local business hours, an interactive enquiry form, and WhatsApp routing into one fast-loading static site.

## User Types
1. **Prospective Customers (Residential & Business):** Browse Broadband (`broadband.html`), CCTV (`cctv.html`), Networking (`networking.html`), and Blog guides (`blog/index.html`), check business hours, test their speed, and submit an enquiry or start a WhatsApp chat.
2. **Search Engines & AI Answer Engines:** Crawl `robots.txt`, `sitemap.xml`, `llms.txt`, and JSON-LD structured data (`LocalBusiness`, `Service`, `FAQPage`, `BreadcrumbList`, `BlogPosting`, `WebSite`).
3. **Site Maintainers / Developers:** Edit shared `components/header.html` and `components/footer.html`, run `scripts/sync_components.js` and `npm run build` (`package.json:2-7`), and push to `master` on GitHub for automatic Vercel deployment.

## Main Features
- **Multi-page Service Showcase:** Dedicated pages for Home (`index.html`), Broadband (`broadband.html`), CCTV & AMC (`cctv.html`), IT Networking (`networking.html`), About (`about.html`), Contact (`contact.html`), and Blog (`blog/index.html` + 5 guides).
- **Validated Enquiry API & Form:** Client-side validation + `POST /api/contact` (`api/contact.js:30-109`) with honeypot, timing check, IP rate limiting, and forwarding to Google Forms. *(Note: See `15_RISKS_AND_UNKNOWNS.md` for a field-ID mismatch between the HTML forms and `api/contact.js`.)*
- **WhatsApp Choice Modal & Sticky Mobile CTA:** Floating WhatsApp button opens a service-selector modal (`assets/js/main.js:366-505`) that pre-fills a WhatsApp message; mobile viewports also show a 3-button sticky bar (`components/footer.html:142-146`).
- **DPDP-Oriented Legal & Consent Controls:** Cookie banner with Reject/Accept (`components/footer.html:110-120`), granular Preferences modal (`components/footer.html:122-140`), `privacy.html`, and `terms.html` (both marked drafts for legal review).
- **Client-Side Search & Custom Error Pages:** Fuzzy typo-tolerant search at `/search` (`search.html`, `assets/js/main.js:908-1007`) and custom `404.html` / `500.html`.
- **Live IST Business Hours:** Computes Open/Closed status in `Asia/Kolkata` (`assets/js/main.js:814-847`).

## Current State
The codebase is **production-deployed on Vercel** (`master` branch), using static HTML + minified CSS/JS + a Node.js serverless function (`api/contact.js`). Several known issues/incomplete hooks exist in the current code (detailed in `15_RISKS_AND_UNKNOWNS.md`), including mismatched Google Form `entry.*` IDs between the HTML forms and `api/contact.js`, unimplemented `loadRealMap()` / Tagembed loader functions, and blog posts awaiting named author/first-hand photo inputs.

---

# 02 — Tech Stack

> **Definition:** A *tech stack* is the collection of programming languages, libraries, build tools, and hosting services used to build and run a project.

## Languages, Frameworks, Libraries & Services

| Name | Version | Category | Purpose | Where Used | Why Used | What Breaks Without It |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **HTML5** | Standard | Frontend | Semantic page structure, forms, JSON-LD metadata | All 17 `.html` files | Zero-runtime overhead, instant SSR-like delivery | No web pages exist |
| **CSS3** | Standard | Frontend | Design tokens, responsive grid/flex, animations | `assets/css/styles.css`, `components.css` | Full visual control without Tailwind/Bootstrap | Pages render unstyled |
| **JavaScript (ES2020+)** | Vanilla | Frontend | Menu, FAQ, search, consent, form fetch, IST hours | `assets/js/main.js` | Lightweight (~25 KB min) without framework bundle | Interactive UI (menu, FAQ, form, search, consent) stops working |
| **Node.js** | `>=18` (24.19.0 local) | Runtime / Backend | Runs build scripts and `/api/contact` serverless handler | `api/contact.js`, `scripts/*.js` | Built-in `fetch`, `fs`, and Vercel Node runtime | Build scripts and `/api/contact` fail |
| **sharp** | `^0.35.2` | Build / Image Tool | Resizes/converts PNG/JPEG to WebP and PWA icons | `package.json:9`, `scripts/optimize_images.js`, `convert_map.js` | Fast native image compression | Cannot regenerate WebP/PWA icons |
| **clean-css-cli** | `^5.6.3` | Build / CSS Tool | Minifies `styles.css` & `components.css` to `.min.css` | `package.json:12`, `scripts/inject_critical_css.js` | Reduces CSS transfer size | `npm run build:css` fails; `.min.css` goes stale |
| **uglify-js** | `^3.19.3` | Build / JS Tool | Minifies `main.js` to `main.min.js` | `package.json:13` | Reduces JS transfer size | `npm run build:js` fails; `main.min.js` goes stale |
| **Vercel** | Platform | Hosting / Serverless | Serves static files, clean URLs, headers, `/api/contact` | `vercel.json`, `api/contact.js` | Zero-config static + Node serverless hosting | No live hosting, no `/api/contact`, no security headers or `cleanUrls` |
| **Google Fonts** | Web API | Typography | Serves `Plus Jakarta Sans` & `IBM Plex Mono` | `<head>` of HTML pages, `sitemap.xsl:11` | Consistent brand typography | Falls back to `system-ui` / `monospace` |
| **Google Forms** | External SaaS | Lead Storage | Stores submitted enquiry form responses | `api/contact.js:6`, HTML form `entry.*` names | Free, zero-database lead collection | `/api/contact` forwarding has nowhere to store leads |
| **Google Maps** | Embed / Links | Local Maps | Location links & `about.html` map iframe | `about.html:420`, `components/footer.html:85` | Shows Silchar office location | Embedded map on `about.html` disappears |
| **OpenSpeedTest** | Widget | Utility Embed | Live internet speed test iframe | `index.html:687`, `broadband.html:365` | Lets visitors test current speed | Speed test section shows blank iframe |
| **WhatsApp (`wa.me`)** | Deep Links | Messaging | Opens pre-filled WhatsApp chat to `+919706817032` | `components/header.html`, `footer.html`, `main.js:500` | Primary instant customer chat channel | WhatsApp buttons fail to open chat |
| **Tagembed** | Planned/Partial | Reviews Widget | Container `#tagembed-container` on homepage | `index.html:659` | Intended to display Google Reviews | Container stays at "Loading reviews..." (no loader script present) |

## Manifest Dependencies (`package.json`)

| Package | Section | Version | Status |
| :--- | :--- | :--- | :--- |
| `sharp` | `dependencies` | `^0.35.2` | Used by `scripts/optimize_images.js` & `scripts/convert_map.js` (note: listed in `dependencies` instead of `devDependencies`, though only used in build/offline scripts). |
| `clean-css-cli` | `devDependencies` | `^5.6.3` | Used by `npm run build:css` and `scripts/inject_critical_css.js`. |
| `uglify-js` | `devDependencies` | `^3.19.3` | Used by `npm run build:js`. |

*No unused dependencies in `package.json`. No database, auth provider, or testing framework is installed.*

---

# 03 — Project Structure

## Full Folder Tree

```text
Nilakshith-Enterprises/
├── .agents/                    # (Excluded) Local AI skill definitions (seo-geo)
├── .git/                       # (Excluded) Git repository history & config
├── node_modules/               # (Excluded) Installed npm packages
├── api/
│   └── contact.js              # Vercel serverless function for POST /api/contact
├── assets/
│   ├── css/
│   │   ├── components.css      # Component, responsive override, consent, & mobile CTA styles
│   │   ├── components.min.css  # (Build output) Minified components.css
│   │   ├── styles.css          # Core design tokens, layout, hero, forms, footer, banner
│   │   └── styles.min.css      # (Build output) Minified styles.css
│   ├── img/                    # (Media) WebP, PNG, JPEG, ICO, SVG logos, hero, & PWA icons
│   └── js/
│       ├── main.js             # All client-side interactivity
│       └── main.min.js         # (Build output) Minified main.js
├── blog/
│   ├── index.html                                         # Blog listing page (/blog)
│   ├── fiber-broadband-vs-mobile-hotspot-silchar.html     # Guide 1
│   ├── hikvision-vs-dahua-vs-cp-plus-assam.html           # Guide 2
│   ├── how-many-cctv-cameras-home-shop-silchar.html       # Guide 3
│   ├── what-to-check-before-signing-amc-barak-valley.html # Guide 4
│   └── why-office-wifi-drops-vlan-access-points.html      # Guide 5
├── brands/                     # (Media) Client/partner logos (original + 160px WebP)
├── components/
│   ├── header.html             # Shared <header> navbar & mobile drawer source
│   └── footer.html             # Shared <footer>, cookie banner/modal, sticky CTA, FAB, JS tag
├── docs-understanding/         # Read-only architecture & onboarding documentation
├── scripts/
│   ├── convert_map.js          # One-off Sharp script to convert map placeholder PNG -> WebP
│   ├── generate_sitemap.js     # Generates sitemap.xml from indexable HTML files
│   ├── inject_critical_css.js  # Legacy script that inlined critical CSS into root HTML
│   ├── optimize_images.js      # Sharp script to resize logo, hero, and brand WebPs
│   ├── replace_tagembed.js     # One-off script that replaced Tagembed iframe in index.html
│   ├── sync_components.js      # Copies components/header.html & footer.html into all 17 HTML files
│   ├── update_fonts.js         # One-off script to switch Google Fonts display=swap -> optional
│   └── update_index.js         # One-off script used to update index.html sections
├── .gitignore                  # Ignores node_modules/, .DS_Store, .gemini/
├── 404.html                    # Custom 404 Not Found page (noindex)
├── 500.html                    # Custom 500 Server Error page (noindex)
├── about.html                  # About Us page (/about)
├── broadband.html              # Broadband & Wi-Fi plans page (/broadband)
├── cctv.html                   # CCTV & AMC page (/cctv)
├── contact.html                # Contact & Enquiry page (/contact)
├── index.html                  # Homepage (/)
├── llms.txt                    # Plain-text site summary for AI assistants
├── networking.html             # IT Networking & Enterprise Wi-Fi page (/networking)
├── package.json                # npm build scripts & tool dependencies
├── package-lock.json           # (Excluded) Dependency lockfile
├── privacy.html                # Privacy & Cookies Policy (DPDP draft, /privacy)
├── README.md                   # General project & deployment overview
├── robots.txt                  # Search & AI crawler access rules
├── search.html                 # Client-side site search page (/search, noindex)
├── site.webmanifest            # PWA web app manifest
├── sitemap.xml                 # Auto-generated XML sitemap of 14 canonical URLs
├── sitemap.xsl                 # XSL stylesheet to render sitemap.xml nicely in browsers
├── skills-lock.json            # Lockfile for installed agent skills
├── terms.html                  # Terms of Service (draft, /terms)
└── vercel.json                 # Vercel cleanUrls, security headers, caching, outputDirectory
```

## How Folders Depend on Each Other
- **`components/` → Root & `blog/` HTML pages:** `scripts/sync_components.js` reads `components/header.html` and `components/footer.html` and injects them between `<!-- HEADER_START -->`/`<!-- HEADER_END -->` and `<!-- FOOTER_START -->`/`<!-- FOOTER_END -->` in all 17 HTML pages.
- **`assets/css/` & `assets/js/` → All HTML pages:** Every HTML page loads `/assets/css/styles.min.css`, `/assets/css/components.min.css`, and `/assets/js/main.min.js` (built from `styles.css`, `components.css`, and `main.js` via `npm run build`).
- **`index.html` & `contact.html` → `api/contact.js`:** Form submissions `POST` JSON to `/api/contact`, which validates and forwards to Google Forms.
- **`scripts/generate_sitemap.js` → `sitemap.xml`:** Scans root and `blog/` HTML files to build `sitemap.xml`.

## Naming Conventions
- **HTML routes:** `kebab-case.html` (e.g., `fiber-broadband-vs-mobile-hotspot-silchar.html`), served without `.html` via Vercel `"cleanUrls": true` (`vercel.json:3`).
- **CSS classes:** BEM-like naming (`block__element--modifier`, e.g., `.cookie-banner__actions`, `.plan-card--popular`).
- **JS functions:** `camelCase` prefixed with `init*` for feature initializers (`initMobileMenu`, `initEnquiryForm`).
- **Assets:** `snake_case` or `kebab-case` with width suffix for responsive variants (`hero-graphic-420.webp`, `logo_trans_136.webp`, `airtel_160.webp`).

---

# 04 — Root HTML Pages

All root `.html` files are static web pages served without `.html` extensions by Vercel (`vercel.json:3`). They share synced header/footer markup via `scripts/sync_components.js`.

---

## `index.html`
- **Type and line count:** HTML5 document, 1,167 lines.
- **Purpose:** Main landing page introducing Nilakshith Enterprise's broadband, CCTV, and IT networking services in Silchar, with trust stats, brand carousel, reviews placeholder, speed test, enquiry form, and contact info.
- **Imports (depends on):** `/assets/css/styles.min.css?v=1.3` (`index.html:39`), `/assets/css/components.min.css?v=1.3` (`index.html:40`), Google Fonts (`Plus Jakarta Sans`, `IBM Plex Mono`, `index.html:42`), `/assets/js/main.min.js?v=1.3` (`index.html:1163`), `brands/*_160.webp`, `assets/img/*`, OpenSpeedTest iframe (`index.html:687`).
- **Used by:** Visitors at `/` and all navigation "Home" links.
- **Exports:** None (static document).
- **Walkthrough:**
  - `1–168`: `<head>` with SEO meta, favicons/manifest, OG/Twitter cards, preloads, JSON-LD (`LocalBusiness`, `WebSite` with `SearchAction` to `/search?q=...`, `WebPage`, `FAQPage`), and `<noscript>` preloader/animation fallback.
  - `171–265`: Preloader skeleton, skip link, synced `<header>` (`<!-- HEADER_START -->`..`<!-- HEADER_END -->`).
  - `270–356`: Hero section (`Securing & Connecting Your World`), typewriter container, primary CTAs (`/contact`, `#services`), stats row, hero illustration.
  - `359–380`: Stats banner (`500+` clients, `10+` years experience counter, `24/7`, `99.5%`).
  - `383–446`: Brands carousel (7 partner logos duplicated in Set A and Set B for infinite CSS scroll).
  - `449–538`: 6 service cards linking to `/broadband`, `/cctv`, `/cctv#amc`, `/networking`, `/contact`.
  - `541–581`: 3-step "How It Works" process row.
  - `584–647`: About split + Service Area card with map placeholder (`onclick="loadRealMap('index')"` at line `617`).
  - `650–673`: Customer Reviews section with `#tagembed-container` (`index.html:659`) and Google Maps link.
  - `677–696`: OpenSpeedTest iframe (`index.html:687`).
  - `699–970`: Enquiry form (`#enquiry-form`, `index.html:711–866`), success/error result cards (`869–890`), Contact Info sidebar (`894–967`).
  - `977–1164`: Synced footer, cookie banner/modal, sticky mobile CTA, WhatsApp FAB, scroll-to-top, and `main.min.js`.
- **State and data handled:** Form inputs (`entry.*` names), `data-count-up` attributes.
- **Environment variables:** None.
- **Safe to change? What could break:** Safe to edit copy inside `<main>`. Do not manually edit between `HEADER_START`/`HEADER_END` or `FOOTER_START`/`FOOTER_END` (overwritten by `sync_components.js`). Changing `#enquiry-form` IDs breaks `initEnquiryForm()` in `main.js`.

---

## `broadband.html`
- **Type and line count:** HTML5 document, 781 lines.
- **Purpose:** Dedicated service page for Fiber Broadband & Wi-Fi plans in Silchar.
- **Imports:** Inlined critical CSS (`35–38`), `styles.min.css`, `components.min.css`, Google Fonts, `main.min.js`, OpenSpeedTest iframe (`365`).
- **Used by:** `/broadband` route.
- **Exports:** None.
- **Walkthrough:**
  - `1–211`: `<head>` with `LocalBusiness`, `BreadcrumbList`, `Service`, and 8-question `FAQPage` JSON-LD.
  - `214–306`: Preloader, skip link, synced header.
  - `311–352`: Hero with breadcrumb, GEO answer-first summary (with `FUP` tooltip at `324`), and custom-plan CTA (`href="contact.html?plan=custom"` at `340`).
  - `355–374`: OpenSpeedTest widget.
  - `377–433`: 6-card "What You Get" grid.
  - `436–472`: 4-step Installation Process grid.
  - `475–564`: 8-item interactive FAQ accordion (with `FTTH` tooltip at `549`).
  - `567–779`: Bottom CTA banner and synced footer.
- **State and data handled:** FAQ accordion state via `.faq-item` / `main.js`, tooltips via `data-tooltip`.
- **Environment variables:** None.
- **Safe to change? What could break:** Safe to edit copy/FAQs; keep JSON-LD valid JSON and `.faq-item__question`/`.faq-item__answer` structure for `initFAQ()`.

---

## `cctv.html`
- **Type and line count:** HTML5 document, 719 lines.
- **Purpose:** Dedicated service page for CCTV Camera Installation and Annual Maintenance Contracts (`#amc`).
- **Imports:** Inlined critical CSS, `styles.min.css`, `components.min.css`, Google Fonts, `main.min.js`.
- **Used by:** `/cctv` and `/cctv#amc`.
- **Exports:** None.
- **Walkthrough:**
  - `1–143`: `<head>` with `LocalBusiness`, 8-question `FAQPage`, `BreadcrumbList`, `Service` JSON-LD.
  - `146–238`: Preloader, skip link, synced header.
  - `243–265`: Hero with breadcrumb, LIVE badge, answer-first summary.
  - `268–325`: 6-card "What We Offer" grid.
  - `328–364`: 4-step CCTV Installation process.
  - `367–385`: 8-item "Who Needs CCTV?" sector grid.
  - `388–423`: `#amc` section with Basic AMC and Premium AMC comparison cards.
  - `426–522`: 7-item FAQ accordion and bottom CTA banner.
  - `529–717`: Synced footer.
- **State and data handled:** FAQ accordion DOM state.
- **Environment variables:** None.
- **Safe to change? What could break:** Keep `#amc` ID on line `388` because footer/home links target `/cctv#amc`.

---

## `networking.html`
- **Type and line count:** HTML5 document, 773 lines.
- **Purpose:** Dedicated service page for IT Networking, structured cabling, VLANs, and Enterprise Wi-Fi.
- **Imports:** Inlined critical CSS, `styles.min.css`, `components.min.css`, Google Fonts, `main.min.js`.
- **Used by:** `/networking`.
- **Exports:** None.
- **Walkthrough:**
  - `1–202`: `<head>` with `LocalBusiness`, 7-question `FAQPage`, `BreadcrumbList`, `Service` JSON-LD.
  - `205–297`: Preloader, skip link, synced header.
  - `302–317`: Hero with breadcrumb and answer-first summary.
  - `320–411`: 9-card "What We Do" grid (LAN/WAN, routers/switches, VLANs, Wi-Fi, CCTV integration, firewall, AMC, support, NAS).
  - `414–464`: 8-item "Who We Work With" grid.
  - `467–500`: 3-card "Why Choose Us" grid.
  - `503–579`: 5-item FAQ accordion and CTA banner.
  - `583–771`: Synced footer.
- **State and data handled:** FAQ accordion DOM state.
- **Environment variables:** None.
- **Safe to change? What could break:** Safe to edit copy; keep FAQ markup structure intact.

---

## `about.html`
- **Type and line count:** HTML5 document, 657 lines.
- **Purpose:** Company story (established 2022), capabilities, mission statement, and Silchar/Cachar service area map.
- **Imports:** Inlined critical CSS, `styles.min.css`, `components.min.css`, Google Fonts, `main.min.js`, Google Maps embed (`419-428`).
- **Used by:** `/about`.
- **Exports:** None.
- **Walkthrough:**
  - `1–95`: `<head>` with `LocalBusiness` JSON-LD.
  - `98–190`: Preloader, skip link, synced header.
  - `195–206`: Hero with breadcrumb (`Connecting Silchar and Cachar since 2022`).
  - `209–230`: 4-column stats banner.
  - `233–325`: Company story, `LOGO.webp` card, 10-item capability list.
  - `328–386`: 6-card "Why Nilakshith Enterprise?" grid.
  - `389–407`: Mission & quote block.
  - `410–445`: Service Area section with lazy-loaded Google Maps iframe (`425`) and coverage zones.
  - `448–655`: CTA banner and synced footer.
- **State and data handled:** `data-count-up="10"` counter on line `217`.
- **Environment variables:** None.
- **Safe to change? What could break:** Safe to edit content; keep `loading="lazy"` on map iframe.

---

## `contact.html`
- **Type and line count:** HTML5 document, 752 lines.
- **Purpose:** Full enquiry form, direct contact channels, live IST business hours badge, interactive map placeholder, and quick service links.
- **Imports:** Inlined critical CSS, `styles.min.css`, `components.min.css`, Google Fonts, `main.min.js`.
- **Used by:** `/contact` (primary conversion target).
- **Exports:** None.
- **Walkthrough:**
  - `1–95`: `<head>` with `LocalBusiness` JSON-LD.
  - `98–190`: Preloader, skip link, synced header.
  - `195–208`: Hero with breadcrumb.
  - `211–494`: 2-column grid with `#enquiry-form` (`219–374`), `#form-success-card` (`377–388`), `#form-error-card` (`391–398`), and Contact Information sidebar (`403–491`, including `[data-business-status]` at `465`).
  - `497–514`: Map placeholder (`onclick="loadRealMap('contact')"` at `499`).
  - `517–555`: Quick links to Broadband, CCTV, and Networking.
  - `562–750`: Synced footer.
- **State and data handled:** Form state managed by `initEnquiryForm()` in `main.js`; live IST hours via `initBusinessHours()`.
- **Environment variables:** None.
- **Safe to change? What could break:** Keep form IDs and `entry.*` field names aligned with `api/contact.js`.

---

## `privacy.html`
- **Type and line count:** HTML5 document, 452 lines.
- **Purpose:** Privacy & Cookies Policy (labeled Draft for Legal Review) aligned with India's DPDP Act, 2023, including a cookie inventory table and Preferences button.
- **Imports:** Inlined critical CSS, `styles.min.css`, `components.min.css`, Google Fonts, `main.min.js`.
- **Used by:** `/privacy` (linked from footer and cookie banner).
- **Exports:** None.
- **Walkthrough:**
  - `1–41`: `<head>` with OG/Twitter tags and clean `/privacy` canonical.
  - `44–120`: Preloader, skip link, synced header.
  - `125–257`: Hero + 7 policy sections (Data Fiduciary, Data Collected, Lawful Basis, Cookie Table + `[data-open-cookie-prefs]` button at `197`, Sharing/Retention, DPDP Rights, Grievance Contact).
  - `261–450`: Synced footer.
- **State and data handled:** `[data-open-cookie-prefs]` triggers cookie preferences modal in `main.js`.
- **Environment variables:** None.
- **Safe to change? What could break:** Legal text should be reviewed by counsel before removing the draft notice.

---

## `terms.html`
- **Type and line count:** HTML5 document, 337 lines.
- **Purpose:** Terms of Service (labeled Draft for Legal Review) covering enquiries, surveys, broadband/CCTV/AMC terms, and Indian governing law.
- **Imports:** `styles.min.css`, `components.min.css`, Google Fonts, `main.min.js`.
- **Used by:** `/terms` (linked from footer).
- **Exports:** None.
- **Walkthrough:**
  - `1–31`: `<head>` with OG/Twitter tags, favicons, manifest.
  - `35–107`: Skip link, synced header.
  - `109–175`: Hero + 6 numbered Terms sections.
  - `177–335`: Synced footer.
- **State and data handled:** Static content.
- **Environment variables:** None.
- **Safe to change? What could break:** Safe to update after legal review.

---

## `404.html`
- **Type and line count:** HTML5 document, 291 lines.
- **Purpose:** Custom 404 Not Found page with site search form, popular service links, and quote CTA.
- **Imports:** `styles.min.css`, `components.min.css`, `main.min.js`.
- **Used by:** Vercel automatic 404 handler.
- **Exports:** None.
- **Walkthrough:**
  - `1–18`: `<head>` with `noindex, follow`.
  - `94–126`: Centered 404 hero with `/search` GET form (`#error-search-input`) and 6 quick-link buttons.
  - `129–289`: Synced footer.
- **State and data handled:** Submits `q` query param to `/search`.
- **Environment variables:** None.
- **Safe to change? What could break:** Keep `noindex, follow` and `/search` form action.

---

## `500.html`
- **Type and line count:** HTML5 document, 281 lines.
- **Purpose:** Friendly server error fallback page with direct phone, WhatsApp, and Home buttons.
- **Imports:** `styles.min.css`, `components.min.css`, `main.min.js`.
- **Used by:** `/500` error fallback.
- **Exports:** None.
- **Walkthrough:**
  - `1–16`: `<head>` with `noindex, nofollow`.
  - `92–116`: Centered 500 message + Call/WhatsApp/Home buttons.
  - `119–279`: Synced footer.
- **State and data handled:** Static.
- **Environment variables:** None.
- **Safe to change? What could break:** Keep `noindex, nofollow`.

---

## `search.html`
- **Type and line count:** HTML5 document, 293 lines.
- **Purpose:** Client-side site search page across pages, services, and blog guides (`noindex, follow`).
- **Imports:** `styles.min.css`, `components.min.css`, `main.min.js`.
- **Used by:** `/search` (linked from header search icon, footer, 404 page, and `WebSite` `SearchAction` schema).
- **Exports:** None.
- **Walkthrough:**
  - `1–19`: `<head>` with `noindex, follow`.
  - `95–128`: Hero with `#site-search-form` + `#site-search-input`, followed by `#search-status` (`aria-live="polite"`) and `#search-results`.
  - `131–291`: Synced footer.
- **State and data handled:** Reads/updates `?q=` URL parameter via `initSiteSearch()` in `main.js`.
- **Environment variables:** None.
- **Safe to change? What could break:** Do not rename `#site-search-form`, `#site-search-input`, `#search-status`, or `#search-results` without updating `main.js`.

---

# 04 — `blog/` Folder

All files in `blog/` are static HTML5 pages using root-relative `/assets/...` paths and synced header/footer markup via `scripts/sync_components.js`.

---

## `blog/index.html`
- **Type and line count:** HTML5 document, 339 lines.
- **Purpose:** Blog landing page (`/blog`) listing all 5 local broadband, CCTV, and networking guides.
- **Imports:** `styles.min.css`, `components.min.css`, `main.min.js`.
- **Used by:** `/blog` navigation link.
- **Exports:** None.
- **Walkthrough:**
  - `1–39`: `<head>` with `BreadcrumbList` JSON-LD and `/blog` canonical.
  - `115–176`: Hero with breadcrumb and responsive 5-card grid linking to each post.
  - `180–337`: Synced footer.
- **State and data handled:** Static.
- **Environment variables:** None.
- **Safe to change? What could break:** Add a new `<article>` card here whenever a new post is added.

---

## `blog/fiber-broadband-vs-mobile-hotspot-silchar.html`
- **Type and line count:** HTML5 document, 334 lines.
- **Purpose:** Guide comparing FTTH fiber broadband and 4G/5G mobile hotspots in Silchar.
- **Imports:** `styles.min.css`, `components.min.css`, `main.min.js`.
- **Used by:** `/blog/fiber-broadband-vs-mobile-hotspot-silchar`.
- **Walkthrough:** `1–46` head + `BlogPosting`/`BreadcrumbList` schema; `123–171` article body (answer-first summary, latency, upload bandwidth, power backup, sources, `/broadband` & `/contact` CTA); `174–332` synced footer.
- **Safe to change? What could break:** Replace `[Awaiting named author & first-hand Silchar speed-test data]` (`132`) once owner supplies author/data.

---

## `blog/how-many-cctv-cameras-home-shop-silchar.html`
- **Type and line count:** HTML5 document, 332 lines.
- **Purpose:** Practical CCTV camera count and DVR/NVR storage sizing guide for Silchar homes and shops.
- **Imports:** `styles.min.css`, `components.min.css`, `main.min.js`.
- **Used by:** `/blog/how-many-cctv-cameras-home-shop-silchar`.
- **Walkthrough:** `1–46` head + `BlogPosting`/`BreadcrumbList` schema; `123–169` article body linking to `/cctv` and `/contact`; `172–330` synced footer.
- **Safe to change? What could break:** Replace `[Awaiting named author & real Silchar site-survey photos]` (`132`) when available.

---

## `blog/hikvision-vs-dahua-vs-cp-plus-assam.html`
- **Type and line count:** HTML5 document, 332 lines.
- **Purpose:** Brand comparison of Hikvision, Dahua, and CP Plus for Assam's monsoon and power conditions.
- **Imports:** `styles.min.css`, `components.min.css`, `main.min.js`.
- **Used by:** `/blog/hikvision-vs-dahua-vs-cp-plus-assam`.
- **Walkthrough:** `1–46` head + schema; `123–169` article body (IP66/IP67 weatherproofing, low-light colour night vision, `/cctv` & `/contact` CTA); `172–330` synced footer.
- **Safe to change? What could break:** Replace `[Awaiting named author & field service notes]` (`132`) when available.

---

## `blog/why-office-wifi-drops-vlan-access-points.html`
- **Type and line count:** HTML5 document, 332 lines.
- **Purpose:** Explains why office Wi-Fi drops under load and how Cat6 PoE access points and VLANs solve it.
- **Imports:** `styles.min.css`, `components.min.css`, `main.min.js`.
- **Used by:** `/blog/why-office-wifi-drops-vlan-access-points`.
- **Walkthrough:** `1–46` head + schema; `123–169` article body (repeater drawbacks, IEEE 802.1Q VLAN isolation, `/networking` & `/contact` CTA); `172–330` synced footer.
- **Safe to change? What could break:** Replace `[Awaiting named author & office network case note]` (`132`) when available.

---

## `blog/what-to-check-before-signing-amc-barak-valley.html`
- **Type and line count:** HTML5 document, 332 lines.
- **Purpose:** Checklist for evaluating broadband and CCTV Annual Maintenance Contracts (AMCs).
- **Imports:** `styles.min.css`, `components.min.css`, `main.min.js`.
- **Used by:** `/blog/what-to-check-before-signing-amc-barak-valley`.
- **Walkthrough:** `1–46` head + schema; `123–169` article body (comprehensive vs. non-comprehensive AMC, preventive checks, `/cctv#amc`, `/terms`, `/contact` CTA); `172–330` synced footer.
- **Safe to change? What could break:** Replace `[Awaiting named author & sample AMC checklist notes]` (`132`) when available.

---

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

---

# 04 — `api/` Folder

## `api/contact.js`
- **Type and line count:** Node.js (CommonJS) Vercel Serverless Function, 109 lines.
- **Purpose:** Receives enquiry form `POST` requests at `/api/contact`, validates fields, blocks spam/floods, and forwards valid enquiries to Google Forms.
- **Imports (depends on):** Node.js built-in `fetch` and `URLSearchParams` (no external npm packages).
- **Used by:** `initEnquiryForm()` in `assets/js/main.js:704` (`fetch('/api/contact', ...)`).
- **Exports:** `module.exports = async function handler(req, res)` (`30`).
- **Functions:**
  - `isRateLimited(ip)` (`12–23`): In-memory sliding-window rate limiter (`Map`) allowing max 5 requests per 15 minutes (`9-10`) per IP. Side effect: mutates `ipHits` `Map`.
  - `sanitize(val, maxLen = 500)` (`25–28`): Trims string values and truncates to `maxLen`.
  - `handler(req, res)` (`30–109`):
    1. Rejects non-`POST` with `405` (`31–34`).
    2. Extracts client IP from `x-forwarded-for` and checks `isRateLimited` (`429` if exceeded, `36–43`).
    3. Checks honeypot `body.website_url` (`400` if non-empty, `48–50`) and timing `body._form_ts` (`400` if `< 1500 ms`, `53–56`).
    4. Extracts and sanitizes `entry.*` fields (`58–69`).
    5. Validates `name` (>= 2 chars), `phone` (10 digits or 12 starting with `91`), optional `email`, and `service` (`71–85`), returning `400` with `fields` map on error.
    6. Encodes `URLSearchParams` and `POST`s to `GOOGLE_FORM_URL` (`6–7`, `87–108`), returning `200 { ok: true }` or `502` on upstream/network failure.
- **State and data handled:** Transient in-memory `ipHits` Map (resets on serverless cold start); forwards form `entry.*` values to Google Forms.
- **Environment variables:** None (hardcodes `GOOGLE_FORM_URL` at line `6-7`).
- **Safe to change? What could break:**
  - **CRITICAL FINDING:** The `entry.*` field IDs read in `api/contact.js:58-69` (e.g., `entry.1879300756` for name, `entry.2072681512` for phone) **do not match** the `entry.*` `name` attributes in `index.html:717-854` and `contact.html:225-362` (e.g., `entry.2017955908` for name, `entry.1532056414` for phone). As a result, live submissions from the HTML form to `/api/contact` will fail validation with `400` because `body['entry.1879300756']` is undefined! (See `15_RISKS_AND_UNKNOWNS.md`.)

---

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

---

# 04 — `scripts/` Folder

Node.js build, sync, and one-off maintenance utilities. None of these run in production; they are developer CLI scripts.

---

## `scripts/sync_components.js`
- **Type and line count:** Node.js script, 81 lines.
- **Purpose:** Injects `components/header.html` and `components/footer.html` into all 17 HTML files between `<!-- HEADER_START -->`/`<!-- HEADER_END -->` and `<!-- FOOTER_START -->`/`<!-- FOOTER_END -->`.
- **Imports:** `fs`, `path`.
- **Used by:** Developers after editing `components/header.html` or `components/footer.html`.
- **Walkthrough:** `1–16` loads header/footer partials; `18–36` defines the 17 target HTML files; `56–99` replaces/wraps `<header>` and `<footer>` blocks and writes modified files.
- **Safe to change? What could break:** Add any new HTML page to `htmlFiles` (`18–36`) or its header/footer won't sync.

## `scripts/generate_sitemap.js`
- **Type and line count:** Node.js script, 88 lines.
- **Purpose:** Generates `sitemap.xml` from all indexable `.html` files using clean URLs and real file `mtime` dates.
- **Imports:** `fs`, `path`.
- **Used by:** `npm run build:sitemap` (`package.json:5`) and `npm run build`.
- **Functions:** `collectHtmlFiles(dir, relBase)` (`11–26`), `toCleanUrl(relPath)` (`28–34`), `getPriorityAndFreq(relPath)` (`36–47`).
- **Walkthrough:** Excludes `404.html`, `500.html`, `search.html`, and non-page dirs (`7–8`); skips any HTML containing `noindex` (`53`); formats `<url>` entries (`59–75`) and writes `sitemap.xml` (`86`).
- **Safe to change? What could break:** Update `BASE_URL` (`5`) if domain changes.

## `scripts/inject_critical_css.js`
- **Type and line count:** Node.js script, 378 lines.
- **Purpose:** Legacy one-off script that minified an inline critical CSS block with `clean-css` and injected it into the original 7 root HTML pages.
- **Imports:** `fs`, `path`, `clean-css`.
- **Safe to change? What could break:** Currently hardcodes 7 root HTML paths (`328–336`) and unversioned `styles.min.css` (`353`). Not part of `npm run build`.

## `scripts/optimize_images.js`
- **Type and line count:** Node.js script, 70 lines.
- **Purpose:** Uses `sharp` to generate `logo_trans_136.webp`, `hero-graphic-420.webp`, `hero-graphic-840.webp`, and `brands/*_160.webp` from source PNG/JPEG/JPG files.
- **Imports:** `sharp`, `fs`, `path`.
- **Safe to change? What could break:** Run manually (`node scripts/optimize_images.js`) when adding new brand logos or hero art.

## `scripts/convert_map.js`
- **Type and line count:** Node.js script, 12 lines.
- **Purpose:** One-off `sharp` script that converted a local brain-artifact PNG into `assets/img/map_placeholder.webp`.
- **Safe to change? What could break:** Contains a hardcoded machine-specific `srcPath` (`4`); historical utility only.

## `scripts/replace_tagembed.js`
- **Type and line count:** Node.js script, 19 lines.
- **Purpose:** One-off script that replaced a Tagembed `<iframe>` in `index.html` with the `#tagembed-container` placeholder `<div>`.
- **Safe to change? What could break:** Historical utility only.

## `scripts/update_fonts.js`
- **Type and line count:** Node.js script, 25 lines.
- **Purpose:** One-off script that changed Google Fonts `display=swap` to `display=optional` in the original 7 HTML files.
- **Safe to change? What could break:** Historical utility only.

## `scripts/update_index.js`
- **Type and line count:** Node.js script, 151 lines.
- **Purpose:** One-off script used during an earlier refactor of `index.html` (hero picture, brands track, aria-labels, typewriter, map placeholder, Tagembed container).
- **Safe to change? What could break:** Historical utility only; do not re-run blindly as it targets older HTML patterns.

---

# 04 — Root Config & Metadata Files

## `vercel.json`
- **Type and line count:** JSON config, 63 lines.
- **Purpose:** Configures Vercel hosting: root output directory (`"."`, line `2`), `"cleanUrls": true` (`3`), `"trailingSlash": false` (`4`), security headers (`Strict-Transport-Security`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Content-Security-Policy` at `9–34`), `X-Robots-Tag: noindex, follow` on `/search` (`37–44`), and 1-year `immutable` caching on `/assets/*` and `/brands/*` (`46–61`).
- **Safe to change? What could break:** Tightening `Content-Security-Policy` (`31`) without allowing `fonts.googleapis.com`, `fonts.gstatic.com`, `docs.google.com`, or `'unsafe-inline'` will break fonts, inline critical CSS, or embeds.

## `package.json`
- **Type and line count:** JSON manifest, 15 lines.
- **Purpose:** Defines npm scripts (`build:css`, `build:js`, `build:sitemap`, `build` at `2–7`) and packages (`sharp`, `clean-css-cli`, `uglify-js`).
- **Safe to change? What could break:** Vercel runs `npm run build` automatically on deploy.

## `robots.txt`
- **Type and line count:** Crawler policy text file, 78 lines.
- **Purpose:** Grants crawl access to search engines (`Googlebot`, `Bingbot`, `Slurp`, `DuckDuckBot`) and AI search/training bots (`OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`, `GPTBot`, `ClaudeBot`, `Google-Extended`, `Applebot-Extended`, `CCBot`, `meta-externalagent`), blocks `/api/` and `/search` across every group, and declares `Sitemap: https://www.nilakshithenterprise.com/sitemap.xml` (`78`).

## `sitemap.xml` & `sitemap.xsl`
- **`sitemap.xml`** (93 lines): Auto-generated list of 14 canonical URLs (clean URLs, no `.html`, real `mtime` `lastmod`) styled by `sitemap.xsl`.
- **`sitemap.xsl`** (165 lines): XSL stylesheet rendering `sitemap.xml` as a human-readable HTML table in browsers. *(Note: `sitemap.xsl:125` still references legacy domain `https://nilakshithenterprise.in/` in its descriptive text.)*

## `llms.txt`
- **Type and line count:** Markdown summary, 20 lines.
- **Purpose:** Concise machine- and LLM-readable summary of Nilakshith Enterprise, key clean URLs, services, contact info, and IST hours.

## `site.webmanifest`
- **Type and line count:** Web App Manifest JSON, 29 lines.
- **Purpose:** Defines PWA metadata (`Nilakshith Enterprise`, `theme_color: #1A4FBF`) and references `/assets/img/icon-192.png`, `icon-512.png`, and `icon-512-maskable.png`.

## `.gitignore`, `skills-lock.json`, `README.md`
- **`.gitignore`** (3 lines): Excludes `node_modules/`, `.DS_Store`, `.gemini/`.
- **`skills-lock.json`** (11 lines): Records installed `seo-geo` skill hash.
- **`README.md`** (1,540 lines): High-level developer documentation and production checklist (pre-dates recent `/api/contact`, `/blog`, and `terms.html` additions).

---

# 05 — Architecture

## Architecture Style
The project uses a **Static-First JAMstack / Multi-Page Application (MPA)** architecture hosted on **Vercel**, paired with a single **Node.js Serverless Function** (`api/contact.js`):
1. **Build-Time Component & Asset Pipeline:** Shared header/footer partials (`components/`) are synced into 17 static HTML documents (`scripts/sync_components.js`), CSS and JS are minified (`clean-css-cli`, `uglify-js`), and `sitemap.xml` is generated (`scripts/generate_sitemap.js`).
2. **CDN Edge Delivery:** Vercel serves pre-rendered HTML with clean URLs (`vercel.json:3`), security headers (`vercel.json:9-34`), and 1-year immutable caching for `/assets/*` and `/brands/*` (`vercel.json:46-61`).
3. **Progressive Client Enhancement:** `assets/js/main.min.js` enhances static HTML with navigation drawers, FAQ accordions, client-side fuzzy search, IST business hours, consent management, and form submission.
4. **Serverless Lead Proxy:** `api/contact.js` acts as a thin validation, spam-filtering, and rate-limiting proxy in front of Google Forms.

## Layers & Boundaries
- **Presentation Layer:** Static HTML pages (`*.html`, `blog/*.html`) + `assets/css/styles.css` + `assets/css/components.css`.
- **Client Behavior Layer:** `assets/js/main.js` (DOM manipulation, `localStorage`, `fetch`).
- **API / Edge Function Layer:** `api/contact.js` (`POST /api/contact`).
- **External SaaS / Integration Layer:** Google Forms (lead storage), WhatsApp (`wa.me`), Google Maps, OpenSpeedTest, Google Fonts.

## Design Patterns
- **Build-Time Partial Injection:** Marker comments (`<!-- HEADER_START -->` / `<!-- FOOTER_START -->`) allow static HTML pages to share a single source of truth without runtime templating.
- **Design Token System:** CSS custom properties in `:root` (`assets/css/styles.css:8-95`) centralize colours, 8pt spacing, type scale, radii, and shadows.
- **Initializer Pattern (`init*`):** `assets/js/main.js` isolates each feature in a self-guarding `init*()` function that exits early if its target DOM selector is absent (`assets/js/main.js:1009-1030`).

## System & Dependency Diagrams

```mermaid
flowchart LR
  User["Visitor Browser"] -->|HTTPS GET| VercelCDN["Vercel Edge CDN (Clean URLs + Headers)"]
  VercelCDN -->|Static HTML / CSS / JS / WebP| User
  User -->|POST /api/contact| ContactAPI["Vercel Function: api/contact.js"]
  ContactAPI -->|URL-encoded POST| GoogleForms["Google Forms (Lead Inbox)"]
  User -->|wa.me deep link| WhatsApp["WhatsApp"]
  User -->|iframe embed| ThirdParty["Google Maps & OpenSpeedTest"]
```

```mermaid
flowchart TD
  Components["components/header.html & footer.html"] -->|scripts/sync_components.js| HTML["17 HTML Pages"]
  Styles["styles.css + components.css"] -->|npm run build:css| MinCSS["*.min.css"]
  MainJS["main.js"] -->|npm run build:js| MinJS["main.min.js"]
  HTML -->|scripts/generate_sitemap.js| Sitemap["sitemap.xml"]
  MinCSS --> HTML
  MinJS --> HTML
```

---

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

---

# 07 — Routes and UI

## All Routes & Screens

All routes are public (no authentication). Vercel `cleanUrls: true` (`vercel.json:3`) serves `.html` files without the extension and `308`-redirects `.html` requests.

| Route | Source File | Access | Key Components / Sections | Primary User Actions |
| :--- | :--- | :--- | :--- | :--- |
| `/` | `index.html` | Public | Hero, Stats, Brands Carousel, 6 Service Cards, How It Works, About/Map Split, Reviews `#tagembed-container`, OpenSpeedTest, `#enquiry-form`, Contact Card | Click Get Quote, navigate to services, run speed test, submit enquiry, open WhatsApp |
| `/broadband` | `broadband.html` | Public | Breadcrumb, Hero + `FUP` tooltip, Custom Plan CTA, OpenSpeedTest, 6 "What You Get" cards, 4-step Process, 8-item FAQ (`FTTH` tooltip) | Test speed, expand FAQs, request custom plan |
| `/cctv` | `cctv.html` | Public | Breadcrumb, Hero (LIVE badge), 6 "What We Offer" cards, 4-step Process, 8-sector Grid, `#amc` Basic/Premium AMC cards, 7-item FAQ | Compare Basic vs. Premium AMC, expand FAQs, request quote |
| `/networking` | `networking.html` | Public | Breadcrumb, Hero, 9 Networking cards, 8 Client-sector items, 3 "Why Choose Us" cards, 5-item FAQ | Read service scope, expand FAQs, request IT support |
| `/about` | `about.html` | Public | Breadcrumb, Hero (Est. 2022), Stats, Story + `LOGO.webp`, 10-item checklist, 6 "Why Us" cards, Mission, lazy Google Maps iframe, Coverage list | Inspect service area, click Contact/WhatsApp |
| `/contact` | `contact.html` | Public | Breadcrumb, Hero, `#enquiry-form`, Contact Info sidebar + live IST `[data-business-status]`, Map placeholder, 3 Service Quick Links | Submit enquiry form, call/WhatsApp, open Google Maps |
| `/blog` | `blog/index.html` | Public | Breadcrumb, Hero, 5-card article grid | Open any of the 5 guides |
| `/blog/<slug>` (5 posts) | `blog/*.html` | Public | Breadcrumb, Article body, Sources, Service link + CTA box | Read guide, click through to service page or `/contact` |
| `/search` | `search.html` | Public (`noindex`) | Breadcrumb, `#site-search-form`, `#search-status`, `#search-results` | Type query (supports typos), click matching result |
| `/privacy` | `privacy.html` | Public | Breadcrumb, DPDP draft notice, 7 policy sections, Cookie inventory table, `[data-open-cookie-prefs]` button | Review policy, open Cookie Preferences modal |
| `/terms` | `terms.html` | Public | Breadcrumb, Draft notice, 6 Terms sections | Review service terms |
| `/404` (any unknown path) | `404.html` | Public (`noindex`) | Search form (`/search?q=`), 6 quick-nav buttons | Search site or jump to a service |
| `/500` | `500.html` | Public (`noindex`) | Call, WhatsApp, and Home buttons | Contact support directly |

## Navigation Diagram

```mermaid
flowchart TD
  Home["/ (Home)"] --> Broadband["/broadband"]
  Home --> CCTV["/cctv & /cctv#amc"]
  Home --> Networking["/networking"]
  Home --> Blog["/blog"]
  Home --> About["/about"]
  Home --> Contact["/contact"]
  Home --> Search["/search"]
  Blog --> Post1["5 Blog Posts"]
  Post1 --> Broadband
  Post1 --> CCTV
  Post1 --> Networking
  Post1 --> Contact
  Footer["Shared Footer (All Pages)"] --> Privacy["/privacy"]
  Footer --> Terms["/terms"]
  Footer --> CookieModal["Cookie Preferences Modal"]
  Footer --> Sitemap["/sitemap.xml"]
```

## Shared Components & Styling System
- **Shared Header (`components/header.html`):** Fixed 72px desktop / 64px mobile (`56px` at `<=480px` in `components.css:294`) navbar with logo, 7 links, search icon, WhatsApp CTA, and accessible mobile drawer.
- **Shared Footer (`components/footer.html`):** 4-column dark navy (`#0F1623`) footer with live IST hours, cookie consent banner, cookie preferences modal, mobile 3-button sticky CTA (`Call Now`, `WhatsApp`, `Get Quote`), floating WhatsApp FAB, and scroll-to-top button.
- **Design System (`assets/css/styles.css:8-95`):** Brand blue `#1A4FBF`, hover `#1540A0`, accent amber `#F5A623`, surface `#F7F8FA`, `Plus Jakarta Sans` + `IBM Plex Mono`, 8pt spacing scale (`--space-1` 4px to `--space-10` 128px).

---

# 08 — API Documentation

There is **one** server endpoint in the project: `POST /api/contact`, implemented as a Vercel Serverless Function in `api/contact.js`.

## `POST /api/contact`
- **File:** `api/contact.js:30-109`
- **Authentication:** Public (no login/token); protected by honeypot (`website_url`), minimum submission time (`_form_ts >= 1500 ms`), and per-IP sliding-window rate limiting (max 5 requests per 15 minutes, `api/contact.js:9-23`).
- **Expected Input (`application/json`):**
  - `website_url` (string, must be empty — honeypot)
  - `_form_ts` (number, epoch ms when form loaded; must be `>= 1500 ms` ago)
  - `entry.1879300756` (string, **required**, `>= 2` chars — Full Name)
  - `entry.2072681512` (string, **required**, 10 digits or 12 starting with `91` — Phone)
  - `entry.2089287181` (string, optional, valid email format — Email)
  - `entry.1714851137` (string, **required** — Service)
  - `entry.1476479923`, `entry.866563003`, `entry.513621642`, `entry.1059994025`, `entry.639150257`, `entry.995022634`, `entry.2016503175`, `entry.1277069448` (optional strings)
- **Success Output (`200 OK`):**
  ```json
  { "ok": true, "message": "Enquiry submitted successfully." }
  ```
- **Error Responses:**
  - `405 Method Not Allowed`: Non-`POST` request (`31-34`).
  - `429 Too Many Requests`: Exceeded 5 submissions in 15 minutes from same IP (`39-43`).
  - `400 Bad Request`: Honeypot triggered, submitted in `< 1.5s`, or field validation failed (returns `{ ok: false, error, fields }`, `48-85`).
  - `502 Bad Gateway`: Google Forms upstream returned `>= 400` or network error (`99-108`).
- **Tables Touched:** None (no database; forwards `application/x-www-form-urlencoded` `POST` to `GOOGLE_FORM_URL` at `api/contact.js:6-7`).
- **Callers:** `initEnquiryForm()` in `assets/js/main.js:704` (used on `index.html` and `contact.html`).

> **Important Bug Note:** The `entry.*` field names in `index.html:717-854` and `contact.html:225-362` (e.g. `entry.2017955908`) do **not** match the `entry.*` keys expected by `api/contact.js:58-69` (e.g. `entry.1879300756`). See `15_RISKS_AND_UNKNOWNS.md`.

---

# 09 — Database & Persistence

This project has **no SQL or NoSQL database**. Persistence is handled by:
1. **External Lead Storage (Google Forms / Google Sheets):** `api/contact.js:6-7` forwards validated enquiry submissions via HTTPS `POST` to a Google Form (`formResponse`).
2. **In-Memory Serverless Rate-Limit Map (`api/contact.js:11`):** `ipHits` (`Map<string, number[]>`) stores request timestamps per IP for 15 minutes; resets whenever the Vercel serverless container recycles.
3. **Browser `localStorage` (`assets/js/main.js:751`):** Key `ne_consent_v1` stores `{ functional: boolean, analytics: boolean, updatedAt: string }` on the visitor's browser.

## Conceptual Data Model (ER Diagram)

```mermaid
erDiagram
  ENQUIRY_SUBMISSION {
    string name "entry.2017955908 / entry.1879300756"
    string phone "entry.1532056414 / entry.2072681512"
    string email "optional"
    string service "Broadband | CCTV | Networking"
    string address "required"
    string area "optional"
    string pincode "6 digits"
    string district "Cachar (Silchar)"
    string state "Assam"
    string timeslot "Anytime | Morning | Afternoon | Evening"
    string referral "Google Search | Social | Friend | Other"
    string customerType "New | Existing"
  }
  BROWSER_CONSENT_PREFS {
    string key "ne_consent_v1"
    boolean functional "Maps embed permission"
    boolean analytics "Analytics permission"
    string updatedAt "ISO timestamp"
  }
```
*(No relational tables, indexes, or database access rules exist in the repository.)*

---

# 10 — Feature Flows

## 1. Enquiry Form Submission
- **Flow:** User fills `#enquiry-form` (`index.html:711` or `contact.html:219`) → `serviceSelect` `change` reveals conditional fields (`main.js:550-558`) → `submit` listener (`main.js:637`) validates visible fields (`validateField`, `587-619`) → checks `navigator.onLine` (`681`) → builds JSON payload + `_form_ts` + honeypot `website_url` → `fetch('/api/contact')` (`704`) → `api/contact.js:30` checks method, IP rate limit, honeypot, timing, and fields → forwards to Google Forms (`92-97`) → returns `{ ok: true }` → UI hides `#enquiry-form` and shows `#form-success-card` (`719-725`); on error, preserves typed inputs and shows `#form-error-card` (`672-679`).

```mermaid
sequenceDiagram
  actor User
  participant Form as "#enquiry-form (main.js)"
  participant API as "POST /api/contact (api/contact.js)"
  participant GF as "Google Forms"
  User->>Form: Fill fields & click Submit
  Form->>Form: validateField() + navigator.onLine
  Form->>API: POST JSON (fields + website_url + _form_ts)
  API->>API: Rate limit, honeypot, timing, field validation
  API->>GF: POST form-urlencoded
  GF-->>API: HTTP 200
  API-->>Form: 200 { ok: true }
  Form-->>User: Show #form-success-card
```

## 2. WhatsApp Choice Modal
- **Flow:** User clicks `.wa-float` FAB (`components/footer.html:166`) → `initWhatsAppModal()` (`main.js:366`) opens `#wa-choice-modal` (`447-456`) → user picks service radio (`broadband`, `cctv`, `amc`, `networking`, `general`) + optional notes (`#wa-modal-custom-text`) → clicks `#wa-modal-submit-btn` (`486`) → builds `https://wa.me/919706817032?text=...` and opens new tab (`500-503`).

## 3. Cookie Consent & Preferences
- **Flow:** On page load, `initCookieConsent()` (`main.js:741`) reads `localStorage.getItem('ne_consent_v1')` (`774`). If missing, shows `#cookie-consent-banner` after `800ms` (`780-784`) and adds `body.cookie-banner-open` (hiding `#sticky-mobile-cta` on mobile, `components.css:842`). Clicking **Accept** or **Reject** calls `saveAndClose()` (`764-771`), persists `ne_consent_v1`, and calls `gtag('consent', 'update', ...)` (`750-759`). Clicking **Cookie Settings** in footer (`[data-open-cookie-prefs]`) opens `#cookie-prefs-modal` (`787-798`).

## 4. Client-Side Site Search (`/search`)
- **Flow:** User enters query in `#site-search-input` (`search.html:107`) or arrives with `?q=` → `initSiteSearch()` (`main.js:940`) tokenizes query, scores against hardcoded 14-item `INDEX` (`947-962`) using exact substring + `editDist() <= 1` (`964-995`), updates URL via `history.replaceState` (`1035`), and renders results or no-results card into `#search-results` (`1004-1021`).

## 5. Live IST Business Hours (`[data-business-status]`)
- **Flow:** On load, `initBusinessHours()` (`main.js:841`) formats `new Date()` in `Asia/Kolkata` (`845-852`), checks `weekday !== 'Sun'` and `09:00 <= time < 19:00` (`857-859`), and sets `.is-open` / `.is-closed` text on `[data-business-status]` in footer and `contact.html`.

## 6. Mobile Drawer, FAQ Accordion & Tooltips
- **Mobile Menu:** `initMobileMenu()` (`main.js:79-150`) toggles `.open` on `.nav-toggle`/`.nav-overlay`/`.nav-drawer`, traps Tab focus, locks body scroll, and closes on Escape or overlay click.
- **FAQ Accordion:** `initFAQ()` (`main.js:252-308`) toggles `.open` and `maxHeight` on `.faq-item__answer` (click, Space, Enter) while collapsing siblings.
- **Rich Tooltips:** `initTooltips()` (`main.js:903-935`) turns `[data-tooltip]` elements into focusable/clickable tooltip triggers dismissible via Escape or outside click.

---

# 11 — Authentication and Roles

- **User Accounts / Login:** None. All 17 HTML pages and `/api/contact` are publicly accessible without login, sessions, JWTs, or cookies.
- **Roles / Permissions:** None. Every visitor has identical read access to public pages and write access to `POST /api/contact` (subject to IP rate limiting of 5 requests / 15 minutes in `api/contact.js:9-23`).
- **Admin / Developer Access:** Managed externally via GitHub (`master` branch), Vercel dashboard, and Google Forms/Sheets ownership.

---

# 12 — Integrations and Configuration

## External Services

| Service | Purpose | Where Configured / Used | Notes |
| :--- | :--- | :--- | :--- |
| **Vercel** | Hosting, CDN, TLS, Clean URLs, Serverless Function | `vercel.json`, `api/contact.js` | Auto-deploys on push to `master` |
| **Google Forms** | Lead inbox for enquiry submissions | `api/contact.js:6-7`, `index.html:717-854`, `contact.html:225-362` | No API key; public `formResponse` POST URL |
| **WhatsApp (`wa.me`)** | Direct customer chat (`+919706817032`) | `components/header.html`, `footer.html`, `main.js:500` | Opens pre-filled chat |
| **Google Fonts** | `Plus Jakarta Sans` & `IBM Plex Mono` | HTML `<head>`, `sitemap.xsl:11` | Loaded asynchronously with `display=optional` |
| **Google Maps** | Office location links & `about.html` iframe | `about.html:420`, `components/footer.html:85` | `index.html` & `contact.html` use `map_placeholder.webp` |
| **OpenSpeedTest** | Live internet speed test widget | `index.html:687`, `broadband.html:365` | `loading="lazy"` iframe |
| **Refrens** | External link badge in footer | `components/footer.html:32-34` | Static link + WebP badge |
| **Tagembed** | Intended Google Reviews widget | `index.html:659` (`#tagembed-container`) | Container exists, but no embed script loads it |

## Environment Variables
- **None used.** Neither `api/contact.js` nor `scripts/*.js` reads `process.env`.

## Config Files Explained
- **`vercel.json` (63 lines):** Sets `"outputDirectory": "."`, `"cleanUrls": true`, `"trailingSlash": false`, HSTS/CSP/XFO/nosniff/Referrer/Permissions headers, `X-Robots-Tag: noindex, follow` on `/search`, and 1-year `immutable` cache headers on `/assets/*` and `/brands/*`.
- **`package.json` (15 lines):** Defines `build:css`, `build:js`, `build:sitemap`, and `build` scripts.
- **`robots.txt` (78 lines):** Search & AI crawler rules + `Sitemap` directive.
- **`sitemap.xml` (93 lines) & `sitemap.xsl` (165 lines):** Canonical URL index + browser XSL table view.
- **`llms.txt` (20 lines):** AI-assistant-friendly site summary.
- **`site.webmanifest` (29 lines):** PWA name, theme colour (`#1A4FBF`), and icon declarations.
- **`.gitignore` (3 lines) & `skills-lock.json` (11 lines):** Git ignore rules and agent skill lockfile.

---

# 13 — Setup and Deployment

## Prerequisites
- **Node.js** (v18+ recommended; verified on `v24.19.0`) and **npm** (verified on `11.17.0`).
- **Git** for version control.
- Optional: **Vercel CLI** (`npx vercel dev`) if testing `/api/contact` locally.

## Commands Actually Run During This Session
- `npm install` — installed 36 packages (`sharp`, `clean-css-cli`, `uglify-js`).
- `npm audit fix` — resolved high-severity `sharp`/`brace-expansion` issues.
- `node scripts/sync_components.js` — synced `components/header.html` & `components/footer.html` into all 17 HTML files.
- `npm run build` — ran `build:css`, `build:js`, and `build:sitemap` (exit code 0, generated 14 URLs in `sitemap.xml`).
- `node -c api/contact.js` — syntax-checked `api/contact.js` (exit code 0).

## Local Development & Preview
1. Install dependencies:
   ```bash
   npm install
   ```
2. Run a local static server (for HTML/CSS/JS):
   ```bash
   npx serve .
   # or: python -m http.server 8000
   ```
   *(Note: Static servers do not execute `api/contact.js`; use `npx vercel dev` to test `/api/contact` locally.)*
3. Build minified assets and `sitemap.xml` after edits:
   ```bash
   node scripts/sync_components.js
   npm run build
   ```

## Deployment (Vercel)
- Pushing to `master` on GitHub triggers an automatic Vercel build:
  1. Vercel runs `npm install` and `npm run build` (`package.json:5`).
  2. Vercel serves the root directory (`"outputDirectory": "."` in `vercel.json:2`), applies `cleanUrls: true` and headers, and deploys `api/contact.js` at `/api/contact`.

## Common Errors
- **`[STATIC_BUILD_NO_OUT_DIR] No Output Directory named "public" found`:** Fixed by `"outputDirectory": "."` in `vercel.json:2`.
- **Header/footer changes not showing on subpages:** You edited `components/header.html` or `footer.html` without running `node scripts/sync_components.js`.
- **CSS/JS changes not showing in browser:** You edited `styles.css`, `components.css`, or `main.js` without running `npm run build`.

---

# 14 — Change Guide

> "If you want to change **X**, edit these files..."

| Task | Files to Edit | Post-Edit Commands |
| :--- | :--- | :--- |
| **Change navbar links or logo** | `components/header.html` | `node scripts/sync_components.js` |
| **Change footer, phone, hours, cookie banner, or sticky mobile CTA** | `components/footer.html` | `node scripts/sync_components.js` |
| **Add a new HTML page (e.g. `/offers`)** | Create `offers.html` (copy `<head>`, `HEADER_START`/`END`, `FOOTER_START`/`END`), add `'offers.html'` to `scripts/sync_components.js:18-36`, add entry to `INDEX` in `assets/js/main.js:947-962` | `node scripts/sync_components.js && npm run build` |
| **Add a new blog post** | Create `blog/<slug>.html`, add card to `blog/index.html`, add path to `scripts/sync_components.js`, add entry to `INDEX` in `assets/js/main.js` | `node scripts/sync_components.js && npm run build` |
| **Change brand colours, fonts, or spacing** | `assets/css/styles.css:8-95` (`:root` tokens) + critical CSS in subpages if needed | `npm run build:css` |
| **Modify mobile overrides, cookie banner, or sticky CTA styles** | `assets/css/components.css` | `npm run build:css` |
| **Fix or update form validation / submission / search / hours** | `assets/js/main.js` | `npm run build:js` |
| **Fix or update `/api/contact` validation or Google Form target** | `api/contact.js` (and match `name="entry.*"` in `index.html` & `contact.html`) | Redeploy on Vercel |
| **Update security headers or cache rules** | `vercel.json` | Redeploy on Vercel |
| **Block/allow AI training crawlers** | `robots.txt` (change `Allow: /` to `Disallow: /` under `GPTBot`, `ClaudeBot`, `Google-Extended`, `Applebot-Extended`, `CCBot`, `meta-externalagent`) | Commit & push |
| **Add Google Analytics (GA4)** | `components/footer.html` or `<head>` (load `gtag.js` only when `ne_consent_v1.analytics === true` in `assets/js/main.js`) | `node scripts/sync_components.js && npm run build` |

---

# 15 — Risks, Bugs, and Unknowns

## Confirmed Bugs & Fragile Areas (with Evidence)

1. **CRITICAL — Mismatched `entry.*` Form Field IDs (`index.html` & `contact.html` vs. `api/contact.js`):**
   - `index.html:717-854` and `contact.html:225-362` send fields named `entry.2017955908` (name), `entry.1532056414` (phone), `entry.1876613078` (email), `entry.867996569` (service), `entry.973863464` (address), etc.
   - `api/contact.js:58-69` reads `entry.1879300756` (name), `entry.2072681512` (phone), `entry.2089287181` (email), `entry.1714851137` (service), etc.
   - **Impact:** Every live submission from the HTML form to `/api/contact` will fail server-side validation with `400` because the expected `entry.*` keys are `undefined` in `req.body`. *(Note: Which set of `entry.*` IDs belongs to the live Google Form at `api/contact.js:6-7` is `UNKNOWN` until tested against Google Forms.)*

2. **Broken `loadRealMap()` Click Handler (`index.html:617`, `contact.html:499`):**
   - Both pages have `onclick="loadRealMap('index')"` / `onclick="loadRealMap('contact')"` on map placeholder `<div>`s, **but `loadRealMap` is not defined anywhere in `assets/js/main.js`**. Clicking the map placeholder triggers a `ReferenceError` in the console.

3. **Empty Reviews Container (`index.html:659`):**
   - `#tagembed-container` displays `"Loading reviews..."`, but no Tagembed `<script>` is loaded in `index.html` or `assets/js/main.js`, so it stays stuck on `"Loading reviews..."`.

4. **Remaining `.html` Link in `broadband.html:340`:**
   - `<a href="contact.html?plan=custom">` triggers a `308` redirect to `/contact?plan=custom` on Vercel instead of linking directly to `/contact?plan=custom`.

5. **Conflicting Experience Claims (`index.html`, `about.html`, `cctv.html`, `networking.html`):**
   - Company founding year is `2022` (`about.html:202`, `index.html:54`, `components/footer.html:12`), yet body copy in `index.html:320,367,591`, `about.html:217,262,341`, `cctv.html:85`, and `networking.html:105,472,479` still states `"10+ Years"` / `"over a decade"`.
   - `index.html:367` and `about.html:217` still have `data-count-up="10"` starting from `0+`.

6. **Legacy Domain Reference in `sitemap.xsl:125`:**
   - `sitemap.xsl:125` links to `https://nilakshithenterprise.in/` instead of `https://www.nilakshithenterprise.com/`.

7. **In-Memory Rate Limiter (`api/contact.js:11`):**
   - `ipHits` resets on serverless cold starts and is not shared across concurrent Vercel instances.

8. **Unused/Legacy Scripts in `scripts/`:**
   - `convert_map.js`, `inject_critical_css.js`, `replace_tagembed.js`, `update_fonts.js`, and `update_index.js` are historical one-off scripts; `inject_critical_css.js` references only 7 root HTML files and unversioned CSS links.

## Open Questions for the Owner (`UNKNOWN`)
- Which set of Google Form `entry.*` IDs (`index.html` vs. `api/contact.js`) matches the live Google Form?
- Should `"10+ Years"` / `"over a decade"` copy be updated to match `Est. 2022`, or does it refer to prior team experience?
- Who is the named author for the 5 blog posts, and are real installation/team photos available?
- What are the official Facebook, Instagram, LinkedIn, and Google Business Profile URLs, GA4 Measurement ID, and Assam public holiday exceptions?
- Should AI training crawlers in `robots.txt` remain `Allow: /` or be switched to `Disallow: /`?

---

# 16 — Glossary and Learning Path

## Technical Terms (Defined in Simple English)
- **Static Site:** Web pages saved as plain `.html` files on a server/CDN rather than built on the fly by a backend for every visitor.
- **Clean URLs:** Web addresses without `.html` at the end (e.g., `/broadband` instead of `/broadband.html`), handled by `vercel.json`.
- **CDN (Content Delivery Network):** A global network of edge servers (Vercel) that caches and delivers files from a location close to the visitor.
- **Serverless Function:** A single backend JavaScript file (`api/contact.js`) that runs only when someone calls `/api/contact`, with no 24/7 server to manage.
- **Canonical URL:** The single official address of a page (`<link rel="canonical">`) so search engines do not treat `/broadband` and `/broadband.html` as duplicates.
- **JSON-LD (Schema):** Machine-readable JSON inside `<script type="application/ld+json">` that tells Google and AI engines the business name, address, hours, services, and FAQs.
- **Honeypot:** A hidden form field (`website_url`) invisible to humans; if a spam bot fills it out, the server rejects the submission.
- **Rate Limiting:** Blocking an IP address temporarily (`429`) if it sends too many requests in a short window (5 per 15 minutes in `api/contact.js`).
- **Minification:** Stripping spaces and comments from `.css` and `.js` into `.min.css` and `.min.js` so browsers download them faster.
- **DPDP Act, 2023:** India's Digital Personal Data Protection Act governing how websites collect, store, and honour user consent for personal data.

## Project-Specific Terms
- **FTTH:** Fiber to the Home — optical fiber cable run directly to a customer's premises.
- **ONT:** Optical Network Terminal — the device converting fiber light signals into Ethernet/Wi-Fi.
- **FUP:** Fair Usage Policy — monthly data cap after which some ISPs throttle speed.
- **AMC:** Annual Maintenance Contract — yearly preventive + breakdown support plan for CCTV or IT networks.
- **VLAN:** Virtual Local Area Network — logical network separation (e.g., Staff vs. Guest Wi-Fi vs. CCTV).

## Recommended Learning Path for a New Developer
1. `docs-understanding/01_OVERVIEW.md` & `03_STRUCTURE.md` — big picture and folder map.
2. `package.json` & `vercel.json` — how builds, routing, and headers work.
3. `components/header.html` & `components/footer.html` + `scripts/sync_components.js` — how shared UI is maintained.
4. `index.html` & `broadband.html` — how pages, SEO JSON-LD, and forms are structured.
5. `assets/css/styles.css` (lines `1–190`) & `assets/css/components.css` — design tokens and overrides.
6. `assets/js/main.js` — interactive UI, consent, search, and form fetch.
7. `api/contact.js` — server-side validation and Google Forms forwarding.

---

# File Reading Coverage

**Coverage: 41 / 41 first-party text/source files read completely (100%).**

## First-Party Source Files

| File | Total Lines | Lines Read | Status |
| :--- | ---: | :--- | :--- |
| `.gitignore` | 3 | 1–3 | Complete |
| `404.html` | 291 | 1–291 | Complete |
| `500.html` | 281 | 1–281 | Complete |
| `about.html` | 657 | 1–657 | Complete |
| `api/contact.js` | 109 | 1–109 | Complete |
| `assets/css/components.css` | 943 | 1–943 | Complete |
| `assets/css/styles.css` | 3308 | 1–3308 | Complete |
| `assets/js/main.js` | 1151 | 1–1151 | Complete |
| `blog/fiber-broadband-vs-mobile-hotspot-silchar.html` | 334 | 1–334 | Complete |
| `blog/hikvision-vs-dahua-vs-cp-plus-assam.html` | 332 | 1–332 | Complete |
| `blog/how-many-cctv-cameras-home-shop-silchar.html` | 332 | 1–332 | Complete |
| `blog/index.html` | 339 | 1–339 | Complete |
| `blog/what-to-check-before-signing-amc-barak-valley.html` | 332 | 1–332 | Complete |
| `blog/why-office-wifi-drops-vlan-access-points.html` | 332 | 1–332 | Complete |
| `broadband.html` | 781 | 1–781 | Complete |
| `cctv.html` | 719 | 1–719 | Complete |
| `components/footer.html` | 173 | 1–173 | Complete |
| `components/header.html` | 72 | 1–72 | Complete |
| `contact.html` | 752 | 1–752 | Complete |
| `index.html` | 1167 | 1–1167 | Complete |
| `llms.txt` | 20 | 1–20 | Complete |
| `networking.html` | 773 | 1–773 | Complete |
| `package.json` | 15 | 1–15 | Complete |
| `privacy.html` | 452 | 1–452 | Complete |
| `README.md` | 1540 | 1–1540 | Complete |
| `robots.txt` | 78 | 1–78 | Complete |
| `scripts/convert_map.js` | 12 | 1–12 | Complete |
| `scripts/generate_sitemap.js` | 88 | 1–88 | Complete |
| `scripts/inject_critical_css.js` | 378 | 1–378 | Complete |
| `scripts/optimize_images.js` | 70 | 1–70 | Complete |
| `scripts/replace_tagembed.js` | 19 | 1–19 | Complete |
| `scripts/sync_components.js` | 81 | 1–81 | Complete |
| `scripts/update_fonts.js` | 25 | 1–25 | Complete |
| `scripts/update_index.js` | 151 | 1–151 | Complete |
| `search.html` | 293 | 1–293 | Complete |
| `site.webmanifest` | 29 | 1–29 | Complete |
| `sitemap.xml` | 93 | 1–93 | Complete |
| `sitemap.xsl` | 165 | 1–165 | Complete |
| `skills-lock.json` | 11 | 1–11 | Complete |
| `terms.html` | 337 | 1–337 | Complete |
| `vercel.json` | 63 | 1–63 | Complete |

## Exclusions

| Path / Pattern | Category | Purpose |
| :--- | :--- | :--- |
| `node_modules/` | Dependencies | Installed npm packages (`sharp`, `clean-css-cli`, `uglify-js`) |
| `.git/` | VCS | Git repository metadata and commit history |
| `.agents/` | Agent Skills | Local AI skill definitions (`seo-geo`) |
| `package-lock.json` | Lockfile | Exact npm dependency tree lockfile (34,652 bytes) |
| `assets/css/styles.min.css`, `assets/css/components.min.css` | Build Output | Minified CSS generated by `cleancss` from `styles.css` and `components.css` |
| `assets/js/main.min.js` | Build Output | Minified JS generated by `uglifyjs` from `main.js` |
| `assets/img/*` | Binary / Media | WebP, PNG, JPEG, ICO, and SVG brand/hero/icon assets (20 files) |
| `brands/*` | Binary / Media | Client/partner brand logos in PNG, JPEG, JPG, and WebP (21 files) |
