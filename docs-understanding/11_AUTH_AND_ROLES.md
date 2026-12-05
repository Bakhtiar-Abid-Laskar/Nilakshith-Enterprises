# 11 — Authentication and Roles

- **User Accounts / Login:** None. All 17 HTML pages and `/api/contact` are publicly accessible without login, sessions, JWTs, or cookies.
- **Roles / Permissions:** None. Every visitor has identical read access to public pages and write access to `POST /api/contact` (subject to IP rate limiting of 5 requests / 15 minutes in `api/contact.js:9-23`).
- **Admin / Developer Access:** Managed externally via GitHub (`master` branch), Vercel dashboard, and Google Forms/Sheets ownership.
