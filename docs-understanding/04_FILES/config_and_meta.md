# 04 — Root Config & Metadata Files

## `vercel.json`
- **Type and line count:** JSON config, 63 lines.
- **Purpose:** Configures Vercel hosting: root output directory (`"."`, line `2`), `"cleanUrls": true` (`3`), `"trailingSlash": false` (`4`), security headers (`Strict-Transport-Security`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Content-Security-Policy` at `9–34`), `X-Robots-Tag: noindex, follow` on `/search` (`37–44`), and 1-year `immutable` caching on `/assets/*` and `/brands/*` (`46–61`).
- **Safe to change? What could break:** Tightening `Content-Security-Policy` (`31`) without allowing `fonts.googleapis.com`, `fonts.gstatic.com`, `docs.google.com`, or `'unsafe-inline'` will break fonts, inline critical CSS, or embeds.

## `package.json`
- **Type and line count:** JSON manifest, 15 lines.
- **Purpose:** Defines npm scripts (`build:css`, `build:js`, `build:sitemap`, `build` at `2–7`) and packages (`sharp`, `clean-css-cli`, `uglify-js`).
- **Safe to change? What could break:** Vercel runs `npm run build` automatically on deploy.

## `robots.txt`
- **Type and line count:** Crawler policy text file, 78 lines.
- **Purpose:** Grants crawl access to search engines (`Googlebot`, `Bingbot`, `Slurp`, `DuckDuckBot`) and AI search/training bots (`OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`, `GPTBot`, `ClaudeBot`, `Google-Extended`, `Applebot-Extended`, `CCBot`, `meta-externalagent`), blocks `/api/` and `/search` across every group, and declares `Sitemap: https://www.nilakshithenterprise.com/sitemap.xml` (`78`).

## `sitemap.xml` & `sitemap.xsl`
- **`sitemap.xml`** (93 lines): Auto-generated list of 14 canonical URLs (clean URLs, no `.html`, real `mtime` `lastmod`) styled by `sitemap.xsl`.
- **`sitemap.xsl`** (165 lines): XSL stylesheet rendering `sitemap.xml` as a human-readable HTML table in browsers. *(Note: `sitemap.xsl:125` still references legacy domain `https://nilakshithenterprise.in/` in its descriptive text.)*

## `llms.txt`
- **Type and line count:** Markdown summary, 20 lines.
- **Purpose:** Concise machine- and LLM-readable summary of Nilakshith Enterprise, key clean URLs, services, contact info, and IST hours.

## `site.webmanifest`
- **Type and line count:** Web App Manifest JSON, 29 lines.
- **Purpose:** Defines PWA metadata (`Nilakshith Enterprise`, `theme_color: #1A4FBF`) and references `/assets/img/icon-192.png`, `icon-512.png`, and `icon-512-maskable.png`.

## `.gitignore`, `skills-lock.json`, `README.md`
- **`.gitignore`** (3 lines): Excludes `node_modules/`, `.DS_Store`, `.gemini/`.
- **`skills-lock.json`** (11 lines): Records installed `seo-geo` skill hash.
- **`README.md`** (1,540 lines): High-level developer documentation and production checklist (pre-dates recent `/api/contact`, `/blog`, and `terms.html` additions).
