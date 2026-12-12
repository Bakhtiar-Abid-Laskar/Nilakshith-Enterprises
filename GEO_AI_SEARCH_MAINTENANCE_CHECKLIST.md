# Monthly AI-Search (GEO) & SEO Maintenance Checklist — Nilakshith Enterprise

> Note: No website optimization can guarantee inclusion in AI Overviews or third-party AI answers. Following this monthly routine maximizes clarity, verifiability, and crawl eligibility for search and answer engines.

---

## Monthly Routine (30 Minutes / Month)

### 1. Add Real Completed Projects (`src/content/projects.ts` & `photos/`)
- [ ] Drop new verified installation photos (no customer faces, car number plates, or private address boards) into `C:\Users\bakht\Nilakshith-Enterprises\photos`.
- [ ] Add records to `content/assets-manifest.json`, run `npm run assets:process` (strips EXIF/GPS and creates responsive WebP sizes), and verify no unintended redactions are needed.
- [ ] Ensure every project entry has a truthful category, factual problem/solution summary, and verified `location` (omit location if unverified).
- [ ] Upload the same clean images to your Google Business Profile.

### 2. Audit Certificates & Expiry Dates (`src/content/certificates.ts`)
- [ ] Check all certificates on `/certifications` for upcoming expiries within 90 days.
- [ ] Renew or mark expired partner/training credentials accurately — never leave expired certificates labeled as active.

### 3. Expand Real Customer FAQs (`src/content/services.ts` & `src/app/page.tsx`)
- [ ] Note recurring pre-sales questions asked on phone calls or WhatsApp (e.g. Silchar office LAN/VLAN setup options, 5MP IP NVR storage days, Assam rooftop solar subsidy/net-metering steps).
- [ ] Add concise, factual 2–3 sentence Q&As into the relevant service page `faqs` array so both SSR HTML and `FAQPage` JSON-LD update automatically.

### 4. Sync Verified Google Reviews (`src/content/reviews.ts`)
- [ ] Check your Google Business Profile listing for new customer reviews.
- [ ] Copy only genuine, verbatim reviews (exact reviewer name, star rating, exact review text) into `src/content/reviews.ts` and update `GOOGLE_RATING_SUMMARY` (`verified: true`).

### 5. Monitor Indexing & Search Health
- [ ] Open **Google Search Console**: check `Coverage / Pages` indexing status, `Enhancements` (FAQ, Breadcrumbs), and `/sitemap.xml` fetch status (`26+` URLs).
- [ ] Open **Bing Webmaster Tools**: confirm sitemap ingestion and URL inspection (feeds Bing Search, Microsoft Copilot, and ChatGPT Search index signals).
- [ ] Confirm `/llms.txt` and `/llms-full.txt` load cleanly after any new service or project updates.
