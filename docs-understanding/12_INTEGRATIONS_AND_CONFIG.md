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
