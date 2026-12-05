# 10 — Feature Flows

## 1. Enquiry Form Submission
- **Flow:** User fills `#enquiry-form` (`index.html:711` or `contact.html:219`) → `serviceSelect` `change` reveals conditional fields (`main.js:550-558`) → `submit` listener (`main.js:637`) validates visible fields (`validateField`, `587-619`) → checks `navigator.onLine` (`681`) → builds JSON payload + `_form_ts` + honeypot `website_url` → `fetch('/api/contact')` (`704`) → `api/contact.js:30` checks method, IP rate limit, honeypot, timing, and fields → forwards to Google Forms (`92-97`) → returns `{ ok: true }` → UI hides `#enquiry-form` and shows `#form-success-card` (`719-725`); on error, preserves typed inputs and shows `#form-error-card` (`672-679`).

```mermaid
sequenceDiagram
  actor User
  participant Form as "#enquiry-form (main.js)"
  participant API as "POST /api/contact (api/contact.js)"
  participant GF as "Google Forms"
  User->>Form: Fill fields & click Submit
  Form->>Form: validateField() + navigator.onLine
  Form->>API: POST JSON (fields + website_url + _form_ts)
  API->>API: Rate limit, honeypot, timing, field validation
  API->>GF: POST form-urlencoded
  GF-->>API: HTTP 200
  API-->>Form: 200 { ok: true }
  Form-->>User: Show #form-success-card
```

## 2. WhatsApp Choice Modal
- **Flow:** User clicks `.wa-float` FAB (`components/footer.html:166`) → `initWhatsAppModal()` (`main.js:366`) opens `#wa-choice-modal` (`447-456`) → user picks service radio (`broadband`, `cctv`, `amc`, `networking`, `general`) + optional notes (`#wa-modal-custom-text`) → clicks `#wa-modal-submit-btn` (`486`) → builds `https://wa.me/919706817032?text=...` and opens new tab (`500-503`).

## 3. Cookie Consent & Preferences
- **Flow:** On page load, `initCookieConsent()` (`main.js:741`) reads `localStorage.getItem('ne_consent_v1')` (`774`). If missing, shows `#cookie-consent-banner` after `800ms` (`780-784`) and adds `body.cookie-banner-open` (hiding `#sticky-mobile-cta` on mobile, `components.css:842`). Clicking **Accept** or **Reject** calls `saveAndClose()` (`764-771`), persists `ne_consent_v1`, and calls `gtag('consent', 'update', ...)` (`750-759`). Clicking **Cookie Settings** in footer (`[data-open-cookie-prefs]`) opens `#cookie-prefs-modal` (`787-798`).

## 4. Client-Side Site Search (`/search`)
- **Flow:** User enters query in `#site-search-input` (`search.html:107`) or arrives with `?q=` → `initSiteSearch()` (`main.js:940`) tokenizes query, scores against hardcoded 14-item `INDEX` (`947-962`) using exact substring + `editDist() <= 1` (`964-995`), updates URL via `history.replaceState` (`1035`), and renders results or no-results card into `#search-results` (`1004-1021`).

## 5. Live IST Business Hours (`[data-business-status]`)
- **Flow:** On load, `initBusinessHours()` (`main.js:841`) formats `new Date()` in `Asia/Kolkata` (`845-852`), checks `weekday !== 'Sun'` and `09:00 <= time < 19:00` (`857-859`), and sets `.is-open` / `.is-closed` text on `[data-business-status]` in footer and `contact.html`.

## 6. Mobile Drawer, FAQ Accordion & Tooltips
- **Mobile Menu:** `initMobileMenu()` (`main.js:79-150`) toggles `.open` on `.nav-toggle`/`.nav-overlay`/`.nav-drawer`, traps Tab focus, locks body scroll, and closes on Escape or overlay click.
- **FAQ Accordion:** `initFAQ()` (`main.js:252-308`) toggles `.open` and `maxHeight` on `.faq-item__answer` (click, Space, Enter) while collapsing siblings.
- **Rich Tooltips:** `initTooltips()` (`main.js:903-935`) turns `[data-tooltip]` elements into focusable/clickable tooltip triggers dismissible via Escape or outside click.
