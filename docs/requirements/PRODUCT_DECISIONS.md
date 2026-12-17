# Product Decisions Log

**Document Version:** 1.1.0  
**Date:** 2026-12-17  
**Status:** Draft — Awaiting Owner Approval  
**Related Documents:** [SRS.md](./SRS.md) · [DESIGN_REQUIREMENTS.md](./DESIGN_REQUIREMENTS.md) · [TECHNICAL_ARCHITECTURE.md](./TECHNICAL_ARCHITECTURE.md) · [TRACEABILITY_MATRIX.md](./TRACEABILITY_MATRIX.md)

---

## 1. Purpose

This document records the revised product, scope, UX, and technical architecture decisions for the **Personal Developer Portfolio SPA (`v1.1.0`)**. It explains why the original v1.0.0 scope was substantially simplified and captures the remaining open questions requiring owner approval.

### Status Legend

| Status | Meaning |
| :--- | :--- |
| **Confirmed (Constraint)** | Derived directly from the owner's revised product vision and constraints. |
| **Recommended** | Proposed architecture/UX approach aligned with the minimal SPA scope; awaiting owner sign-off. |
| **Open** | Requires explicit owner confirmation before final copy/assets are locked. |

---

## 2. Core Product & Scope Decisions

### PD-001: Product Positioning — Minimal, Visually Impressive Single-Page Portfolio
- **Status:** Confirmed (Constraint)
- **Decision:** Position the website as a **minimal, visually impressive single-page personal developer portfolio SPA** prioritizing **advanced UI/UX, sophisticated animations, clear presentation, and simplicity** over platform breadth.
- **Alternatives Considered:**
  1. *Multi-route engineering platform with case-study CMS, search, and backend APIs (v1.0.0)*: Excessive authoring, maintenance, and architectural overhead for a personal portfolio.
  2. *Bare static HTML résumé*: Lacks visual craft, modern interactive polish, and project presentation quality.
- **Rationale:** Exceptional visual craft, hierarchy, and smooth interactions leave a stronger impression on recruiters and engineers than complex feature bloat.

### PD-002: Strict Content Accuracy, Placeholder Policy & Publishing Approval
- **Status:** Confirmed (Constraint)
- **Decision:** Zero fabricated project descriptions, technology stacks, completion statuses, professional titles, employment dates, metrics, certifications, or achievements. All unconfirmed items remain marked `[PLACEHOLDER: ...]`, project statuses are included where useful, and **explicit owner approval is required before publishing any personal or project information**.
- **Rationale:** Preserves credibility and ensures nothing unverified or speculative enters public view.

### PD-003: Project Showcase Scope — Simplified Card Presentation (Array Order, Optional Fields)
- **Status:** Confirmed (Constraint)
- **Decision:** Showcase selected projects directly within the **Projects** section using clean cards built from a minimal model (`title`, `description`, `technologies`, plus optional `image`, `repoUrl`, `demoUrl`, `status`, and `featured`). Render projects in natural array order rather than maintaining a separate `order` field, and handle unavailable links or images gracefully. **Remove** dedicated `/projects/[slug]` routes, MDX case studies, lightbox modals, category/tech filtering, and keyword search.
- **Alternatives Considered:**
  1. *Dedicated `/projects/[slug]` pages + search + cross-filtering*: Useful only for large archives (10+ projects); adds routing, authoring, and UI clutter to a curated 5-project showcase.
- **Rationale:** A curated set of 5 projects is immediately scannable on one page without forcing visitors to click through filters or secondary routes.

### PD-004: Skills Presentation — Clean Categorized Groupings (No Percentage Bars or Cross-Filtering)
- **Status:** Confirmed (Constraint)
- **Decision:** Organize skills into understandable categories (Languages, Frameworks & Libraries, Databases, Tools & Platforms, AI / Core Technologies) using clean visual badges/icons. **Prohibit** arbitrary percentage bars, numeric scores, and interactive skill-to-project cross-filtering.
- **Rationale:** Clean groupings communicate capability honestly and quickly without subjective proficiency meters or unnecessary filter state.

### PD-005: Content Storage — Simple Static TypeScript Data (`src/data/*.ts`)
- **Status:** Recommended (Aligned with Simplicity Constraint)
- **Decision:** Store profile, projects, and skills in plain, strongly typed TypeScript files (`src/data/profile.ts`, `src/data/projects.ts`, `src/data/skills.ts`). **Remove** MDX parsing, Zod build-time validation pipelines, repository filesystem adapters, headless CMS, and admin dashboards.
- **Rationale:** TypeScript's compiler (`tsc --noEmit`) already validates object shapes and status unions (`'completed' | 'ongoing' | 'experimental'`) with zero runtime dependencies or build complexity.

### PD-006: Contact Mechanism — Direct Email (`mailto:`) & Verified Social Links
- **Status:** Confirmed (Constraint)
- **Decision:** Provide direct contact actions in the **Contact** section: owner email with `mailto:` link and verified professional social links (GitHub, LinkedIn, etc.), treating a click-to-copy email button as an optional enhancement. **Remove** the backend Contact API (`POST /api/contact`), Resend integration, Cloudflare Turnstile, and IP rate limiting.
- **Rationale:** Eliminates backend infrastructure, API keys, and bot-protection failure modes while keeping outreach instant and reliable.

### PD-007: Optional Resume / CV Action
- **Status:** Confirmed (Constraint)
- **Decision:** Support an optional `"Download Resume"` CTA controlled by a single `profile.resume` config (`enabled`, `url`, `fileName`) referencing a static PDF in `public/`. Omit the CTA cleanly when no verified résumé is ready yet.
- **Rationale:** Avoids dead links prior to launch while making the résumé available with a one-line config flip once ready.

### PD-008: Strict Five-Section Single-Page Structure
- **Status:** Confirmed (Constraint)
- **Decision:** Limit the SPA to **exactly five primary sections**: **Hero**, **About Me**, **Projects**, **Skills**, and **Contact** (plus sticky Navbar and minimal Footer). Present HiLCoE (2027) education and iCog Labs experience highlights **compactly inside About Me**, removing standalone Experience timeline, Education, and Achievements sections.
- **Rationale:** Creates a tight, cohesive narrative where visitors see everything important in one smooth scroll without section sprawl.

---

## 3. Technical & Visual Decisions

### PD-009: Frontend Stack — React + TypeScript + Vite + Tailwind CSS
- **Status:** Recommended
- **Decision:** Build the SPA using **React + TypeScript + Vite + Tailwind CSS** (replacing Next.js App Router).
- **Alternatives Considered:**
  1. *Next.js App Router (v1.0.0)*: Valuable for multi-page SSR/RSC, API routes, and MDX publishing, all of which are now out of scope; introduces unnecessary framework complexity for a 5-section static SPA.
- **Rationale:** Vite + React + TypeScript + Tailwind CSS provides ultra-fast builds, clean SPA structure, zero server overhead, and effortless deployment to any static host.

### PD-010: Motion System — Consistent Motion Language & Full Reduced-Motion Respect
- **Status:** Recommended
- **Decision:** Use **Motion** (`motion/react`) + restrained CSS transitions as a unified animation language, treating the eight animation categories (`ANIM-01`–`ANIM-08`) as a design reference applied selectively rather than on every section. Keep Hero content immediately visible, avoid continuous decorative movement unless clearly valuable, prioritize mobile performance, and suppress **all nonessential motion** (not just positional transitions) under `prefers-reduced-motion: reduce`. **Exclude** Three.js/WebGL, GSAP, interactive 2D canvas visualizations, excessive parallax, and custom cursors.
- **Rationale:** Delivers refined entrance reveals, selective card staggers, and tactile interactions from one cohesive library while preserving mobile smoothness and accessibility.

### PD-011: Dual Theme Architecture — Modern Hybrid Light & Dark Modes
- **Status:** Confirmed (Constraint)
- **Decision:** Design intentionally distinct **Light Mode** and **Dark Mode** palettes under the **Modern Hybrid** visual direction—using crisp structural contrast and soft shadows in Light Mode and rich tonal stepping in Dark Mode (never a naive inversion). Detect OS `prefers-color-scheme` initially, persist overrides in `localStorage`, apply via synchronous `<head>` inline script to prevent FOUC, and animate manual switches smoothly and restrainedly.
- **Rationale:** Replaces `next-themes` cleanly in a Vite SPA while guaranteeing zero flash and WCAG 2.1 AA contrast in both themes.

### PD-012: Removal of Analytics & Unnecessary External Services
- **Status:** Confirmed (Constraint)
- **Decision:** Do not include analytics infrastructure, third-party tracking scripts, or external backend dependencies in the MVP.
- **Rationale:** Keeps the SPA lean, private, and free of unnecessary external services.

---

## 4. Unresolved Decisions & Questions for Stakeholder

The following questions require owner confirmation to finalize content and launch configuration (obsolete `OQ-009` and `OQ-010` from v1.0.0 have been removed):

| ID | Topic | Question / Decision Needed | Impact Area |
| :--- | :--- | :--- | :--- |
| **OQ-001** | Personal Identity | What exact Full Name, preferred headline (e.g., `"Software Engineer & AI Systems Builder"`), and short Hero introduction should be published? | Hero, SEO `<title>`/`<meta>`, Footer |
| **OQ-002** | Contact & Socials | What email address, GitHub URL, LinkedIn URL, and optional verified profiles should be displayed? | Hero, Contact, Footer |
| **OQ-003** | iCog Labs Highlights | What exact role title, dates/timeframe, and approved 1–3 sentence highlight (respecting any NDA) should appear in **About Me**? | About Me |
| **OQ-004** | HiLCoE Education Details | What is the exact degree title (e.g., `B.Sc. in Software Engineering`) and start year alongside Expected Graduation `2027`? | About Me |
| **OQ-005** | Seed Projects Details | For each of the 5 seed projects (DAFTECH / Event Ticketing, AI Recommendation & Semantic Search, Django E-Commerce, C#/.NET Income & Expense, React Interactive Games), what are the approved description, verified technologies, optional status (`completed` / `ongoing` / `experimental`), optional GitHub URL, optional live demo URL, and optional preview image? | Projects Section |
| **OQ-006** | Resume PDF Availability | Is a verified PDF résumé ready to include at launch, or should `resume.enabled` stay `false` initially? | Hero / Navbar |
| **OQ-007** | Hosting & Custom Domain | Which static host (e.g., Cloudflare Pages, Vercel, Netlify, GitHub Pages) and domain URL (for canonical/OG metadata) do you prefer? | SEO Metadata, Deployment |
| **OQ-008** | Default Theme Fallback | When a visitor's OS/browser reports no `prefers-color-scheme` preference, should the default fallback be **Dark Mode** or **Light Mode**? (Recommended: Dark Mode fallback while honoring OS preference first.) | Theme Initialization |
