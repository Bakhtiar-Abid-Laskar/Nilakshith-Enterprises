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
