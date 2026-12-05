# 04 — `scripts/` Folder

Node.js build, sync, and one-off maintenance utilities. None of these run in production; they are developer CLI scripts.

---

## `scripts/sync_components.js`
- **Type and line count:** Node.js script, 81 lines.
- **Purpose:** Injects `components/header.html` and `components/footer.html` into all 17 HTML files between `<!-- HEADER_START -->`/`<!-- HEADER_END -->` and `<!-- FOOTER_START -->`/`<!-- FOOTER_END -->`.
- **Imports:** `fs`, `path`.
- **Used by:** Developers after editing `components/header.html` or `components/footer.html`.
- **Walkthrough:** `1–16` loads header/footer partials; `18–36` defines the 17 target HTML files; `56–99` replaces/wraps `<header>` and `<footer>` blocks and writes modified files.
- **Safe to change? What could break:** Add any new HTML page to `htmlFiles` (`18–36`) or its header/footer won't sync.

## `scripts/generate_sitemap.js`
- **Type and line count:** Node.js script, 88 lines.
- **Purpose:** Generates `sitemap.xml` from all indexable `.html` files using clean URLs and real file `mtime` dates.
- **Imports:** `fs`, `path`.
- **Used by:** `npm run build:sitemap` (`package.json:5`) and `npm run build`.
- **Functions:** `collectHtmlFiles(dir, relBase)` (`11–26`), `toCleanUrl(relPath)` (`28–34`), `getPriorityAndFreq(relPath)` (`36–47`).
- **Walkthrough:** Excludes `404.html`, `500.html`, `search.html`, and non-page dirs (`7–8`); skips any HTML containing `noindex` (`53`); formats `<url>` entries (`59–75`) and writes `sitemap.xml` (`86`).
- **Safe to change? What could break:** Update `BASE_URL` (`5`) if domain changes.

## `scripts/inject_critical_css.js`
- **Type and line count:** Node.js script, 378 lines.
- **Purpose:** Legacy one-off script that minified an inline critical CSS block with `clean-css` and injected it into the original 7 root HTML pages.
- **Imports:** `fs`, `path`, `clean-css`.
- **Safe to change? What could break:** Currently hardcodes 7 root HTML paths (`328–336`) and unversioned `styles.min.css` (`353`). Not part of `npm run build`.

## `scripts/optimize_images.js`
- **Type and line count:** Node.js script, 70 lines.
- **Purpose:** Uses `sharp` to generate `logo_trans_136.webp`, `hero-graphic-420.webp`, `hero-graphic-840.webp`, and `brands/*_160.webp` from source PNG/JPEG/JPG files.
- **Imports:** `sharp`, `fs`, `path`.
- **Safe to change? What could break:** Run manually (`node scripts/optimize_images.js`) when adding new brand logos or hero art.

## `scripts/convert_map.js`
- **Type and line count:** Node.js script, 12 lines.
- **Purpose:** One-off `sharp` script that converted a local brain-artifact PNG into `assets/img/map_placeholder.webp`.
- **Safe to change? What could break:** Contains a hardcoded machine-specific `srcPath` (`4`); historical utility only.

## `scripts/replace_tagembed.js`
- **Type and line count:** Node.js script, 19 lines.
- **Purpose:** One-off script that replaced a Tagembed `<iframe>` in `index.html` with the `#tagembed-container` placeholder `<div>`.
- **Safe to change? What could break:** Historical utility only.

## `scripts/update_fonts.js`
- **Type and line count:** Node.js script, 25 lines.
- **Purpose:** One-off script that changed Google Fonts `display=swap` to `display=optional` in the original 7 HTML files.
- **Safe to change? What could break:** Historical utility only.

## `scripts/update_index.js`
- **Type and line count:** Node.js script, 151 lines.
- **Purpose:** One-off script used during an earlier refactor of `index.html` (hero picture, brands track, aria-labels, typewriter, map placeholder, Tagembed container).
- **Safe to change? What could break:** Historical utility only; do not re-run blindly as it targets older HTML patterns.
