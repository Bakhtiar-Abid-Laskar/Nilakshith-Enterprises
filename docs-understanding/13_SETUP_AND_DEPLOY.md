# 13 — Setup and Deployment

## Prerequisites
- **Node.js** (v18+ recommended; verified on `v24.19.0`) and **npm** (verified on `11.17.0`).
- **Git** for version control.
- Optional: **Vercel CLI** (`npx vercel dev`) if testing `/api/contact` locally.

## Commands Actually Run During This Session
- `npm install` — installed 36 packages (`sharp`, `clean-css-cli`, `uglify-js`).
- `npm audit fix` — resolved high-severity `sharp`/`brace-expansion` issues.
- `node scripts/sync_components.js` — synced `components/header.html` & `components/footer.html` into all 17 HTML files.
- `npm run build` — ran `build:css`, `build:js`, and `build:sitemap` (exit code 0, generated 14 URLs in `sitemap.xml`).
- `node -c api/contact.js` — syntax-checked `api/contact.js` (exit code 0).

## Local Development & Preview
1. Install dependencies:
   ```bash
   npm install
   ```
2. Run a local static server (for HTML/CSS/JS):
   ```bash
   npx serve .
   # or: python -m http.server 8000
   ```
   *(Note: Static servers do not execute `api/contact.js`; use `npx vercel dev` to test `/api/contact` locally.)*
3. Build minified assets and `sitemap.xml` after edits:
   ```bash
   node scripts/sync_components.js
   npm run build
   ```

## Deployment (Vercel)
- Pushing to `master` on GitHub triggers an automatic Vercel build:
  1. Vercel runs `npm install` and `npm run build` (`package.json:5`).
  2. Vercel serves the root directory (`"outputDirectory": "."` in `vercel.json:2`), applies `cleanUrls: true` and headers, and deploys `api/contact.js` at `/api/contact`.

## Common Errors
- **`[STATIC_BUILD_NO_OUT_DIR] No Output Directory named "public" found`:** Fixed by `"outputDirectory": "."` in `vercel.json:2`.
- **Header/footer changes not showing on subpages:** You edited `components/header.html` or `footer.html` without running `node scripts/sync_components.js`.
- **CSS/JS changes not showing in browser:** You edited `styles.css`, `components.css`, or `main.js` without running `npm run build`.
