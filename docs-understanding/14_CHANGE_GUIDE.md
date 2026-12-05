# 14 — Change Guide

> "If you want to change **X**, edit these files..."

| Task | Files to Edit | Post-Edit Commands |
| :--- | :--- | :--- |
| **Change navbar links or logo** | `components/header.html` | `node scripts/sync_components.js` |
| **Change footer, phone, hours, cookie banner, or sticky mobile CTA** | `components/footer.html` | `node scripts/sync_components.js` |
| **Add a new HTML page (e.g. `/offers`)** | Create `offers.html` (copy `<head>`, `HEADER_START`/`END`, `FOOTER_START`/`END`), add `'offers.html'` to `scripts/sync_components.js:18-36`, add entry to `INDEX` in `assets/js/main.js:947-962` | `node scripts/sync_components.js && npm run build` |
| **Add a new blog post** | Create `blog/<slug>.html`, add card to `blog/index.html`, add path to `scripts/sync_components.js`, add entry to `INDEX` in `assets/js/main.js` | `node scripts/sync_components.js && npm run build` |
| **Change brand colours, fonts, or spacing** | `assets/css/styles.css:8-95` (`:root` tokens) + critical CSS in subpages if needed | `npm run build:css` |
| **Modify mobile overrides, cookie banner, or sticky CTA styles** | `assets/css/components.css` | `npm run build:css` |
| **Fix or update form validation / submission / search / hours** | `assets/js/main.js` | `npm run build:js` |
| **Fix or update `/api/contact` validation or Google Form target** | `api/contact.js` (and match `name="entry.*"` in `index.html` & `contact.html`) | Redeploy on Vercel |
| **Update security headers or cache rules** | `vercel.json` | Redeploy on Vercel |
| **Block/allow AI training crawlers** | `robots.txt` (change `Allow: /` to `Disallow: /` under `GPTBot`, `ClaudeBot`, `Google-Extended`, `Applebot-Extended`, `CCBot`, `meta-externalagent`) | Commit & push |
| **Add Google Analytics (GA4)** | `components/footer.html` or `<head>` (load `gtag.js` only when `ne_consent_v1.analytics === true` in `assets/js/main.js`) | `node scripts/sync_components.js && npm run build` |
