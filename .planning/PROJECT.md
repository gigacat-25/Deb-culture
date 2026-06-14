# Deb Culture & Co. — Project Context

## Project Identity

**Name:** Deb Culture & Co.
**Tagline:** Global Visibility. Amplified Impact.
**Domain:** Luxury Brand Consulting & Strategic Marketing
**Current Stage:** Single-page website (MVP) → Multi-page corporate website

## What We're Building

A sophisticated multi-page marketing website for Deb Culture & Co., a luxury brand consulting firm that helps ambitious global brands scale influence, prestige, and market presence through bespoke strategic narratives.

The existing single-page site already has a polished Heritage Cinematic design system — dark charcoal canvas, emerald green, oxblood, and champagne gold palette with Playfair Display / Montserrat typography. We're converting this into a proper multi-page architecture where each section becomes its own dedicated page with expanded content.

## Tech Stack

- **Frontend:** Vanilla HTML5, CSS3, JavaScript (no frameworks)
- **Design System:** Custom CSS design tokens (variables), utility classes, responsive grid
- **Fonts:** Google Fonts — Playfair Display (headlines), Montserrat (body), Material Symbols (icons)
- **Hosting:** Static site (Netlify/Vercel/Cloudflare Pages compatible)
- **Form Handling:** Client-side validation (future: serverless function or third-party endpoint)

## Key Constraints

1. **No frameworks** — Keep it vanilla HTML/CSS/JS for simplicity and zero build step
2. **Shared design system** — All pages share the same CSS and JS base
3. **Luxury aesthetic** — Maintain the premium, editorial, cinematic brand feel
4. **No backend** — Static site only; contact form uses client-side handling (future: serverless endpoint)
5. **Mobile responsive** — All pages must work on mobile using existing responsive breakpoints

## Design System Reference

- **Colors:** Emerald (`#062c1f`), Oxblood (`#4a0404`), Champagne (`#c5a059`), Charcoal canvas (`#131410`)
- **Typography:** Playfair Display (headlines, serif), Montserrat (body, sans-serif)
- **Spacing:** Section padding 160px desktop, container max 1440px
- **Components:** Service cards, metric cells, timeline steps, modal overlay, editorial lines, corner accents
- **Animation:** IntersectionObserver reveal on scroll with staggered delays
