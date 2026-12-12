# Master SEO, Local SEO & GEO Overhaul Report — Nilakshith Enterprise

**Website:** `https://nilakshithenterprise.com/`  
**Primary Market:** Silchar (Rangirkhari HQ), Cachar District, Barak Valley, Assam, India  
**Audit & Implementation Date:** December 12, 2026

---

## 1. Initial SEO & Technical Issues Discovered (Phase 1 Audit)

1. **Canonical Domain Mismatch (`www.` vs. Apex):** Live Vercel production serves `HTTP 200` on `https://nilakshithenterprise.com/` and `HTTP 308` redirecting `https://www.nilakshithenterprise.com/` to `https://nilakshithenterprise.com/`. However, `SITE.url`, `metadataBase`, `BLOG_POSTS`, `sitemap.ts`, `robots.ts`, and `llms.txt` all pointed to `https://www.nilakshithenterprise.com`, causing canonical/redirect conflicts across every page and sitemap URL.
2. **Discontinued Broadband URL Handling:** `next.config.ts` redirected `/broadband` and `/broadband.html` (`308`) to the generic `/services` hub (which also lists Solar, Web, and Mobile Apps), and `/blog/fiber-broadband-vs-mobile-hotspot-silchar` returned `404` instead of `410 Gone`.
3. **Conflicting & Stale `public/llms.txt`:** A stale `public/llms.txt` existed alongside `src/app/llms.txt/route.ts`, still referencing "five core services" and `www.nilakshithenterprise.com`.
4. **Broadband Terminology Leakage:** `GEO_AI_SEARCH_MAINTENANCE_CHECKLIST.md` still referenced `"Silchar broadband uplink options"`, and `src/content/services.ts` lacked clear positioning distinguishing commercial LAN/WAN/AP networking from discontinued ISP/broadband services.
5. **Under-Optimized Local Commercial Metadata & H1s:** Homepage `<title>` (`IT, CCTV, Web & Solar Solutions in Silchar | Nilakshith`) and `<h1>` (`Technology Solutions. Built Around Your Business.`) lacked clear priority for CCTV installation/AMC and IT networking in Silchar. Service page `<h1>` elements lacked `"in Silchar"`, and `Contact Information` on `/contact` used `<h3>` directly inside a section before a section-level `<h2>`.
6. **Fragmented Blog & Schema Graph:** `src/app/blog/page.tsx` duplicated card metadata outside `src/content/blog.ts`, `ServicePageTemplate.tsx` lacked `WebPage` / `WebSite` / `hasOfferCatalog` schema linkage, and `BreadcrumbList` Home items mixed `SITE.url` without trailing slash vs. `${SITE.url}/`.

---

## 2. Implemented Changes Summary

| Area | Files Changed | Key Changes |
|---|---|---|
| **Canonical Domain** | `src/content/site.ts`, `src/app/layout.tsx`, `src/content/blog.ts`, `src/lib/jsonld.tsx`, `src/app/sitemap.ts`, `src/app/robots.ts`, `GBP_LOCAL_CITATIONS_CHECKLIST.md` | Standardized canonical URL to `https://nilakshithenterprise.com` across all metadata, canonicals, OG tags, sitemaps, `robots.txt`, and JSON-LD `@id`s. |
| **410 Gone & Redirects** | `next.config.ts`, `src/proxy.ts`, `src/lib/goneResponse.ts` | Removed `/broadband` & `/broadband.html` redirects to `/services`. Added Next.js 16 `Proxy` handler returning `HTTP 410 Gone` + `X-Robots-Tag: noindex, nofollow` for `/broadband`, `/broadband.html`, `/blog/fiber-broadband-vs-mobile-hotspot-silchar`, and `.html`. Preserved `308` redirects for `/cctv`, `/networking`, `/search`, and valid `.html` routes. |
| **Broadband Cleanup** | `public/llms.txt` (deleted), `GEO_AI_SEARCH_MAINTENANCE_CHECKLIST.md`, `src/content/services.ts`, `src/content/certificates.ts`, `src/app/llms.txt/route.ts`, `src/app/llms-full.txt/route.ts` | Removed stale `public/llms.txt`, scrubbed `"broadband uplink options"`, clarified Airtel partner copy and commercial LAN/AP networking wording. |
| **Priority Services & On-Page SEO** | `src/content/services.ts`, `src/components/ServicePageTemplate.tsx`, `src/app/page.tsx`, `src/app/services/page.tsx`, `src/app/about/page.tsx`, `src/app/contact/page.tsx`, `src/app/projects/page.tsx`, `src/app/certifications/page.tsx` | Prioritized CCTV & Security (`01`) and IT Networking (`02`); optimized unique titles, descriptions, H1s, Quick Answer blocks, audience/area-served context, WhatsApp/quote CTAs, and `<h2>` hierarchy on `/contact`. |
| **Schema Markup** | `src/lib/jsonld.tsx`, `src/components/ServicePageTemplate.tsx`, `src/app/privacy/page.tsx`, `src/app/terms/page.tsx` | Added `buildWebPageNode` (with `SpeakableSpecification` where appropriate), linked `hasOfferCatalog` items to service URLs, standardized `BreadcrumbList` Home URL (`https://nilakshithenterprise.com/`), and enriched `BlogPosting` & `Service` schemas. |
| **Blog & Internal Linking** | `src/content/blog.ts`, `src/app/blog/page.tsx`, `src/app/blog/[slug]/page.tsx` | Unified blog index/detail source of truth, added 2 new guides (`dvr-vs-nvr-cctv-system-guide-silchar` and `office-lan-wan-vlan-network-setup-guide`), added service-to-guide & guide-to-service contextual links and `<ConvergingCta />` on posts. |
| **Automated Guards & Tests** | `tests/seo-overhaul.test.ts`, `e2e/migration.spec.ts`, `e2e/redesign.spec.ts` | Added Vitest & Playwright assertions for apex canonicals, `410 Gone` responses, `308` redirects, zero duplicate titles/descriptions, zero discontinued broadband terms, and Axe accessibility across new blog routes. |

---

## 3. Deleted, 410 Gone & Redirected URLs

| Legacy URL | Action | HTTP Status | Reason |
|---|---|---|---|
| `/broadband` | **410 Gone** (`src/proxy.ts`) | `410` + `X-Robots-Tag: noindex, nofollow` | Broadband/ISP service permanently discontinued with no replacement. |
| `/broadband.html` | **410 Gone** (`src/proxy.ts`) | `410` + `X-Robots-Tag: noindex, nofollow` | Legacy static broadband URL permanently discontinued. |
| `/blog/fiber-broadband-vs-mobile-hotspot-silchar` | **410 Gone** (`src/proxy.ts`) | `410` + `X-Robots-Tag: noindex, nofollow` | Discontinued broadband comparison article. |
| `/blog/fiber-broadband-vs-mobile-hotspot-silchar.html` | **410 Gone** (`src/proxy.ts`) | `410` + `X-Robots-Tag: noindex, nofollow` | Legacy `.html` discontinued broadband article. |
| `/cctv`, `/cctv.html` | **Permanent Redirect** (`next.config.ts`) | `308` → `/cctv-security` | Genuine replacement service page. |
| `/networking`, `/networking.html` | **Permanent Redirect** (`next.config.ts`) | `308` → `/network-infrastructure` | Genuine replacement service page. |
| `/search`, `/search.html` | **Permanent Redirect** (`next.config.ts`) | `308` → `/services` | Legacy static site search retired in favor of services hub. |
| `/index.html`, `/about.html`, `/contact.html`, `/privacy.html`, `/terms.html`, `/blog.html`, `/blog/index.html`, active `/blog/<slug>.html` | **Permanent Redirect** (`next.config.ts`) | `308` → clean App Router path | Legacy static `.html` extension cleanup. |

---

## 4. Keyword Mapping & Updated Page Metadata

> **Search Volume Note:** Google Search Console / Keyword Planner APIs were not connected in this environment; keyword intent and phrasing below reflect researched local commercial/informational intent for Silchar, Cachar, and Barak Valley rather than claimed search-volume figures.

| Route | Primary Keyword | Secondary Keywords | Intent | SEO Title | H1 | Conversion Objective |
|---|---|---|---|---|---|---|
| `/` | CCTV & IT networking services in Silchar | Nilakshith Enterprise, CCTV installation Silchar, IT support Silchar, solar Silchar | Commercial / Navigational | `Nilakshith Enterprise \| CCTV & IT Networking Services in Silchar` | `CCTV, IT Networking & Tech Solutions. Silchar, Assam.` | Quote form, Call, WhatsApp |
| `/services` | IT & CCTV services in Silchar | security camera service Silchar, LAN networking Silchar, web design Silchar | Commercial | `CCTV, IT Networking, Web & Solar Services in Silchar \| Nilakshith` | `CCTV, IT Networking, Web & Solar Services in Silchar` | Route to service / survey |
| `/cctv-security` | CCTV camera installation in Silchar | CCTV AMC services Silchar, IP camera installation Silchar, CCTV maintenance Silchar | Transactional / Commercial | `CCTV Camera Installation & AMC in Silchar \| Nilakshith` | `CCTV Camera Installation & AMC Services in Silchar` | Site survey / AMC quote |
| `/network-infrastructure` | IT networking services in Silchar | LAN/WAN infrastructure Silchar, structured Cat6 cabling, router switch configuration | Transactional / Commercial | `IT Networking & LAN Infrastructure in Silchar \| Nilakshith` | `IT Networking & LAN/WAN Infrastructure in Silchar` | Network survey / quote |
| `/it-support` | IT support services in Silchar | office IT AMC Silchar, computer hardware repair Silchar | Commercial | `IT Support & Office AMC Services in Silchar \| Nilakshith` | `IT Support & Office AMC Services in Silchar` | IT AMC / support visit |
| `/website-design` | Website design in Silchar | business website development Silchar, WordPress e-commerce Silchar | Commercial | `Website Design & Development in Silchar \| Nilakshith` | `Website Design & Development in Silchar` | Web project quote |
| `/mobile-app-development` | Mobile app development in Silchar | Android iOS app development Assam, booking app Silchar | Commercial | `Mobile App Development in Silchar \| Nilakshith Enterprise` | `Mobile App Development in Silchar` | App discovery enquiry |
| `/solar-energy` | Solar energy installation in Silchar | rooftop solar Silchar, on-grid hybrid solar Cachar | Commercial | `Solar Energy & Rooftop Solar in Silchar \| Nilakshith` | `Solar Energy & Rooftop Solar Installation in Silchar` | Solar site assessment |
| `/about` | Nilakshith Enterprise Silchar | Rangirkhari IT engineering team, Barak Valley tech company | Navigational / Trust | `About Nilakshith Enterprise \| CCTV & IT Team in Silchar` | `IT, Security, Web & Solar Solutions for Silchar` | Trust -> Contact |
| `/contact` | Contact Nilakshith Enterprise Silchar | Nilakshith Enterprise phone number, Rangirkhari Silchar office | Transactional | `Contact Nilakshith Enterprise Silchar \| Call or Request Quote` | `Get IT, Security, Web & Solar Support in Barak Valley` | Direct enquiry / Call / WhatsApp |
| `/projects` | CCTV and networking projects Silchar | server rack build Assam, rooftop solar installation Silchar | Trust / Commercial | `CCTV, Network & Solar Projects in Silchar \| Nilakshith` | `Projects & Installations` | Request similar build |
| `/certifications` | Nilakshith Enterprise certifications | Bharti Airtel partner Silchar, APN Solar partner, Cisco CCNA | Trust / E-E-A-T | `Certifications & Engineering Credentials \| Nilakshith` | `Certifications & Partner Recognition` | Credential verification |
| `/blog` | CCTV and IT networking guides Silchar | CCTV camera guide Silchar, office VLAN guide, AMC checklist | Informational | `CCTV, IT Networking & AMC Guides in Silchar \| Nilakshith Blog` | `CCTV, IT Networking & AMC Guides for Silchar` | Educate -> Service CTA |
| `/blog/how-many-cctv-cameras-home-shop-silchar` | how many CCTV cameras for home or shop | CCTV blind spot checklist, 4 camera DVR storage | Informational | `How Many CCTV Cameras Does a Home or Shop Need? \| Nilakshith` | `How Many CCTV Cameras Does a Home or Shop in Silchar Actually Need?` | `/cctv-security` + survey |
| `/blog/hikvision-vs-dahua-vs-cp-plus-assam` | Hikvision vs Dahua vs CP Plus Assam | weatherproof IP67 CCTV monsoon Silchar | Commercial Investigation | `Hikvision vs. Dahua vs. CP Plus in Assam \| Nilakshith` | `Hikvision vs. Dahua vs. CP Plus: Which CCTV System Suits Assam's Climate?` | `/cctv-security` + quote |
| `/blog/dvr-vs-nvr-cctv-system-guide-silchar` | DVR vs NVR CCTV system | PoE IP camera vs HD coaxial Silchar | Informational | `DVR vs NVR: Which CCTV System Fits Your Property? \| Nilakshith` | `DVR vs NVR: Which CCTV System Should You Choose in Silchar?` | `/cctv-security` + quote |
| `/blog/why-office-wifi-drops-vlan-access-points` | office wireless drops VLAN fix | ceiling PoE access points Silchar | Informational | `Why Office Wireless Drops & How VLANs Fix It \| Nilakshith` | `Why Office Wireless Drops Under Load — And How VLANs & Access Points Fix It` | `/network-infrastructure` |
| `/blog/office-lan-wan-vlan-network-setup-guide` | office networking setup guide Silchar | difference between LAN and WAN, Cat6 rack setup | Informational | `Office Networking Setup Guide: LAN, WAN & Cabling \| Nilakshith` | `Office Networking Setup Guide: LAN, WAN, Switches & Structured Cabling` | `/network-infrastructure` |
| `/blog/what-to-check-before-signing-amc-barak-valley` | CCTV and IT AMC checklist | comprehensive vs non-comprehensive AMC | Commercial Investigation | `What to Check Before Signing an AMC Contract \| Nilakshith` | `What to Check Before Signing an IT or CCTV AMC Contract` | `/cctv-security#amc` / `/it-support` |

---

## 5. Structured Data, Local SEO, GEO & Sitemap/Robots Status

- **JSON-LD (`src/lib/jsonld.tsx`):** Every public route emits a single unified `@graph` referencing stable `@id`s (`https://nilakshithenterprise.com/#business`, `#website`, `#webpage`, `BreadcrumbList`, plus route-specific `Service` with `hasOfferCatalog`, `FAQPage`, `AboutPage`, `ContactPage`, `CollectionPage`/`ImageGallery`, `EducationalOccupationalCredential`, and `BlogPosting`).
- **Verified NAP Only:** `Nilakshith Enterprise`, `+91 97068 17032`, `nilakshithenterprise@gmail.com`, `Kathal Road, Near Maharishi Vidyamandir, Rangirkhari, Silchar, Assam 788005` (`24.8025006, 92.7847028`), GSTIN `18AMXPD3978P1ZV`, Est. `2022`. Zero fabricated reviews, ratings, certifications, or branch addresses.
- **Sitemap (`src/app/sitemap.ts`):** Dynamically serves **28** canonical `https://nilakshithenterprise.com` URLs (all public pages, 6 services, 7 project case studies, certifications, 6 blog guides, privacy, terms). Excludes `/broadband*`, `/design`, `/3d-lab`, `/api/*`, and `/search`.
- **`robots.txt` (`src/app/robots.ts`):** Allows `Googlebot`, `Bingbot`, `OAI-SearchBot`, `ChatGPT-User`, `Claude-SearchBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`, and `*`; disallows `/api/`; declares `Sitemap: https://nilakshithenterprise.com/sitemap.xml`.
- **GEO (`llms.txt` & `llms-full.txt`):** Served dynamically from `src/app/llms.txt/route.ts` and `src/app/llms-full.txt/route.ts` with answer-first service summaries, FAQs, verified credentials, and field installations; stale `public/llms.txt` deleted.

---

## 6. Content Calendar & Off-Page Local Authority Plan (Phases 10 & 15)

### Recommended Editorial Calendar (1–2 Original Guides / Month)

1. **Month 1:** *CCTV Surveillance Storage & UPS Backup Sizing for Assam Power Cuts* → link to `/cctv-security`
2. **Month 2:** *Router & Firewall Security Basics for Small Offices, Clinics & Coaching Institutes* → link to `/network-infrastructure`
3. **Month 3:** *Common Office LAN & Switch Bottlenecks (and How Port Labeling Speeds Troubleshooting)* → link to `/network-infrastructure` & `/it-support`
4. **Month 4:** *On-Grid vs. Hybrid Rooftop Solar in Barak Valley: Load & Net-Metering Checklist* → link to `/solar-energy`

### Ethical Local Citation & Authority Checklist (Manual Owner Execution)

Use `GBP_LOCAL_CITATIONS_CHECKLIST.md` verbatim across:
- Google Business Profile (primary: `Computer support and services` / `IT Consultant`; secondary: `Security system installation service`, `Computer networking service`, `Website designer`, `Solar energy system service`)
- Bing Places for Business (`bingplaces.com`) & Apple Business Connect (`businessconnect.apple.com`)
- Reputable Indian business directories (IndiaMART, Justdial, Sulekha — Silchar / Cachar)
- Manufacturer/distributor partner listings (APN Solar / Bharti Airtel partner verification where applicable)
- **Never** purchase backlinks, create fake local addresses, or incentivize/fabricate Google reviews.

---

## 7. Remaining Manual External Actions (Google Search Console & Production)

1. **Deploy Updated Build to Vercel** and verify on production `https://nilakshithenterprise.com/`:
   - `curl -sI https://nilakshithenterprise.com/broadband` → `410 Gone`
   - `curl -sI https://nilakshithenterprise.com/broadband.html` → `410 Gone`
   - `curl -sI https://nilakshithenterprise.com/blog/fiber-broadband-vs-mobile-hotspot-silchar` → `410 Gone`
2. **Google Search Console (Manual — No API Access Here):**
   - Verify the Domain property `nilakshithenterprise.com` (preferable over `www.` URL-prefix property, since `www.` redirects `308` to apex).
   - Submit `https://nilakshithenterprise.com/sitemap.xml` under **Sitemaps**.
   - Run **URL Inspection** → **Request Indexing** on `/`, `/cctv-security`, `/network-infrastructure`, `/services`, `/contact`, and new blog URLs.
   - Run **URL Inspection** on `/broadband` after deployment to confirm Google sees `410 Gone`, and optionally submit a temporary removal under **Removals** if old broadband snippets still appear in SERPs.
   - Monitor **Page Indexing**, **Crawl Stats**, and **Core Web Vitals** over 2–4 weeks, and validate live JSON-LD via Google Rich Results Test and Schema.org Validator.
3. **Bing Webmaster Tools:** Submit `https://nilakshithenterprise.com/sitemap.xml` to support Bing & Copilot / ChatGPT Search discovery.

---

## 8. Validation & Broadband Keyword Audit Results

- **Unit Tests (`npm run test`):** 8 test files, 30 tests passed (`tests/seo-overhaul.test.ts`, `tests/refrens-guard.test.tsx`, `tests/api-contact.test.ts`, `tests/google-form.test.ts`, `tests/faq-accordion.test.tsx`, `tests/enquiry-form.test.tsx`, `tests/reviews.test.tsx`, `tests/projects.test.tsx`).
- **TypeScript (`npm run typecheck`) & ESLint (`npm run lint`):** Passed with 0 errors.
- **Production Build (`npm run build`):** 37 static/SSG pages + dynamic routes + `Proxy` middleware compiled cleanly.
- **Playwright E2E + Axe Accessibility (`npm run test:e2e`):** 54/54 tests passed across desktop (`1280px`) and mobile (`390px`) including zero Axe violations, zero horizontal overflow, zero console errors, `410 Gone` checks, `308` redirects, and Refrens banner integrity.
- **Rendered HTML Audit (`verify-seo.cjs` against `next start`):**
  - **22** inspected public routes returned `HTTP 200`, `lang="en"`, unique `<title>`, unique `<meta name="description">`, single `<h1>`, `https://nilakshithenterprise.com` canonical (0 `www.nilakshithenterprise.com` matches), and valid parseable JSON-LD.
  - **4/4** discontinued broadband URLs returned `HTTP 410` with `X-Robots-Tag: noindex, nofollow`.
  - **0** discontinued broadband/ISP keyword matches across all 22 rendered HTML pages, `sitemap.xml` (28 URLs), `robots.txt`, `llms.txt`, and `llms-full.txt`.
- **Source Code Scan (`src/`, `public/`, `tests/`, `e2e/`):**
  - **Discontinued service advertising:** **0** matches.
  - **Intentional guard / 410 matcher matches:** `src/proxy.ts` (`GONE_PATHS` list), `src/lib/goneResponse.ts` (comment), `tests/seo-overhaul.test.ts`, and `e2e/migration.spec.ts` (automated regression assertions).
  - **Legitimate technical networking terms (retained):** References to `LAN/WAN`, `Cat6`, `VLAN`, `optical fiber splicing`, and `commercial/enterprise wireless access points` in `src/content/services.ts`, `src/content/projects.ts`, and `src/content/blog.ts` describe premises-owned IT infrastructure rather than ISP/broadband subscriptions.
  - **Archived `legacy/` folder:** Unmodified legacy HTML archive (`legacy/broadband.html`, etc.) is excluded from Next.js builds (`tsconfig.json`, `vercel.json`) and is not deployed.

---

## 9. Known Limitations

- Live Google Search Console, Google Keyword Planner, Google Business Profile, and PageSpeed Insights field metrics require owner login/verification after production deployment and were not directly mutated from this workspace.
- Adding structured data, `llms.txt`, and on-page/GEO enhancements establishes technical eligibility and entity clarity; it does not guarantee specific Google rankings, rich results, or AI citations.
- Real customer reviews remain intentionally disabled (`REVIEWS = []` in `src/content/reviews.ts`) until verified verbatim reviews are copied from Google Business Profile.
