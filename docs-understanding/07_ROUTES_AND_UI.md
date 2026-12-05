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
