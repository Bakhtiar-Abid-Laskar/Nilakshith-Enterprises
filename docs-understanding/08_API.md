# 08 — API Documentation

There is **one** server endpoint in the project: `POST /api/contact`, implemented as a Vercel Serverless Function in `api/contact.js`.

## `POST /api/contact`
- **File:** `api/contact.js:30-109`
- **Authentication:** Public (no login/token); protected by honeypot (`website_url`), minimum submission time (`_form_ts >= 1500 ms`), and per-IP sliding-window rate limiting (max 5 requests per 15 minutes, `api/contact.js:9-23`).
- **Expected Input (`application/json`):**
  - `website_url` (string, must be empty — honeypot)
  - `_form_ts` (number, epoch ms when form loaded; must be `>= 1500 ms` ago)
  - `entry.1879300756` (string, **required**, `>= 2` chars — Full Name)
  - `entry.2072681512` (string, **required**, 10 digits or 12 starting with `91` — Phone)
  - `entry.2089287181` (string, optional, valid email format — Email)
  - `entry.1714851137` (string, **required** — Service)
  - `entry.1476479923`, `entry.866563003`, `entry.513621642`, `entry.1059994025`, `entry.639150257`, `entry.995022634`, `entry.2016503175`, `entry.1277069448` (optional strings)
- **Success Output (`200 OK`):**
  ```json
  { "ok": true, "message": "Enquiry submitted successfully." }
  ```
- **Error Responses:**
  - `405 Method Not Allowed`: Non-`POST` request (`31-34`).
  - `429 Too Many Requests`: Exceeded 5 submissions in 15 minutes from same IP (`39-43`).
  - `400 Bad Request`: Honeypot triggered, submitted in `< 1.5s`, or field validation failed (returns `{ ok: false, error, fields }`, `48-85`).
  - `502 Bad Gateway`: Google Forms upstream returned `>= 400` or network error (`99-108`).
- **Tables Touched:** None (no database; forwards `application/x-www-form-urlencoded` `POST` to `GOOGLE_FORM_URL` at `api/contact.js:6-7`).
- **Callers:** `initEnquiryForm()` in `assets/js/main.js:704` (used on `index.html` and `contact.html`).

> **Important Bug Note:** The `entry.*` field names in `index.html:717-854` and `contact.html:225-362` (e.g. `entry.2017955908`) do **not** match the `entry.*` keys expected by `api/contact.js:58-69` (e.g. `entry.1879300756`). See `15_RISKS_AND_UNKNOWNS.md`.
