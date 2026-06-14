# Deb Culture & Co. — Roadmap

## Milestone 1: Multi-Page Corporate Website ✅ COMPLETED

### Phase 01: Foundation & Shared Infrastructure ✅
**Goal:** Establish the multi-page project structure, extract shared components.

Plans:
- [x] 01-01-PLAN.md — Extract shared infrastructure → **DONE**

### Phase 02: Individual Pages with Rich Content ✅
**Goal:** Create dedicated pages for Heritage, Services, Impact, Process, Contact.

Plans:
- [x] 02-01-PLAN.md — Heritage & Services pages → **DONE**
- [x] 02-02-PLAN.md — Impact & Process pages → **DONE**
- [x] 02-03-PLAN.md — Contact page & form enhancements → **DONE**

### Phase 03: Integration, Navigation & Polish ✅
**Goal:** Wire all pages together, mobile menu, responsive validation, final polish.

Plans:
- [x] 03-01-PLAN.md — Cross-page navigation, mobile menu, polish → **DONE**

---

## Milestone 2: Custom Headless CMS

### Phase 04: CMS Backend, Database & API
**Goal:** Build the headless CMS backend — Express.js server with SQLite database, JWT authentication, full REST API for all 6 page types, media upload support, and data seeding from existing site content.

**Requirements:** [CMS-01, CMS-02, CMS-03, CMS-04, CMS-05]

**Plans:** 1 plan

Plans:
- [ ] 04-01-PLAN.md — Backend server, database schema, API endpoints, auth, seeding

### Phase 05: Admin Panel
**Goal:** Build a branded admin interface for content management — login page, dashboard, tabbed content editors for every content type (hero, about, services, metrics, case studies, testimonials, sectors, process phases, contact info), and a media library with upload support.

**Requirements:** [ADM-01, ADM-02, ADM-03, ADM-04]

**Plans:** 1 plan

Plans:
- [ ] 05-01-PLAN.md — Admin login, dashboard, content editors, media uploader

### Phase 06: Frontend CMS Integration
**Goal:** Connect the public website to the CMS API — add a data-fetching layer that renders pages from CMS content with loading states, error fallbacks, and graceful degradation when the CMS is unavailable.

**Requirements:** [INT-CMS-01, INT-CMS-02, INT-CMS-03]

**Plans:** 1 plan

Plans:
- [ ] 06-01-PLAN.md — API client, page renderers, loading states, fallback to hardcoded content
