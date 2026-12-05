# 02 — Tech Stack

> **Definition:** A *tech stack* is the collection of programming languages, libraries, build tools, and hosting services used to build and run a project.

## Languages, Frameworks, Libraries & Services

| Name | Version | Category | Purpose | Where Used | Why Used | What Breaks Without It |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **HTML5** | Standard | Frontend | Semantic page structure, forms, JSON-LD metadata | All 17 `.html` files | Zero-runtime overhead, instant SSR-like delivery | No web pages exist |
| **CSS3** | Standard | Frontend | Design tokens, responsive grid/flex, animations | `assets/css/styles.css`, `components.css` | Full visual control without Tailwind/Bootstrap | Pages render unstyled |
| **JavaScript (ES2020+)** | Vanilla | Frontend | Menu, FAQ, search, consent, form fetch, IST hours | `assets/js/main.js` | Lightweight (~25 KB min) without framework bundle | Interactive UI (menu, FAQ, form, search, consent) stops working |
| **Node.js** | `>=18` (24.19.0 local) | Runtime / Backend | Runs build scripts and `/api/contact` serverless handler | `api/contact.js`, `scripts/*.js` | Built-in `fetch`, `fs`, and Vercel Node runtime | Build scripts and `/api/contact` fail |
| **sharp** | `^0.35.2` | Build / Image Tool | Resizes/converts PNG/JPEG to WebP and PWA icons | `package.json:9`, `scripts/optimize_images.js`, `convert_map.js` | Fast native image compression | Cannot regenerate WebP/PWA icons |
| **clean-css-cli** | `^5.6.3` | Build / CSS Tool | Minifies `styles.css` & `components.css` to `.min.css` | `package.json:12`, `scripts/inject_critical_css.js` | Reduces CSS transfer size | `npm run build:css` fails; `.min.css` goes stale |
| **uglify-js** | `^3.19.3` | Build / JS Tool | Minifies `main.js` to `main.min.js` | `package.json:13` | Reduces JS transfer size | `npm run build:js` fails; `main.min.js` goes stale |
| **Vercel** | Platform | Hosting / Serverless | Serves static files, clean URLs, headers, `/api/contact` | `vercel.json`, `api/contact.js` | Zero-config static + Node serverless hosting | No live hosting, no `/api/contact`, no security headers or `cleanUrls` |
| **Google Fonts** | Web API | Typography | Serves `Plus Jakarta Sans` & `IBM Plex Mono` | `<head>` of HTML pages, `sitemap.xsl:11` | Consistent brand typography | Falls back to `system-ui` / `monospace` |
| **Google Forms** | External SaaS | Lead Storage | Stores submitted enquiry form responses | `api/contact.js:6`, HTML form `entry.*` names | Free, zero-database lead collection | `/api/contact` forwarding has nowhere to store leads |
| **Google Maps** | Embed / Links | Local Maps | Location links & `about.html` map iframe | `about.html:420`, `components/footer.html:85` | Shows Silchar office location | Embedded map on `about.html` disappears |
| **OpenSpeedTest** | Widget | Utility Embed | Live internet speed test iframe | `index.html:687`, `broadband.html:365` | Lets visitors test current speed | Speed test section shows blank iframe |
| **WhatsApp (`wa.me`)** | Deep Links | Messaging | Opens pre-filled WhatsApp chat to `+919706817032` | `components/header.html`, `footer.html`, `main.js:500` | Primary instant customer chat channel | WhatsApp buttons fail to open chat |
| **Tagembed** | Planned/Partial | Reviews Widget | Container `#tagembed-container` on homepage | `index.html:659` | Intended to display Google Reviews | Container stays at "Loading reviews..." (no loader script present) |

## Manifest Dependencies (`package.json`)

| Package | Section | Version | Status |
| :--- | :--- | :--- | :--- |
| `sharp` | `dependencies` | `^0.35.2` | Used by `scripts/optimize_images.js` & `scripts/convert_map.js` (note: listed in `dependencies` instead of `devDependencies`, though only used in build/offline scripts). |
| `clean-css-cli` | `devDependencies` | `^5.6.3` | Used by `npm run build:css` and `scripts/inject_critical_css.js`. |
| `uglify-js` | `devDependencies` | `^3.19.3` | Used by `npm run build:js`. |

*No unused dependencies in `package.json`. No database, auth provider, or testing framework is installed.*
