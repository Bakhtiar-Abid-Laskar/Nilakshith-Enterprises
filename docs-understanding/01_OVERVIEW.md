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
