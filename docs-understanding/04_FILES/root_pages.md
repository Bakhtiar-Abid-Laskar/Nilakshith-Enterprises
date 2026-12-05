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
