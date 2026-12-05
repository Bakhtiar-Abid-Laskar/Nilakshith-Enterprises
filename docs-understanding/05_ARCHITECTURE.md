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
