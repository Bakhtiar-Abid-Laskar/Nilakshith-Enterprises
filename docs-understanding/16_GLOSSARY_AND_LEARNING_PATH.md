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
