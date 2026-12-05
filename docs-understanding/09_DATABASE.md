# 09 — Database & Persistence

This project has **no SQL or NoSQL database**. Persistence is handled by:
1. **External Lead Storage (Google Forms / Google Sheets):** `api/contact.js:6-7` forwards validated enquiry submissions via HTTPS `POST` to a Google Form (`formResponse`).
2. **In-Memory Serverless Rate-Limit Map (`api/contact.js:11`):** `ipHits` (`Map<string, number[]>`) stores request timestamps per IP for 15 minutes; resets whenever the Vercel serverless container recycles.
3. **Browser `localStorage` (`assets/js/main.js:751`):** Key `ne_consent_v1` stores `{ functional: boolean, analytics: boolean, updatedAt: string }` on the visitor's browser.

## Conceptual Data Model (ER Diagram)

```mermaid
erDiagram
  ENQUIRY_SUBMISSION {
    string name "entry.2017955908 / entry.1879300756"
    string phone "entry.1532056414 / entry.2072681512"
    string email "optional"
    string service "Broadband | CCTV | Networking"
    string address "required"
    string area "optional"
    string pincode "6 digits"
    string district "Cachar (Silchar)"
    string state "Assam"
    string timeslot "Anytime | Morning | Afternoon | Evening"
    string referral "Google Search | Social | Friend | Other"
    string customerType "New | Existing"
  }
  BROWSER_CONSENT_PREFS {
    string key "ne_consent_v1"
    boolean functional "Maps embed permission"
    boolean analytics "Analytics permission"
    string updatedAt "ISO timestamp"
  }
```
*(No relational tables, indexes, or database access rules exist in the repository.)*
