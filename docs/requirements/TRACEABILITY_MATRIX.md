# Requirements Traceability Matrix

**Document Version:** 1.1.0  
**Date:** 2026-12-17  
**Status:** Draft — Awaiting Owner Approval  
**Source of Truth:** [SRS.md](./SRS.md)  
**Related Documents:** [PRODUCT_DECISIONS.md](./PRODUCT_DECISIONS.md) · [DESIGN_REQUIREMENTS.md](./DESIGN_REQUIREMENTS.md) · [TECHNICAL_ARCHITECTURE.md](./TECHNICAL_ARCHITECTURE.md)

---

## 1. Overview & Coverage Summary

This matrix provides full traceability between every active Functional (`FR-*`) and Non-Functional (`NFR-*`) requirement in `SRS.md` (`v1.1.0`), its change status from `v1.0.0` (`Retained` vs. `Revised`), priority, target implementation phase (3-phase roadmap), corresponding sections in `DESIGN_REQUIREMENTS.md` and `TECHNICAL_ARCHITECTURE.md`, acceptance criteria, and verification method. Section 5 documents every `v1.0.0` requirement that was **Removed** or **Consolidated** during scope simplification.

| Category | v1.0.0 Count | Active in v1.1.0 | Removed / Consolidated |
| :--- | :---: | :---: | :---: |
| Functional Requirements (`FR-*`) | 57 | 30 | 27 |
| Non-Functional Requirements (`NFR-*`) | 35 | 29 | 6 |
| **Total Requirements** | **92** | **59** | **33** |

*Plus 8 Motion & Interaction Specifications (`ANIM-01`–`ANIM-08`) tracked in Section 4.*

---

## 2. Active Functional Requirements Traceability (`FR-*`)

| Req ID | Module | v1.1.0 Status | Priority | Phase | Design Ref (`DESIGN_REQUIREMENTS.md`) | Arch Ref (`TECHNICAL_ARCHITECTURE.md`) | Acceptance Criteria Summary | Planned Verification Method |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **FR-HOME-001** | Hero | Revised | Must Have | Phase 2 | `§2.2`, `§3.2 (#2 Hero)` | `§4 (Hero.tsx)`, `§5.1` | Owner name, headline, and short intro render clearly above fold on desktop & mobile without overflow or animation block | Responsive viewport & visual check |
| **FR-HOME-002** | Hero | Retained | Must Have | Phase 2 | `§3.2 (#2 Hero)`, `§4` | `§4 (Hero.tsx)`, `§6.2` | `"View My Projects"` and `"Contact Me"` CTAs `>= 44x44px`, keyboard focusable, scroll smoothly to `#projects` / `#contact` | Keyboard & click E2E check |
| **FR-HOME-003** | Hero | Revised | Must Have | Phase 2 | `§3.2 (#2 Hero)`, `§4` | `§4 (Hero.tsx)`, `§5.1` | GitHub/LinkedIn/verified social links (`rel="noopener noreferrer"` + `aria-label`); optional Resume CTA shown only when enabled | DOM attribute & config toggle check |
| **FR-ABOUT-001** | About Me | Revised | Must Have | Phase 2 | `§2.2`, `§3.2 (#3 About Me)` | `§4 (About.tsx)`, `§5.1` | Personal intro, technical interests, and what owner enjoys building (`<= 65ch`); placeholders for unconfirmed facts | Content & typography measure audit |
| **FR-ABOUT-002** | About Me | Revised | Must Have | Phase 2 | `§3.2 (#3 About Me)` | `§4 (About.tsx)`, `§5.1` | Compactly presents HiLCoE (2027) education & iCog Labs experience highlights inside About Me; zero standalone Education/Experience/Achievements sections | Section outline & DOM inspection |
| **FR-ABOUT-003** | About Me | Revised | Must Have | Phase 2 | `N/A` *(data-source rule)* | `§2.3`, `§5.1` | All About Me copy, education, and experience highlights load from `src/data/profile.ts` | Static code & data-edit verification |
| **FR-PROJECT-001** | Projects | Revised | Must Have | Phase 2 | `§3.2 (#4 Projects)` | `§5.2 (ProjectItem)` | Minimal `ProjectItem` (`title`, `description`, `technologies` required; `status`, `featured`, `image`, `repoUrl`, `demoUrl` optional) with 5 seed projects | `tsc --noEmit` + data review |
| **FR-PROJECT-002** | Projects | Revised | Should Have | Phase 2 | `§3.2 (#4 Projects)` | `§5.2 (Array order)` | Projects render in natural `src/data/projects.ts` array order with optional `featured: true` emphasis (no separate `order` field) | Visual & array-order check |
| **FR-PROJECT-003** | Projects | Revised | Should Have | Phase 2 | `§2.1`, `§3.2 (#4 Projects)` | `§4 (StatusBadge.tsx)`, `§5.2` | Where `status` is set, displays accessible badge (`Completed`, `Ongoing`, `Experimental`) via text + icon/color; omitting `status` renders cleanly | Contrast & `axe-core` audit |
| **FR-PROJECT-007** | Projects | Revised | Must Have | Phase 2 | `§3.2 (#4 Projects)`, `§4` | `§4 (ProjectCard.tsx)`, `§5.2` | Cards render optional preview image (or clean fallback frame), title, optional status, description, tech badges, and optional GitHub/Demo links without layout breakage; zero nested `<a>` tags | HTML validation + card permutation test |
| **FR-PROJECT-011** | Projects | Retained | Must Have | Phase 2 | `§2.3 (Iconography)` | `§3 (#3)`, `§4 (ProjectCard.tsx)` | External GitHub & Demo links open in new tab with `target="_blank"` + `rel="noopener noreferrer"` and external icon cue | DOM/ESLint anchor check |
| **FR-PROJECT-012** | Projects | Revised | Must Have | Phase 2 | `N/A` *(content maintenance)* | `§2.3`, `§4 (projects.ts)` | Adding, editing, or removing a project requires editing `src/data/projects.ts` (plus optional image) only | Authoring test |
| **FR-SKILL-001** | Skills | Revised | Must Have | Phase 2 | `§3.2 (#5 Skills)` | `§4 (Skills.tsx)`, `§5.3` | Skills grouped cleanly into understandable categories (Languages, Frameworks, Databases, AI/Core, Tools) from `src/data/skills.ts` | Responsive layout & content check |
| **FR-SKILL-002** | Skills | Retained | Must Have | Phase 2 | `§1.1`, `§3.2 (#5 Skills)` | `§5.3 (no proficiency fields)` | Zero percentage bars, numeric scores, or star ratings anywhere in UI | UI & code review |
| **FR-SKILL-003** | Skills | Revised | Should Have | Phase 2 | `§2.3 (Iconography)`, `§3.2 (#5)` | `§2.2 (Lucide)`, `§4 (SkillBadge.tsx)` | Clean visual badges/icons adapting cleanly between Light and Dark themes | Light & Dark visual check |
| **FR-CONTACT-001** | Contact | Revised | Must Have | Phase 2 | `§3.2 (#6 Contact)` | `§2.3`, `§4 (Contact.tsx)`, `§5.1` | Displays email (`mailto:` CTA), collaboration prompt, and verified social links (`GitHub`, `LinkedIn`); zero backend contact form/API | DOM, link & codebase audit |
| **FR-CONTACT-006** | Contact | Revised | Could Have *(Optional)* | Phase 2 | `§3.2 (#6)`, `§4`, `§5.2 (ANIM-05)` | `§2.3`, `§4 (Contact.tsx)` | Optional `"Copy Email"` enhancement copies address via Clipboard API and shows `"Copied"` + `aria-live="polite"` cue | Manual & automated clipboard check |
| **FR-RESUME-001** | Resume | Revised | Should Have | Phase 2 | `§3.2 (#1–#2)` | `§2.3`, `§4 (public/resume/)`, `§5.1` | Optional `"Download Resume"` CTA links cleanly to verified PDF asset when enabled | HTTP / download check |
| **FR-RESUME-002** | Resume | Revised | Must Have | Phase 1 | `N/A` *(config-driven rule)* | `§2.3`, `§5.1 (profile.resume)` | Single `profile.resume` config in `src/data/profile.ts` drives all résumé CTAs | Code inspection |
| **FR-RESUME-003** | Resume | Revised | Must Have | Phase 2 | `§4 (Unavailable Resume)` | `§5.1 (resume.enabled)` | When `resume.enabled` is `false`, résumé CTAs hide cleanly without broken links or layout gaps | Config toggle visual check |
| **FR-NAV-001** | Navigation | Revised | Must Have | Phase 1 | `§3.2 (#1 Header)` | `§4 (Navbar.tsx)`, `§6.2` | Sticky glass navbar with brand mark, 5-section links, optional Resume CTA, and Theme toggle; `scroll-margin-top` prevents header overlap | Scroll & anchor jump check |
| **FR-NAV-002** | Navigation | Retained | Must Have | Phase 1 | `§3.1`, `§3.2 (#1 Header)` | `§4 (MobileDrawer.tsx)` | Responsive mobile drawer `< 768px` with `aria-expanded`, `Esc`/backdrop close, and clean focus restoration | Mobile (`375px`) keyboard & touch test |
| **FR-NAV-003** | Navigation | Revised | Could Have *(Optional)* | Phase 3 | `§5.2 (ANIM-06)` | `§4 (optional hook)`, `§6.2` | Optional active nav indicator tracks scrolled section via `IntersectionObserver` and sets `aria-current="location"` | Scroll & DOM `aria-current` check |
| **FR-NAV-004** | Navigation | Revised | Must Have | Phase 1 | `§3.2 (#7 Minimal Footer)` | `§4 (Footer.tsx)` | Minimal footer with attribution and quick social/section links (back-to-top omitted unless final visual design demonstrates clear need) | Footer layout & link check |
| **FR-NAV-005** | Navigation | Revised | Must Have | Phase 1 | `§4 (Focus states)` | `§4 (App.tsx, Navbar.tsx)` | `"Skip to main content"` link as first focusable element jumping to `<main id="main-content">` | Initial `Tab` keyboard check |
| **FR-THEME-001** | Theme | Retained | Must Have | Phase 1 | `§2.1 (Light & Dark Modes)` | `§2.2`, `§4 (index.css)` | Intentionally designed Light & Dark palettes (not inverted) with WCAG 2.1 AA contrast | Light + Dark `axe-core` scan |
| **FR-THEME-002** | Theme | Retained | Must Have | Phase 1 | `§3.2 (#1)`, `§5.2 (ANIM-07)` | `§4 (ThemeToggle.tsx)` | Visible Theme Toggle button with Sun/Moon icon and dynamic `aria-label` | Click & DOM attribute check |
| **FR-THEME-003** | Theme | Retained | Must Have | Phase 1 | `§2.1` | `§4 (useTheme.ts)`, `§6.1` | Detects `prefers-color-scheme` on first visit; persists manual toggle in `localStorage` | Storage & reload persistence check |
| **FR-THEME-004** | Theme | Revised | Must Have | Phase 1 | `§5.1`, `§5.2 (ANIM-07)` | `§4 (index.html)`, `§6.1` | Synchronous inline `<script>` in `index.html` prevents FOUC; manual toggles animate colors smoothly and restrainedly | Dark-mode hard-reload inspection |
| **FR-CONTENT-004** | Scope Guard | Retained | Won't Have | N/A | `N/A` *(backend exclusion)* | `§1 (#1)`, `§2.3`, `§3` | Zero backend APIs, databases, auth, CMS, or `/admin` routes in codebase | Repository & bundle audit |

---

## 3. Active Non-Functional Requirements Traceability (`NFR-*`)

| Req ID | Category | v1.1.0 Status | Priority | Phase | Design Ref (`DESIGN_REQUIREMENTS.md`) | Arch Ref (`TECHNICAL_ARCHITECTURE.md`) | Measurable Target / Acceptance Criteria | Planned Verification Method |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **NFR-PERF-001** | Performance | Revised | Must Have | Phase 3 | `§5.1 (Immediate Hero)` | `§1 (#5)`, `§3 (#1)` | Fast initial static SPA load, zero render-blocking scripts, explicit media dimensions (`CLS <= 0.1` in lab checks) | Lighthouse diagnostic audit & DevTools network check |
| **NFR-PERF-002** | Performance | Revised | Must Have | Phase 3 | `§3.2 (#4 Projects)` | `§4 (public/images/projects/)` | Optimized static WebP/AVIF/SVG images, explicit dimensions/aspect boxes, `loading="lazy"` & `decoding="async"` below fold | Asset size & DOM attribute audit |
| **NFR-PERF-003** | Performance | Revised | Should Have | Phase 3 | `§5.1` | `§2.1–§2.3` | Lean production bundle (React + Motion + Lucide + Tailwind only; zero 3D/GSAP/MDX/Zod bloat) | `vite build` chunk report |
| **NFR-PERF-004** | Performance | Revised | Must Have | Phase 1 | `§2.2 (Typography)` | `§4 (styles/index.css)` | Self-hosted or preconnected fonts with `font-display: swap` preventing invisible text | Font loading & DevTools check |
| **NFR-PERF-005** | Performance | Revised | Must Have | Phase 3 | `§5.1`, `§5.2` | `§2.2 (Motion + CSS)` | Animations use GPU-composited properties (`transform`, `opacity`) only; no heavy mobile effects | Code review & DevTools performance trace |
| **NFR-SEC-001** | Security | Revised | Must Have | Phase 3 | `N/A` *(static secret isolation)* | `§3 (#2 Zero Client Secrets)` | Zero API keys, secrets, or unnecessary external service SDKs in `dist/` | Built `dist/` inspection |
| **NFR-SEC-002** | Security | Revised | Should Have | Phase 3 | `N/A` *(HTTP host headers)* | `§7 (Security Headers)` | Hosting headers configured (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`) | Hosting config & response header check |
| **NFR-SEC-004** | Security | Retained | Must Have | Phase 3 | `N/A` *(HTML/package hygiene)* | `§3 (#3)`, `§4 (package.json)` | `rel="noopener noreferrer"` on external `target="_blank"` anchors; clean `npm audit` | Lint check + `npm audit` |
| **NFR-UX-001** | Usability | Revised | Must Have | Phase 2 | `§2.2 (65ch)`, `§2.3 (Spacing)` | `§4 (About.tsx, SectionHeading.tsx)` | Prose `<= 65ch`, bold hierarchy, generous Modern Hybrid spacing | Responsive visual review |
| **NFR-UX-002** | Usability | Retained | Must Have | Phase 1 / 2 | `§4`, `§5.2 (ANIM-04–05)` | `§4 (layout/, ui/)` | Clear hover, active, and `:focus-visible` states on all interactive elements (including optional copy-email button if included) | Keyboard + pointer audit |
| **NFR-UX-003** | Usability | Retained | Must Have | Phase 3 | `§5.1`, `§5.2 (ANIM-01–03)` | `§4 (Reveal.tsx, StaggerGroup.tsx)` | Animations never delay initial content or trap scrolled sections at `opacity: 0` | Fast-scroll visibility test |
| **NFR-UX-004** | Usability | Revised | Must Have | Phase 2 | `§4 (Graceful Fallbacks)` | `§5.1–§5.2 (optional fields)` | Missing project images, unavailable repo/demo links, and disabled résumé render cleanly without layout breakage | Edge-case card & config test |
| **NFR-UX-005** | Usability | Retained | Must Have | Phase 1 / 2 | `§3.2 (#1)`, `§5.2 (ANIM-05)` | `§4 (Navbar.tsx, ui/)` | All touch targets `>= 44x44px` on mobile | Mobile bounding-box inspection |
| **NFR-A11Y-001** | Accessibility | Retained | Must Have | Phase 3 | `§2.1`, `§4` | `§4 (App.tsx semantic landmarks)` | WCAG 2.1 Level AA conformance; `0` critical/serious `axe-core` errors in Light & Dark modes | `axe-core` audit (both themes) |
| **NFR-A11Y-002** | Accessibility | Retained | Must Have | Phase 1 / 3 | `§2.1 (Contrast Notes)` | `§2.2`, `§4 (index.css)` | Contrast `>= 4.5:1` (normal text) and `>= 3:1` (large text/UI) across Light & Dark themes | Automated contrast scan |
| **NFR-A11Y-003** | Accessibility | Retained | Must Have | Phase 3 | `§4 (Focus states)` | `§4 (layout/, ui/, sections/)` | 100% keyboard navigable (`Tab`, `Shift+Tab`, `Enter`, `Space`, `Esc`) with visible focus rings across all interactive controls | Full keyboard walkthrough |
| **NFR-A11Y-004** | Accessibility | Retained | Must Have | Phase 1 / 2 | `§2.2`, `§3.2` | `§4 (App.tsx, sections/)` | Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), single `<h1>`, sequential `h2`/`h3` | Heading outline & landmark audit |
| **NFR-A11Y-005** | Accessibility | Retained | Must Have | Phase 2 / 3 | `§4`, `§5.2 (ANIM-05, 07–08)` | `§4 (ThemeToggle.tsx, Contact.tsx)` | `aria-label` on icon buttons, `aria-hidden="true"` on decorative backgrounds, `aria-live="polite"` on theme/optional copy feedback | DOM & screen-reader inspection |
| **NFR-A11Y-006** | Accessibility | Revised | Must Have | Phase 3 | `§5.1`, `§5.2` | `§2.2`, `§4 (main.tsx)`, `§6.1` | `prefers-reduced-motion: reduce` suppresses all nonessential motion (positional, opacity, scale, icon spin, color delays, decorative motion) globally | Browser reduced-motion emulation test |
| **NFR-SEO-001** | SEO | Revised | Must Have | Phase 3 | `N/A` *(document head metadata)* | `§2.3`, `§4 (index.html, og-image.png)` | Accurate `<title>`, `<meta description>`, canonical URL, Open Graph & Twitter tags in `index.html` (no SSR/backend) + verified on deployed live URL | HTML `<head>` + live social preview check |
| **NFR-SEO-003** | SEO | Revised | Should Have | Phase 3 | `N/A` *(crawler static files)* | `§2.3`, `§4 (robots.txt, sitemap.xml)` | Static `public/robots.txt` and `public/sitemap.xml` | Static file & built `dist/` check |
| **NFR-SEO-005** | SEO | Retained | Must Have | Phase 3 | `N/A` *(content approval gate)* | `§4 (index.html, src/data/)` | Zero unresolved `[PLACEHOLDER` tokens in rendered data or `index.html` and explicit owner approval prior to publishing | Pre-launch text grep check + owner approval sign-off before publishing |
| **NFR-MAINT-001** | Maintainability | Retained | Must Have | Phase 1 | `N/A` *(tooling code quality)* | `§4 (tsconfig.json, package.json)` | `tsconfig` `strict: true`, ESLint, Prettier passing cleanly | `tsc --noEmit` & `npm run lint` |
| **NFR-MAINT-002** | Maintainability | Revised | Must Have | Phase 1 | `N/A` *(code directory layout)* | `§4 (Proposed Directory Structure)` | Clean SPA directory layout (`components/`, `sections/`, `data/`, `hooks/`, `styles/`) | Code structure review |
| **NFR-MAINT-003** | Maintainability | Revised | Must Have | Phase 2 | `N/A` *(static data maintenance)* | `§2.3`, `§5.1–§5.3` | Updating profile, projects, or skills edits only `src/data/*.ts` (+ optional `public/` assets) | Content update test |
| **NFR-MAINT-004** | Maintainability | Revised | Must Have | Phase 3 | `N/A` *(repository documentation)* | `§4`, `§7` | Concise `README.md` covering setup, data updates, build, and deployment | Clean setup verification |
| **NFR-COMPAT-001** | Compatibility | Retained | Must Have | Phase 3 | `§3.1` | `§2.1`, `§7` | Renders and operates cleanly on modern Chrome, Firefox, Safari, Edge, Android Chrome, iOS Safari | Cross-browser check |
| **NFR-COMPAT-002** | Compatibility | Retained | Must Have | Phase 2 / 3 | `§3.1 (Breakpoints)` | `§4 (index.css, sections/)` | Zero horizontal overflow (`scrollWidth <= innerWidth`) across `375px`, `768px`, `1280px`, `1440px` | Responsive viewport check |
| **NFR-COMPAT-003** | Compatibility | Revised | Must Have | Phase 3 | `§5.1 (Reduced-Motion)` | `§2.2`, `§3 (#3)`, `§4 (main.tsx)` | Site remains 100% readable and interactive when animations are disabled or external fonts fail to load | Disabled-motion & offline-font check |

---

## 4. Motion Design Reference Traceability (`ANIM-*`)
*Treated as a design reference applied selectively rather than a mandate to animate every section or list.*

| Anim ID | Animation / Interaction | Linked Requirements | Phase | Verification Focus |
| :--- | :--- | :--- | :--- | :--- |
| **ANIM-01** | Hero entrance reveal | `FR-HOME-001`, `NFR-UX-003`, `NFR-A11Y-006` | Phase 3 | Hero immediately visible & usable; nonessential motion suppressed under reduced motion |
| **ANIM-02** | Selective section entrances on scroll | `NFR-UX-003`, `NFR-PERF-005`, `NFR-A11Y-006` | Phase 3 | Applied selectively (`once: true`); zero stuck `opacity: 0` sections |
| **ANIM-03** | Selective staggered reveals | `FR-PROJECT-007`, `NFR-PERF-005`, `NFR-A11Y-006` | Phase 3 | Applied selectively to primary grids; mobile-friendly timing |
| **ANIM-04** | Project-card hover (subtle zoom & elevation) | `FR-PROJECT-007`, `NFR-PERF-005`, `NFR-UX-002` | Phase 3 | Scoped to `@media (hover: hover)`; zoom suppressed under reduced motion |
| **ANIM-05** | Button & link micro-interactions | `FR-HOME-002`, `FR-PROJECT-007`, `NFR-UX-002`, `NFR-A11Y-005` *(optional `FR-CONTACT-006`)* | Phase 2 / 3 | Tactile press/hover feedback on core CTAs & project links; suppressed under reduced motion; `aria-live` feedback if optional copy-email is included |
| **ANIM-06** | Smooth navigation (optional active indicator) | `FR-NAV-001`, `FR-NAV-003`, `NFR-A11Y-006` | Phase 1 / 3 | `scroll-margin-top`; optional `IntersectionObserver`; instant under reduced motion |
| **ANIM-07** | Restrained theme-switching transitions | `FR-THEME-001..004`, `NFR-A11Y-006` | Phase 1 / 3 | Scoped `180ms` color/surface transition; zero FOUC; suppressed under reduced motion |
| **ANIM-08** | Subtle layered background depth | `NFR-PERF-005`, `NFR-A11Y-005..006` | Phase 3 | Static layered gradients preferred; avoid continuous drift unless clearly valuable |

---

## 5. Removed & Consolidated Requirements Log (`v1.0.0` -> `v1.1.0`)

All 33 obsolete requirements from `v1.0.0` have been removed from active specifications to prevent contradictions:

| v1.0.0 Req ID | v1.0.0 Title / Scope | Disposition | Rationale in v1.1.0 |
| :--- | :--- | :--- | :--- |
| **FR-HOME-004** | Dynamic Focus Text Rotator | **Removed** | Replaced by clean static Hero headline + `ANIM-01` entrance reveal to avoid distracting looping text. |
| **FR-HOME-005** | Interactive 2D Canvas / SVG Hero Visual | **Removed** | Interactive 2D canvas visualizations explicitly excluded; replaced by restrained CSS ambient depth (`ANIM-08`). |
| **FR-HOME-006** | Hero Scroll Indicator Cue | **Removed** | Unnecessary extra UI clutter; Hero CTAs and sticky navbar handle navigation directly. |
| **FR-EXP-001** | Experience Entry Data Completeness | **Consolidated -> `FR-ABOUT-002`** | Standalone Experience module removed; iCog Labs highlights fold compactly into About Me. |
| **FR-EXP-002** | Interactive Scroll-Reactive Timeline | **Removed** | Standalone Experience timeline and scroll-rail animation removed to preserve 5-section SPA simplicity. |
| **FR-EXP-003** | Experience Tech Badges & Org Links | **Consolidated -> `FR-ABOUT-002`** | Handled compactly inside About Me background highlights. |
| **FR-EXP-004** | Multi-Role Timeline Scalability | **Removed** | Unnecessary for compact About Me background highlights. |
| **FR-PROJECT-004** | Category-Based Project Filtering | **Removed** | Advanced project filtering explicitly excluded from initial release. |
| **FR-PROJECT-005** | Technology-Based Filtering & URL Sync | **Removed** | Advanced filtering and query-param sync explicitly excluded. |
| **FR-PROJECT-006** | Keyword Project Search | **Removed** | Project search bar explicitly excluded for curated 5-project showcase. |
| **FR-PROJECT-008** | Dedicated `/projects/[slug]` Case Study Pages | **Removed** | Dedicated project detail routes explicitly removed; SPA presents projects via cards only. |
| **FR-PROJECT-009** | Multi-Screenshot Gallery & Lightbox Modal | **Removed** | Removed alongside dedicated case study pages. |
| **FR-PROJECT-010** | Inter-Project Prev/Next Navigation | **Removed** | Complex project navigation explicitly removed. |
| **FR-SKILL-004** | Skill-to-Project Cross-Filtering | **Removed** | Skill-to-project cross-filtering explicitly excluded. |
| **FR-EDU-001** | Standalone Education Record Module | **Consolidated -> `FR-ABOUT-002`** | Standalone Education section removed; HiLCoE (2027) details presented compactly inside About Me. |
| **FR-EDU-002** | Multi-Credential Education Array | **Removed** | Simplified to compact Education block in `src/data/profile.ts`. |
| **FR-ACH-001** | Multi-Type Achievements Support | **Removed** | Standalone Achievements & Certifications management explicitly removed. |
| **FR-ACH-002** | Achievements Metadata & Verification Links | **Removed** | Removed alongside Achievements module. |
| **FR-ACH-003** | Achievements Empty / Placeholder State | **Removed** | Removed alongside Achievements module. |
| **FR-CONTACT-002** | Client & Server Contact Zod Validation | **Removed** | Backend contact form and Zod validation infrastructure removed. |
| **FR-CONTACT-003** | Contact Form API Loading/Success/Error States | **Removed** | Replaced by direct `mailto:` and verified social links (with click-to-copy email as an optional enhancement). |
| **FR-CONTACT-004** | Server-Side Email Delivery (Resend) | **Removed** | Resend integration and `POST /api/contact` explicitly removed. |
| **FR-CONTACT-005** | Turnstile, Honeypot & IP Rate Limiting | **Removed** | Cloudflare Turnstile and server rate limiting explicitly removed. |
| **FR-CONTACT-007** | Server CRLF/HTML Contact Sanitization | **Removed** | No server-side contact handler exists. |
| **FR-CONTENT-001** | Build-Time Zod Content Validation | **Removed** | Zod validation infrastructure removed; TypeScript interfaces enforce compile-time types. |
| **FR-CONTENT-002** | Filesystem Repository Abstraction (`fs`) | **Removed** | Direct typed imports from `src/data/*.ts` replace filesystem/MDX repository layers. |
| **FR-CONTENT-003** | `_template.mdx` & `CONTENT_GUIDE.md` | **Removed** | MDX publishing system removed; `README.md` covers simple `src/data/*.ts` edits. |
| **NFR-SEC-003** | Contact API Payload & Abuse Limits | **Removed** | No Contact API endpoint exists. |
| **NFR-SEC-005** | Cookie-less Analytics Integration | **Removed** | Analytics infrastructure explicitly excluded from MVP. |
| **NFR-SEC-006** | Sanitized API Error Responses | **Removed** | No backend API routes exist. |
| **NFR-SEO-002** | Multi-Route JSON-LD Structured Data | **Removed** | Simplified SEO scope to `index.html` metadata, Open Graph, Twitter Card, `robots.txt`, and `sitemap.xml`. |
| **NFR-SEO-004** | Case Study Kebab-Case Slugs & Multi-Route SEO | **Removed** | No `/projects/[slug]` routes exist in single-page SPA. |
| **NFR-COMPAT-004** | `@media print` Stylesheet Fallback | **Removed** | Non-essential extra requirement removed to keep scope lean. |
