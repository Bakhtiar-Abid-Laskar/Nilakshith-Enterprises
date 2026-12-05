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
