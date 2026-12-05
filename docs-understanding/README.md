# Nilakshith Enterprise — Project Understanding Index

Complete, read-only architecture and onboarding documentation generated from direct inspection of all **41 first-party files** (100% file coverage).

## Documents
- [01_OVERVIEW.md](01_OVERVIEW.md) — Purpose, user types, features, and current state
- [02_TECH_STACK.md](02_TECH_STACK.md) — Languages, tools, hosting, and `package.json` dependencies
- [03_STRUCTURE.md](03_STRUCTURE.md) — Full folder tree, dependencies, and naming conventions
- **04_FILES/** — File-by-file walkthroughs:
  - [root_pages.md](04_FILES/root_pages.md) (`index.html`, `broadband.html`, `cctv.html`, `networking.html`, `about.html`, `contact.html`, `privacy.html`, `terms.html`, `404.html`, `500.html`, `search.html`)
  - [blog.md](04_FILES/blog.md) (`blog/index.html` + 5 guides)
  - [components.md](04_FILES/components.md) (`components/header.html`, `components/footer.html`)
  - [api.md](04_FILES/api.md) (`api/contact.js`)
  - [assets.md](04_FILES/assets.md) (`assets/js/main.js`, `assets/css/styles.css`, `assets/css/components.css`)
  - [scripts.md](04_FILES/scripts.md) (`scripts/*.js`)
  - [config_and_meta.md](04_FILES/config_and_meta.md) (`vercel.json`, `package.json`, `robots.txt`, `sitemap.xml`, `sitemap.xsl`, `llms.txt`, `site.webmanifest`, `.gitignore`, `skills-lock.json`, `README.md`)
- [05_ARCHITECTURE.md](05_ARCHITECTURE.md) — Architecture style, layers, patterns, and Mermaid diagrams
- [06_STARTUP_FLOW.md](06_STARTUP_FLOW.md) — Build/deploy flow and browser page-load sequence
- [07_ROUTES_AND_UI.md](07_ROUTES_AND_UI.md) — Every route, screen, navigation diagram, and styling system
- [08_API.md](08_API.md) — `POST /api/contact` specification and validation rules
- [09_DATABASE.md](09_DATABASE.md) — Persistence model (Google Forms, `localStorage`, in-memory rate limit) + ER diagram
- [10_FEATURE_FLOWS.md](10_FEATURE_FLOWS.md) — End-to-end flows and sequence diagram
- [11_AUTH_AND_ROLES.md](11_AUTH_AND_ROLES.md) — Public access model and rate-limiting notes
- [12_INTEGRATIONS_AND_CONFIG.md](12_INTEGRATIONS_AND_CONFIG.md) — External services, env vars (none), and config files
- [13_SETUP_AND_DEPLOY.md](13_SETUP_AND_DEPLOY.md) — Local setup, build, Vercel deploy, and common errors
- [14_CHANGE_GUIDE.md](14_CHANGE_GUIDE.md) — "If you want to change X, edit these files"
- [15_RISKS_AND_UNKNOWNS.md](15_RISKS_AND_UNKNOWNS.md) — Confirmed bugs (including form `entry.*` mismatch), dead hooks, and open questions
- [16_GLOSSARY_AND_LEARNING_PATH.md](16_GLOSSARY_AND_LEARNING_PATH.md) — Plain-English glossary and reading order
- [COVERAGE.md](COVERAGE.md) & [PROGRESS.md](PROGRESS.md) — Verification tracking
