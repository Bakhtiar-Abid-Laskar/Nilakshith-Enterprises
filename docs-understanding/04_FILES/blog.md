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
