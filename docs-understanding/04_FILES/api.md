# 04 — `api/` Folder

## `api/contact.js`
- **Type and line count:** Node.js (CommonJS) Vercel Serverless Function, 109 lines.
- **Purpose:** Receives enquiry form `POST` requests at `/api/contact`, validates fields, blocks spam/floods, and forwards valid enquiries to Google Forms.
- **Imports (depends on):** Node.js built-in `fetch` and `URLSearchParams` (no external npm packages).
- **Used by:** `initEnquiryForm()` in `assets/js/main.js:704` (`fetch('/api/contact', ...)`).
- **Exports:** `module.exports = async function handler(req, res)` (`30`).
- **Functions:**
  - `isRateLimited(ip)` (`12–23`): In-memory sliding-window rate limiter (`Map`) allowing max 5 requests per 15 minutes (`9-10`) per IP. Side effect: mutates `ipHits` `Map`.
  - `sanitize(val, maxLen = 500)` (`25–28`): Trims string values and truncates to `maxLen`.
  - `handler(req, res)` (`30–109`):
    1. Rejects non-`POST` with `405` (`31–34`).
    2. Extracts client IP from `x-forwarded-for` and checks `isRateLimited` (`429` if exceeded, `36–43`).
    3. Checks honeypot `body.website_url` (`400` if non-empty, `48–50`) and timing `body._form_ts` (`400` if `< 1500 ms`, `53–56`).
    4. Extracts and sanitizes `entry.*` fields (`58–69`).
    5. Validates `name` (>= 2 chars), `phone` (10 digits or 12 starting with `91`), optional `email`, and `service` (`71–85`), returning `400` with `fields` map on error.
    6. Encodes `URLSearchParams` and `POST`s to `GOOGLE_FORM_URL` (`6–7`, `87–108`), returning `200 { ok: true }` or `502` on upstream/network failure.
- **State and data handled:** Transient in-memory `ipHits` Map (resets on serverless cold start); forwards form `entry.*` values to Google Forms.
- **Environment variables:** None (hardcodes `GOOGLE_FORM_URL` at line `6-7`).
- **Safe to change? What could break:**
  - **CRITICAL FINDING:** The `entry.*` field IDs read in `api/contact.js:58-69` (e.g., `entry.1879300756` for name, `entry.2072681512` for phone) **do not match** the `entry.*` `name` attributes in `index.html:717-854` and `contact.html:225-362` (e.g., `entry.2017955908` for name, `entry.1532056414` for phone). As a result, live submissions from the HTML form to `/api/contact` will fail validation with `400` because `body['entry.1879300756']` is undefined! (See `15_RISKS_AND_UNKNOWNS.md`.)
