# Deb Culture & Co. — Project Context

## Project Identity

**Name:** Deb Culture & Co.
**Tagline:** Global Visibility. Amplified Impact.
**Domain:** Luxury Brand Consulting & Strategic Marketing
**Current Stage:** Multi-page corporate website (completed) → Building custom headless CMS

## What We're Building

### Completed: Multi-Page Corporate Website
A sophisticated 6-page marketing website with a Heritage Cinematic design system — dark charcoal canvas, emerald green, oxblood, and champagne gold palette with Playfair Display / Montserrat typography. All pages share a single `index.css` (1117 lines) and `index.js` (377 lines).

### Current: Custom Headless CMS
A tailored content management system that allows non-technical administrators to update every piece of content on the website through a branded admin panel — no code changes required.

## Tech Stack

### Frontend (Existing)
- **HTML/CSS/JS:** Vanilla — no frameworks, no build step
- **Design System:** Custom CSS design tokens, utility classes, responsive grid
- **Fonts:** Google Fonts — Playfair Display, Montserrat, Material Symbols
- **Hosting:** Static site (Netlify/Vercel/Cloudflare Pages compatible)

### CMS Backend (New)
- **Runtime:** Node.js + Express.js
- **Database:** SQLite via better-sqlite3 (zero-config, single-file, no server process)
- **Auth:** JWT (jsonwebtoken) with bcrypt password hashing
- **File Uploads:** Multer middleware
- **Validation:** express-validator

### CMS Admin Panel (New)
- **Stack:** Vanilla HTML/CSS/JS (same philosophy as public site)
- **Design:** Extends the brand design system with form-heavy patterns
- **Auth:** JWT stored in sessionStorage, sent as Bearer token

## Architecture

```
deb-culture/
├── index.html              # Public pages (6 total)
├── index.css               # Shared design system
├── index.js                # Shared JS (scroll-spy, modal, forms)
│
├── admin/                  # CMS Admin Panel
│   ├── login.html          # Admin authentication
│   ├── index.html          # Dashboard + tabbed content editors
│   ├── css/admin.css       # Admin-specific styles
│   └── js/
│       ├── admin.js        # Auth, API client, navigation
│       └── editors.js      # Content editor forms per type
│
├── server/                 # CMS Backend
│   ├── package.json
│   ├── server.js           # Express entry point
│   ├── .env                # JWT_SECRET, PORT, DB_PATH
│   ├── db/
│   │   ├── schema.sql      # Full database schema (12 tables)
│   │   └── seed.sql        # Seed with current site content
│   ├── middleware/
│   │   └── auth.js         # JWT verification middleware
│   ├── routes/
│   │   ├── auth.js         # POST /api/auth/login
│   │   ├── content.js      # GET /api/content/* (public)
│   │   ├── admin.js        # PUT /api/admin/* (authenticated)
│   │   └── media.js        # POST /api/media (upload)
│   └── uploads/            # Uploaded media files
```

## Database Schema (12 tables)

| Table | Content | Drives |
|-------|---------|--------|
| `users` | Admin accounts, password hashes | Login |
| `site_settings` | Key-value site config (name, tagline, meta) | Global |
| `hero` | Home page hero (subtitle, headline, desc, CTA, bg image) | index.html |
| `teasers` | Home page teaser sections (5 teasers linking to pages) | index.html |
| `about_content` | Brand story, mission pillars, values, quote, milestones | about.html |
| `services` | 4 service cards (icon, title, subtitle, desc, bullets) | services.html |
| `metrics` | Impact metric counters (4: markets, assets, retention, ROA) | impact.html |
| `case_studies` | 3 case studies (sector, challenge, solution, results) | impact.html |
| `testimonials` | 3 client quotes with attributions | impact.html |
| `sectors` | 6 industry sectors (name, icon, description) | impact.html, services.html |
| `process_phases` | 4 methodology phases (title, desc, bullets, deliverable) | process.html |
| `contact_info` | Offices, email, FAQ items | contact.html |
| `media` | Uploaded file metadata (filename, path, mime, size) | All pages |

## API Design

| Method | Endpoint | Auth | Purpose |
|--------|----------|------|---------|
| POST | `/api/auth/login` | No | Authenticate admin, return JWT |
| GET | `/api/content/:type` | No | Public content for all 6 page types |
| GET | `/api/content/settings` | No | Global site settings |
| PUT | `/api/admin/:type/:id?` | Yes | Update any content record |
| POST | `/api/admin/media` | Yes | Upload image file |
| DELETE | `/api/admin/media/:id` | Yes | Remove uploaded file |

## Key Constraints

1. **No frameworks on frontend** — Admin panel stays vanilla HTML/CSS/JS
2. **Zero-config database** — SQLite requires no installation, no server process
3. **Single command start** — `npm start` launches both the API and serves the admin panel
4. **Graceful fallback** — Public site works with or without the CMS running
5. **Branded admin experience** — Admin panel uses the same luxury design system
6. **Security** — JWT auth on all admin endpoints, bcrypt password hashing, input validation
