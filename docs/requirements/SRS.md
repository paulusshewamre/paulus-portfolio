# Software Requirements Specification (SRS)
## Personal Developer Portfolio

---

## 1. Document Control and Version History

| Attribute | Value |
| :--- | :--- |
| **Document Title** | Software Requirements Specification — Personal Developer Portfolio |
| **Document ID** | `SRS-PORTFOLIO-001` |
| **Version** | `1.1.0` |
| **Status** | Draft — Awaiting Owner Approval |
| **Date** | 2026-12-17 |
| **Author** | Senior Business Analyst, Product Architect & UI/UX Requirements Specialist |
| **Owner** | `[PLACEHOLDER: Portfolio Owner Full Name]` (Software Engineering Student, HiLCoE) |
| **Companion Documents** | [PRODUCT_DECISIONS.md](./PRODUCT_DECISIONS.md) · [DESIGN_REQUIREMENTS.md](./DESIGN_REQUIREMENTS.md) · [TECHNICAL_ARCHITECTURE.md](./TECHNICAL_ARCHITECTURE.md) · [TRACEABILITY_MATRIX.md](./TRACEABILITY_MATRIX.md) |

### Version History
| Version | Date | Author | Summary of Changes |
| :--- | :--- | :--- | :--- |
| `1.0.0` | 2026-12-16 | Architecture & BA Lead | Initial IEEE-inspired SRS covering multi-route Next.js app, MDX case studies, Zod content pipeline, and serverless contact infrastructure. |
| `1.1.0` | 2026-12-17 | Product Architecture & BA | **Scope simplification & targeted refinements (Draft for Owner Approval):** Refocused into a minimal single-page React + TypeScript + Vite SPA with a Modern Hybrid visual direction and 5 primary sections (Hero, About Me, Projects, Skills, Contact). Removed `/projects/[slug]` routes, MDX, Zod, Contact API/Resend/Turnstile/rate limiting, filtering/search, standalone Experience/Education/Achievements, 2D canvas/3D, analytics, and back-to-top button; simplified project model to array order + optional fields; marked active-section indicator & click-to-copy email as optional enhancements; refined animation guidance to avoid overuse and suppress all nonessential motion under `prefers-reduced-motion`; added deployed social preview verification and explicit owner publishing approval gate. |

---

## 2. Introduction

### 2.1 Purpose
This Software Requirements Specification (SRS) defines the functional, non-functional, UI/UX, animation, architectural, content, and verification requirements for a **minimal, visually impressive, single-page Personal Developer Portfolio SPA**. It serves as the single source of truth for design review, frontend implementation, and quality verification.

### 2.2 Scope
The product is a single-page web application (SPA) built to introduce the portfolio owner, communicate their professional identity across **Software Engineering, Backend Development, Full-Stack Development, and Artificial Intelligence**, present their education and background compactly, showcase selected software and AI projects, display technical skills cleanly, and provide frictionless contact paths.

The design priority is:
**Advanced UI/UX + sophisticated, purposeful animations + excellent presentation + architectural simplicity.**

### 2.3 Intended Audience
- **Portfolio Owner (Stakeholder):** Reviews content accuracy, placeholder items, visual direction, and open questions for sign-off.
- **UI/UX Designers / Visual Prototyping Tools:** Uses the Modern Hybrid visual system, 5-section layout, dual-theme tokens, and motion specifications to design screens.
- **Frontend Developers / Coding Agents:** Implements the Vite + React + TypeScript + Tailwind CSS + Motion + Lucide application directly from numbered requirements and acceptance criteria.
- **QA Reviewers:** Verifies accessibility, responsive behavior, reduced-motion compliance, SEO metadata, and static build readiness.

### 2.4 Definitions and Acronyms
| Term / Acronym | Definition |
| :--- | :--- |
| **SRS** | Software Requirements Specification |
| **SPA** | Single-Page Application served as static HTML/CSS/JS assets |
| **MVP** | Minimum Viable Product — the complete initial single-page portfolio release |
| **CTA** | Call to Action (e.g., *View My Projects*, *Contact Me*, *Download Resume*) |
| **CWV** | Core Web Vitals (LCP, INP, CLS) |
| **WCAG 2.1 AA** | Web Content Accessibility Guidelines version 2.1, Level AA conformance |
| **FOUC** | Flash of Unstyled Content (specifically Light/Dark theme flicker before initial render) |
| **MoSCoW** | Prioritization scheme: *Must Have*, *Should Have*, *Could Have*, *Won't Have (this release)* |
| **HiLCoE** | HiLCoE School of Computer Science and Technology, Addis Ababa, Ethiopia |

---

## 3. Product Overview

### 3.1 Product Vision
Build a **minimal, visually impressive, single-page personal developer portfolio SPA** that looks and feels like a crafted software product rather than a generic starter template—combining clean editorial structure, bold typography, intentional Light and Dark themes, premium project presentation, and smooth, sophisticated motion without unnecessary platform complexity.

### 3.2 Objectives
1. **Introduce & Establish Identity:** Communicate the owner's name, professional focus (Software Engineering, Backend, Full-Stack, AI), and core direction immediately on landing.
2. **Present Background & Education Compactly:** Share who the owner is, their education at HiLCoE (2027), experience highlights (including iCog Labs), and what they enjoy building within a concise About Me narrative.
3. **Showcase Key Projects:** Present selected software and AI projects with crisp preview imagery, clear descriptions, technology badges, accurate status distinctions (`completed`, `ongoing`, `experimental`), and GitHub/live-demo links when available.
4. **Communicate Technical Skills Clearly:** Group languages, frameworks, databases, tools, and AI/core technologies into scannable categories with icons/badges—never arbitrary percentage bars.
5. **Enable Effortless Contact:** Make it simple for recruiters, developers, and collaborators to email (`mailto:`, with optional click-to-copy email enhancement) or reach out via verified professional profiles without backend form friction.

### 3.3 Target Audience & User Personas
| Persona | Profile | Primary Goals | Key Pain Points Avoided |
| :--- | :--- | :--- | :--- |
| **P1: Technical Recruiter / Talent Partner** | Non-deep-coding screener reviewing candidates quickly | Verify education (HiLCoE 2027), background highlights (iCog Labs), core stack, optional résumé PDF, and direct email/LinkedIn | Buried contact info, slow/bloated animations delaying content, broken links |
| **P2: Engineering Manager / Tech Lead** | Senior engineer evaluating craft and real work | Scan selected software & AI projects, distinguish completed vs. ongoing/experimental work, inspect GitHub repos or demos, judge UI/UX polish | Arbitrary percentage skill bars, inflated claims, cluttered layouts |
| **P3: Developer / Collaborator** | Peer builder or startup founder | Understand what the owner enjoys building, review tech stack fit, initiate direct conversation via email or GitHub/LinkedIn | Multi-step contact forms, broken mobile layout, distracting visual noise |

---

## 4. Product Scope

### 4.1 In-Scope Features
- Single-page SPA (`/`) containing **only five primary sections**:
  1. **Hero**
  2. **About Me** (incorporating education and experience highlights compactly)
  3. **Projects**
  4. **Skills**
  5. **Contact**
- Sticky top navigation bar with smooth section scrolling, mobile drawer, optional verified Resume CTA, and Theme Toggle; plus a minimal Footer (active-section indicator `FR-NAV-003` and click-to-copy email `FR-CONTACT-006` are optional enhancements, not required core deliverables).
- Complete, intentionally designed **Light Mode** and **Dark Mode** with system preference detection, `localStorage` persistence, restrained theme transitions, and zero FOUC.
- Intentional **Motion** animation language covering selective entrance/scroll reveals, selective staggered cards, card hover zoom/elevation, micro-interactions, theme transitions, and restrained layered background depth (preferring static gradients unless subtle movement adds clear value)—strictly suppressing all nonessential motion under `prefers-reduced-motion`.
- Simple static TypeScript data files (`src/data/*.ts`) for profile, projects, and skills.
- Responsive layout across mobile, tablet, and desktop; WCAG 2.1 AA accessibility; static SEO/Open Graph metadata; static hosting deployment readiness.

### 4.2 Explicitly Out-of-Scope Features (Removed / Excluded)
The following features are explicitly excluded to keep the product focused, maintainable, and proportional to a personal portfolio:
- Dedicated `/projects/[slug]` detail routes or multi-page routing.
- MDX case-study publishing system or Zod content validation infrastructure.
- Backend contact API (`POST /api/contact`), Resend integration, Cloudflare Turnstile, or server-side IP rate limiting.
- Next.js SSR / React Server Components, databases, authentication, admin dashboard, visitor accounts, or CMS infrastructure.
- Advanced project search, category/technology filtering, or skill-to-project cross-filtering.
- Standalone Experience timeline or standalone Education / Achievements management modules.
- Interactive 2D canvas or 3D/WebGL scenes, excessive parallax, custom cursor effects, or multiple animation libraries.
- Complex project navigation (prev/next case studies, screenshot lightbox modals).
- Analytics infrastructure, blog functionality (`/writing`), multi-language support (i18n), or automated HTML-to-PDF résumé generation.

---

## 5. Stakeholders and User Roles

| Role | Description | Interactions |
| :--- | :--- | :--- |
| **Portfolio Owner (Maintainer)** | Software Engineering student & developer | Edits static TypeScript data files (`src/data/*.ts`), updates project preview images or optional PDF résumé in `public/`, deploys static bundle via Git. |
| **External Visitor (Recruiter, Engineer, Collaborator)** | Public web visitor | Reads portfolio sections, inspects project cards and external repo/demo links, switches Light/Dark theme, copies email or triggers `mailto:` / social links, optionally downloads résumé. |

---

## 6. Assumptions and Constraints

### 6.1 Assumptions
- The portfolio owner maintains content by editing clean, strongly typed `.ts` files and static assets in Git.
- Static hosting (e.g., Cloudflare Pages, Vercel, Netlify, or GitHub Pages) is available to serve the built Vite SPA.
- All `[PLACEHOLDER: ...]` tokens will be replaced with verified owner information prior to public production launch.

### 6.2 Constraints
- **Truthfulness & Publishing Approval Mandate:** Zero fabricated experience, job titles, employment dates, project descriptions, technology stacks, completion statuses, metrics, certifications, or achievements. Unresolved items must remain explicit `[PLACEHOLDER: ...]` markers, and **explicit owner approval is required before publishing any personal or project information**.
- **No Percentage Bars:** Technical skills must never be represented with arbitrary percentage bars, numeric scores, or star ratings.
- **Strict Five-Section Structure:** Only Hero, About Me, Projects, Skills, and Contact exist as primary content sections (plus global header/footer).
- **Motion & Accessibility Parity:** Animations must never block content, hurt mobile usability, or ignore `prefers-reduced-motion`. The site must remain 100% functional if animations are disabled.
- **Static Frontend Only:** No backend services, databases, exposed API secrets, or unnecessary external runtime dependencies.

---

## 7. Functional Requirements

*Priority Scale (MoSCoW): **Must Have**, **Should Have**, **Could Have**, **Won't Have**.*

### 7.1 Hero Section (`FR-HOME`)

- **FR-HOME-001** — Hero Identity & Introduction
  - **Description:** The Hero section shall prominently display the owner's full name (`[PLACEHOLDER: Portfolio Owner Full Name]`), a concise professional headline covering Software Engineering, Backend, Full-Stack, and AI focus, and a short introduction.
  - **Priority:** Must Have
  - **Rationale:** Visitors must immediately understand who the owner is and what they build within seconds of landing.
  - **Acceptance Criteria:**
    1. Name, headline, and short intro render cleanly above the fold on standard desktop (`1440x900`) and mobile (`390x844`) viewports with zero horizontal overflow.
    2. Text is legible immediately on initial render without being trapped invisible behind slow animations.

- **FR-HOME-002** — Hero Navigation & Primary Calls to Action
  - **Description:** The Hero section shall present clear primary calls to action: `"View My Projects"` (scrolling smoothly to `#projects`) and `"Contact Me"` (scrolling smoothly to `#contact`), integrated cleanly with global navigation.
  - **Priority:** Must Have
  - **Rationale:** Guides recruiters and collaborators directly to the portfolio's highest-value actions.
  - **Acceptance Criteria:**
    1. Both CTAs use semantic `<a href="#...">` or `<button>` controls with `>= 44x44px` touch target height and visible `:focus-visible` states.
    2. Activating `"View My Projects"` scrolls to `#projects`; activating `"Contact Me"` scrolls to `#contact`.

- **FR-HOME-003** — Verified Profile Links & Optional Resume CTA
  - **Description:** The Hero section shall include links to GitHub, LinkedIn, and any other verified professional profiles, plus an optional `"Download Resume"` action rendered when a verified résumé is configured as available.
  - **Priority:** Must Have
  - **Rationale:** Gives recruiters immediate one-click access to code, professional profile, and CV when available.
  - **Acceptance Criteria:**
    1. External profile links open in a new tab with `rel="noopener noreferrer"` and descriptive `aria-label`s.
    2. Resume CTA displays only when `profile.resume.enabled` is `true` and a valid URL/path is provided.

### 7.2 About Me Section (`FR-ABOUT`)

- **FR-ABOUT-001** — Personal Narrative, Interests & Building Focus
  - **Description:** The About Me section shall present a concise personal introduction, areas of technical and career interest, and a clear explanation of what the owner enjoys building.
  - **Priority:** Must Have
  - **Rationale:** Establishes voice, motivation, and engineering mindset without overwhelming visitors with long essays.
  - **Acceptance Criteria:**
    1. Narrative copy maintains readable line width (`<= 65ch`) and clear visual hierarchy.
    2. Unconfirmed biographical statements use explicit `[PLACEHOLDER: ...]` tokens rather than invented details.

- **FR-ABOUT-002** — Compact Education & Experience Highlights
  - **Description:** The About Me section shall compactly integrate the owner's education (`HiLCoE School of Computer Science and Technology`, Addis Ababa, Ethiopia; expected graduation `2027`; `[PLACEHOLDER: Degree & Start Year]`) and professional experience highlights (`iCog Labs` AI-related experience; `[PLACEHOLDER: Role, Dates & Approved Highlights]`) without creating separate standalone Education, Experience, or Achievements sections.
  - **Priority:** Must Have
  - **Rationale:** Satisfies recruiter verification of academic and industry background while keeping the single-page site focused on five sections.
  - **Acceptance Criteria:**
    1. Education and experience highlights appear in a compact, scannable layout block alongside or beneath the About narrative.
    2. Zero standalone `#education`, `#experience`, or `#achievements` top-level sections exist.

- **FR-ABOUT-003** — Typed Data-Driven Profile Content
  - **Description:** All About Me prose, education summary, and experience highlight entries shall load from `src/data/profile.ts` rather than being hardcoded in JSX components.
  - **Priority:** Must Have
  - **Rationale:** Allows effortless, type-safe updates as graduation or roles evolve.
  - **Acceptance Criteria:**
    1. Updating `src/data/profile.ts` updates rendered About Me content cleanly with zero JSX edits.

### 7.3 Projects Section (`FR-PROJECT`)

- **FR-PROJECT-001** — Simple Static Project Data Model
  - **Description:** Each project record in `src/data/projects.ts` shall require only `title`, `description`, and `technologies` (`string[]`), with optional fields for `status` (`'completed' | 'ongoing' | 'experimental'`), `featured` (`boolean`), `image` (`{ src, alt }`), `repoUrl`, and `demoUrl`.
  - **Priority:** Must Have
  - **Rationale:** Captures essential project card information without redundant or unnecessary required fields.
  - **Acceptance Criteria:**
    1. TypeScript interfaces enforce `title`, `description`, and `technologies` while keeping `status`, `featured`, `image`, `repoUrl`, and `demoUrl` optional.
    2. Initial dataset models the 5 seed projects with verified facts and `[PLACEHOLDER: ...]` markers for unconfirmed descriptions, stacks, statuses, URLs, and screenshots.

- **FR-PROJECT-002** — Array Ordering & Optional Featured Designation
  - **Description:** Projects shall render in their natural array order from `src/data/projects.ts`, with optional visual emphasis when `featured: true` is set.
  - **Priority:** Should Have
  - **Rationale:** Avoids maintaining redundant numeric `order` fields when array ordering suffices.
  - **Acceptance Criteria:**
    1. Reordering items in `src/data/projects.ts` directly controls display order without a separate `order` property.

- **FR-PROJECT-003** — Project Status Distinction (Where Useful)
  - **Description:** When a project defines `status`, the card shall display an accessible badge distinguishing `Completed`, `Ongoing`, or `Experimental` using both text label and visual styling (icon/hue).
  - **Priority:** Should Have
  - **Rationale:** Preserves honesty when maturity labeling is useful without forcing a status badge on every entry unnecessarily.
  - **Acceptance Criteria:**
    1. Status badges never rely on color alone and pass WCAG 2.1 AA contrast in both Light and Dark modes; omitting `status` renders the card header cleanly.

- **FR-PROJECT-007** — Project Cards & Graceful Missing Links/Media
  - **Description:** Each project card shall present: optional preview image/screenshot (or an intentional clean visual frame when unavailable), title, optional status badge, description, technology badges, and GitHub / Live Demo links when provided. Projects without a public repository or live demo shall omit unavailable links cleanly without breaking card alignment or layout.
  - **Priority:** Must Have
  - **Rationale:** Ensures every project—including private or backend/desktop work—looks cohesive in the grid without dead buttons or awkward gaps.
  - **Acceptance Criteria:**
    1. Cards render cleanly across all combinations (with/without image, with/without repo URL, with/without demo URL).
    2. Zero nested interactive elements (`<a>` inside `<a>`) exist in card markup.
    3. No dedicated `/projects/[slug]` routes, search bars, or filter controls exist.

- **FR-PROJECT-011** — External Link Safety
  - **Description:** All external GitHub and Live Demo links on project cards shall open in a new browser tab with `target="_blank"` and `rel="noopener noreferrer"` and display an external-link icon cue.
  - **Priority:** Must Have
  - **Rationale:** Prevents tab-nabbing security issues and keeps visitors anchored on the portfolio SPA.
  - **Acceptance Criteria:**
    1. Automated/DOM inspection verifies `rel="noopener noreferrer"` on every `target="_blank"` anchor.

- **FR-PROJECT-012** — Simple Project Maintenance via Data File
  - **Description:** Adding, updating, or removing a project shall require only editing `src/data/projects.ts` (and optionally placing an image in `public/images/projects/`).
  - **Priority:** Must Have
  - **Rationale:** Keeps long-term maintenance under a couple of minutes per update.
  - **Acceptance Criteria:**
    1. Appending a valid project object to `src/data/projects.ts` renders a complete card in the Projects grid with zero component edits.

### 7.4 Skills Section (`FR-SKILL`)

- **FR-SKILL-001** — Organized Skill Categories
  - **Description:** The Skills section shall organize technical capabilities into clean, understandable categories covering Programming Languages, Frameworks & Libraries, Databases, Tools & Platforms, and AI / Core Technologies.
  - **Priority:** Must Have
  - **Rationale:** Makes a multidisciplinary full-stack and AI skill set fast and effortless to scan.
  - **Acceptance Criteria:**
    1. Categories render in a balanced, responsive visual grouping across mobile, tablet, and desktop.
    2. All skills load from `src/data/skills.ts` and reflect verified/seeded project stacks without invented expertise.

- **FR-SKILL-002** — Prohibition of Percentage Bars & Proficiency Scores
  - **Description:** The Skills section shall NOT display arbitrary percentage bars, progress meters, numeric proficiency scores, or star ratings.
  - **Priority:** Must Have
  - **Rationale:** Self-assigned skill percentages lack credibility with technical reviewers.
  - **Acceptance Criteria:**
    1. Code and UI inspection confirms zero percentage bars or rating meters anywhere in the portfolio.

- **FR-SKILL-003** — Visual Groupings, Icons & Badges
  - **Description:** Skill items shall be presented using clean badges/pills with appropriate Lucide or clean monochrome/theme-adaptive technology icons so the section is visually engaging yet uncluttered.
  - **Priority:** Should Have
  - **Rationale:** Improves scannability and visual polish over plain bullet lists.
  - **Acceptance Criteria:**
    1. Icons and badges maintain clear contrast and visual balance in both Light and Dark themes.

### 7.5 Contact Section (`FR-CONTACT`)

- **FR-CONTACT-001** — Direct Email & Verified Social Contact Actions
  - **Description:** The Contact section shall prominently display the owner's email address (`mailto:` action), a brief invitation to connect for roles or collaborations, and verified professional social links (GitHub, LinkedIn, and any additional verified links), without a backend contact form or API.
  - **Priority:** Must Have
  - **Rationale:** Eliminates backend, anti-bot, and email-provider infrastructure while giving recruiters and collaborators immediate, zero-failure contact paths.
  - **Acceptance Criteria:**
    1. Primary `"Send Email"` / `mailto:` CTA triggers the visitor's mail client cleanly.
    2. Social links open in a new tab with `rel="noopener noreferrer"` and accessible labels.
    3. Zero backend API endpoints, contact forms, Turnstile widgets, or email-provider SDKs exist in the codebase.

- **FR-CONTACT-006** — Click-to-Copy Professional Email *(Optional Enhancement)*
  - **Description:** Alongside the essential `mailto:` link, the Contact section may optionally provide a `"Copy Email"` button that copies the owner's email address to the clipboard and displays temporary `"Copied"` confirmation feedback.
  - **Priority:** Could Have
  - **Rationale:** Optional convenience enhancement for visitors using browser-based webmail clients; not required to satisfy core email contact.
  - **Acceptance Criteria:**
    1. If included, clicking `"Copy Email"` writes the email via `navigator.clipboard.writeText` (with graceful fallback) and updates a visible + `aria-live="polite"` status cue.

### 7.6 Resume / CV Handling (`FR-RESUME`)

- **FR-RESUME-001** — Optional Downloadable PDF Resume CTA
  - **Description:** When a verified résumé PDF is available, the Hero and/or Navigation shall expose a clear `"Download Resume"` / `"Resume"` action linking to the PDF asset.
  - **Priority:** Should Have
  - **Rationale:** Supports a primary recruiter workflow without forcing broken links if the PDF is not yet finalized.
  - **Acceptance Criteria:**
    1. Active résumé link opens or downloads the configured PDF cleanly with a clear filename.

- **FR-RESUME-002** — Centralized Resume Configuration
  - **Description:** Résumé availability, file path/URL, and optional download filename shall be controlled from a single `resume` config object in `src/data/profile.ts`.
  - **Priority:** Must Have
  - **Rationale:** Updating or swapping the résumé requires changing one file in `public/` and one config entry.
  - **Acceptance Criteria:**
    1. All résumé CTAs read dynamically from `profile.resume`.

- **FR-RESUME-003** — Missing Resume Graceful Guard
  - **Description:** When `profile.resume.enabled` is `false` or no verified résumé file is configured yet, all résumé buttons shall remain cleanly hidden without broken 404 links or layout shifts.
  - **Priority:** Must Have
  - **Rationale:** Prevents shipping dead download links prior to résumé readiness.
  - **Acceptance Criteria:**
    1. Toggling `resume.enabled = false` hides résumé CTAs cleanly while preserving balanced Hero/Navbar spacing.

### 7.7 Navigation & Global Layout (`FR-NAV`)

- **FR-NAV-001** — Sticky Single-Page Navbar
  - **Description:** A persistent top navigation bar shall display the owner's brand name/monogram, smooth-scroll links to the five sections (`About`, `Projects`, `Skills`, `Contact`, plus top/Hero link), optional Resume link, and Theme Toggle.
  - **Priority:** Must Have
  - **Rationale:** Keeps section jumping and theme switching one click away from any scroll position.
  - **Acceptance Criteria:**
    1. Navbar remains accessible at the top of the viewport with subtle frosted glass treatment once scrolled.
    2. Clicking any section link scrolls smoothly (or instantaneously under `prefers-reduced-motion`) to the target section ID without covering the section heading (`scroll-margin-top`).

- **FR-NAV-002** — Responsive Mobile Navigation Drawer
  - **Description:** Below `768px`, inline desktop navigation links shall collapse into an accessible menu toggle button that opens a responsive mobile navigation drawer/menu.
  - **Priority:** Must Have
  - **Rationale:** Prevents cramped or wrapping navigation links on narrow screens.
  - **Acceptance Criteria:**
    1. Mobile menu button sets `aria-expanded`; drawer closes on `Esc`, backdrop/outside click, or selecting a section link, and returns focus cleanly.

- **FR-NAV-003** — Active Section Indicator *(Optional Enhancement)*
  - **Description:** As the visitor scrolls through the page, the navbar may optionally highlight the currently active section using `IntersectionObserver`.
  - **Priority:** Could Have
  - **Rationale:** Optional spatial orientation polish; smooth section links in `FR-NAV-001` remain the essential navigation requirement.
  - **Acceptance Criteria:**
    1. If implemented, the active nav indicator updates cleanly as sections cross the viewport and sets `aria-current="location"`.

- **FR-NAV-004** — Minimal Footer
  - **Description:** A compact global footer shall display owner attribution and quick social/section links without unnecessary extra controls (a back-to-top button is omitted unless final visual design demonstrates a clear need for it).
  - **Priority:** Must Have
  - **Rationale:** Provides clean visual closure without redundant scrolling chrome on a compact single-page layout.
  - **Acceptance Criteria:**
    1. Footer displays attribution and accessible links cleanly across desktop and mobile without clutter.

- **FR-NAV-005** — Skip-to-Content Accessibility Link
  - **Description:** The page shall include a visually-hidden-until-focused `"Skip to main content"` link as the first focusable DOM element, jumping directly to `<main id="main-content">`.
  - **Priority:** Must Have
  - **Rationale:** Essential keyboard navigation standard.
  - **Acceptance Criteria:**
    1. Pressing `Tab` on initial page load focuses `"Skip to main content"`, and activating it moves focus past the navbar to `<main>`.

### 7.8 Theme Management (`FR-THEME`)

- **FR-THEME-001** — Intentional Light Mode and Dark Mode
  - **Description:** Every surface, text style, border, card, badge, shadow, and subtle gradient shall be intentionally designed for both **Light Mode** and **Dark Mode**—Light Mode must never be a naive color-inversion of Dark Mode.
  - **Priority:** Must Have
  - **Rationale:** Guarantees editorial polish, readability, and proper contrast in any ambient lighting environment.
  - **Acceptance Criteria:**
    1. Semantic CSS tokens in both themes satisfy WCAG 2.1 AA contrast and visually distinct elevation strategies (crisp shadows/borders in Light Mode; tonal surface stepping/subtle highlights in Dark Mode).

- **FR-THEME-002** — Visible & Accessible Theme Toggle
  - **Description:** The navigation bar (and mobile menu) shall feature a visible Theme Toggle button with Sun/Moon iconography and a dynamic `aria-label` (e.g., `"Switch to light mode"`).
  - **Priority:** Must Have
  - **Rationale:** Gives visitors effortless control over viewing preference.
  - **Acceptance Criteria:**
    1. Clicking/activating the toggle switches themes immediately and updates `aria-label` and `aria-live` state cleanly.

- **FR-THEME-003** — System Preference Detection & Persistent Storage
  - **Description:** On initial visit with no saved preference, the theme engine shall respect OS `prefers-color-scheme`; once the visitor toggles manually, their choice shall persist in `localStorage`.
  - **Priority:** Must Have
  - **Rationale:** Honors user system defaults while remembering explicit overrides across reloads.
  - **Acceptance Criteria:**
    1. Fresh visit without `localStorage` entry follows OS theme; manual toggle saves to `localStorage` and persists across browser reloads.

- **FR-THEME-004** — Zero-Flash Initialization & Restrained Transition
  - **Description:** A tiny synchronous inline `<script>` in `index.html` `<head>` shall apply the active theme class/attribute before first paint (eliminating FOUC), while manual toggles apply smooth, restrained transitions across background and text colors.
  - **Priority:** Must Have
  - **Rationale:** Prevents jarring white/dark flash on load while making manual switching feel refined.
  - **Acceptance Criteria:**
    1. Hard-reloading in Dark Mode produces zero light-flash frames.
    2. Theme transitions respect `prefers-reduced-motion: reduce`.

### 7.9 Scope Exclusion Safeguard (`FR-CONTENT`)

- **FR-CONTENT-004** — Exclusion of Backend, Database, CMS & Admin Infrastructure
  - **Description:** The MVP shall NOT include an admin dashboard, visitor accounts, database, CMS, or backend API routes.
  - **Priority:** Won't Have (MVP)
  - **Rationale:** Prevents unnecessary complexity and maintenance burden for a personal single-page portfolio.
  - **Acceptance Criteria:**
    1. Repository contains static frontend SPA code and data files only, with zero server routes, auth flows, or database clients.

---

## 8. Non-Functional Requirements

### 8.1 Performance (`NFR-PERF`)

- **NFR-PERF-001** — Fast Initial Loading & Measurable CWV Hygiene
  - **Description:** The static SPA shall be engineered for fast initial loading on desktop and mobile connections by minimizing blocking scripts, preloading critical assets, and reserving explicit layout dimensions to prevent layout shift (`CLS <= 0.1` in representative Lighthouse lab checks).
  - **Priority:** Must Have
  - **Rationale:** Fast load and zero layout jump directly shape first impressions without making unrealistic cross-device score guarantees.
  - **Acceptance Criteria:**
    1. Production build serves static pre-bundled assets cleanly with zero render-blocking external scripts and explicit aspect ratios on media containers.
    2. Representative Lighthouse desktop and simulated mobile lab audits verify healthy LCP/CLS behavior with no unoptimized asset bottlenecks.

- **NFR-PERF-002** — Optimized Static Project Images
  - **Description:** Project screenshots and preview images shall be stored in optimized modern formats (WebP/AVIF or SVG where appropriate), sized appropriately for card dimensions, given explicit `width`/`height` or aspect-ratio containers, and loaded with `loading="lazy"` and `decoding="async"` below the fold.
  - **Priority:** Must Have
  - **Rationale:** Prevents oversized image downloads on mobile and avoids layout shift as images load.
  - **Acceptance Criteria:**
    1. No multi-megabyte uncompressed PNG/JPEG assets ship in `public/images/projects/`.
    2. Below-the-fold project images include `loading="lazy"` and aspect-ratio containment.

- **NFR-PERF-003** — Lean SPA Bundle Budget
  - **Description:** Dependency footprint shall remain minimal (React, Motion, Lucide Icons, Tailwind CSS) without heavy 3D engines, dual animation libraries, MDX runtimes, or Zod schemas in the client bundle.
  - **Priority:** Should Have
  - **Rationale:** Keeps initial JavaScript parsing fast on mid-range mobile devices.
  - **Acceptance Criteria:**
    1. `vite build` output confirms a lean production bundle free of unused heavyweight libraries.

- **NFR-PERF-004** — Efficient Font Loading
  - **Description:** Web typography shall load efficiently via self-hosted font packages (e.g., `@fontsource`) or preconnected optimized stylesheets using `font-display: swap`.
  - **Priority:** Must Have
  - **Rationale:** Prevents invisible text (FOIT) during initial render.
  - **Acceptance Criteria:**
    1. Text remains immediately visible using fallback metrics while custom font faces load (`font-display: swap`).

- **NFR-PERF-005** — Composited & Mobile-Friendly Motion
  - **Description:** Animations shall animate GPU-composited properties (`transform`, `opacity`) rather than layout properties (`width`, `height`, `top`, `left`, `margin`), avoiding heavy parallax or continuous resource-intensive effects on mobile devices.
  - **Priority:** Must Have
  - **Rationale:** Promotes smooth visual interactions without harming mobile battery or scroll responsiveness.
  - **Acceptance Criteria:**
    1. Code review confirms no layout-triggering CSS properties are animated on scroll or hover.

### 8.2 Security & Privacy (`NFR-SEC`)

- **NFR-SEC-001** — Zero Exposed Secrets & Minimal Attack Surface
  - **Description:** As a pure static SPA with no backend or private APIs, the application shall contain zero API keys, credentials, or unnecessary external service integrations.
  - **Priority:** Must Have
  - **Rationale:** Eliminates secret leakage and backend security maintenance completely.
  - **Acceptance Criteria:**
    1. Built `dist/` assets contain zero secret tokens or private environment variables.

- **NFR-SEC-002** — Static Hosting Security Headers
  - **Description:** Production static hosting configuration shall enforce baseline HTTP security headers (`X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY` or CSP `frame-ancestors 'none'`).
  - **Priority:** Should Have
  - **Rationale:** Protects visitors against clickjacking and MIME-type sniffing via standard hosting headers.
  - **Acceptance Criteria:**
    1. Hosting configuration (e.g., `_headers` or `vercel.json`) specifies the recommended headers.

- **NFR-SEC-004** — External Link & Dependency Hygiene
  - **Description:** All external links opening in a new tab shall use `rel="noopener noreferrer"`, and project dependencies shall pass `npm audit` without critical/high advisories at release.
  - **Priority:** Must Have
  - **Rationale:** Maintains safe external navigation and clean supply-chain hygiene.
  - **Acceptance Criteria:**
    1. Static check confirms `rel="noopener noreferrer"` on external anchors and clean `npm audit` at release.

### 8.3 Usability & UX (`NFR-UX`)

- **NFR-UX-001** — Scannability & Visual Hierarchy
  - **Description:** Prose blocks shall maintain `<= 65ch` readable line measure, generous section/card spacing, bold display typography, and concise copy over dense walls of text.
  - **Priority:** Must Have
  - **Rationale:** Supports quick scanning by recruiters and engineering leads.
  - **Acceptance Criteria:**
    1. Visual inspection across desktop and mobile confirms balanced spacing and legible line widths.

- **NFR-UX-002** — Clear Interaction States
  - **Description:** All interactive controls (buttons, nav links, project links, theme toggle, and any optional copy-email button if included) shall expose distinct hover, active/pressed, and `:focus-visible` states.
  - **Priority:** Must Have
  - **Rationale:** Ensures clear visual feedback for both pointer and keyboard users.
  - **Acceptance Criteria:**
    1. Keyboard and pointer walkthrough verifies all interactive states on every control.

- **NFR-UX-003** — Non-Blocking Motion
  - **Description:** Entrance and scroll animations shall never delay access to critical content or leave sections hidden at `opacity: 0` when scrolling quickly.
  - **Priority:** Must Have
  - **Rationale:** Ensures visual polish never obstructs reading or navigation.
  - **Acceptance Criteria:**
    1. Fast-scrolling from top to bottom leaves zero sections stuck invisible.
    2. Hero headline and primary CTAs are immediately usable on initial render.

- **NFR-UX-004** — Graceful Missing Assets & Optional Data States
  - **Description:** Project cards without screenshots, without live demos, or with private repositories, as well as an omitted optional résumé, shall render cleanly without broken icons, empty whitespace holes, or layout misalignment.
  - **Priority:** Must Have
  - **Rationale:** Supports real-world student/private engineering projects responsibly.
  - **Acceptance Criteria:**
    1. Testing cards with missing `image`, `demoUrl`, or `repoUrl` confirms clean visual presentation.

- **NFR-UX-005** — Touch Target Sizing
  - **Description:** Interactive buttons, navigation links, and icon links on touch devices shall meet at least `44x44px` hit target dimensions.
  - **Priority:** Must Have
  - **Rationale:** Prevents mis-taps on mobile viewports.
  - **Acceptance Criteria:**
    1. Mobile viewport inspection confirms `>= 44px` interactive touch targets.

### 8.4 Accessibility (`NFR-A11Y`)

- **NFR-A11Y-001** — WCAG 2.1 Level AA Conformance
  - **Description:** The portfolio shall conform to WCAG 2.1 Level AA across both Light and Dark themes.
  - **Priority:** Must Have
  - **Rationale:** Ensures inclusive access for visitors using screen readers, keyboard navigation, or high-contrast settings.
  - **Acceptance Criteria:**
    1. Automated `axe-core` scan reports zero critical or serious violations in both Light and Dark modes.

- **NFR-A11Y-002** — Color Contrast Compliance
  - **Description:** Normal text shall maintain `>= 4.5:1` contrast ratio and large text/UI icons/borders shall maintain `>= 3:1` contrast ratio in both Light Mode and Dark Mode.
  - **Priority:** Must Have
  - **Rationale:** Guarantees legibility across displays and lighting conditions.
  - **Acceptance Criteria:**
    1. Contrast verification passes on all foreground/background token pairs in both themes.

- **NFR-A11Y-003** — Full Keyboard Navigability
  - **Description:** Every interactive element (skip link, navbar links, mobile drawer, theme toggle, hero CTAs, project links, contact links, and an optional copy-email button if included) shall be operable via keyboard alone (`Tab`, `Shift+Tab`, `Enter`, `Space`, `Esc`) with visible `:focus-visible` indicators.
  - **Priority:** Must Have
  - **Rationale:** Core accessibility requirement for keyboard and assistive-tech users.
  - **Acceptance Criteria:**
    1. Complete keyboard walkthrough from top to footer succeeds without focus traps or invisible focus states.

- **NFR-A11Y-004** — Semantic HTML & Heading Hierarchy
  - **Description:** The document shall use semantic HTML5 landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`), one `<h1>` (Hero name/title), and sequential heading levels (`h1 -> h2 -> h3`).
  - **Priority:** Must Have
  - **Rationale:** Enables reliable screen-reader landmark and heading navigation.
  - **Acceptance Criteria:**
    1. Document outline check confirms valid landmarks and zero skipped heading levels.

- **NFR-A11Y-005** — Accessible Labels & Live Announcements
  - **Description:** Icon-only buttons shall include `aria-label`; decorative backgrounds/icons shall use `aria-hidden="true"`; dynamic state changes (e.g., `"Email copied to clipboard"`, theme switch) shall announce cleanly via `aria-live="polite"`.
  - **Priority:** Must Have
  - **Rationale:** Keeps screen-reader users informed of interactive feedback.
  - **Acceptance Criteria:**
    1. DOM audit confirms accessible names on 100% of interactive buttons and links.

- **NFR-A11Y-006** — Reduced Motion Compliance & No-Animation Usability
  - **Description:** Enabling `prefers-reduced-motion: reduce` shall suppress all nonessential motion across the site—including positional reveals, staggered motion, scale/zoom effects, icon rotations, color transition delays, and any subtle decorative movement—via `<MotionConfig reducedMotion="user">` and CSS `@media (prefers-reduced-motion: reduce)`, leaving the site 100% usable.
  - **Priority:** Must Have
  - **Rationale:** Protects visitors with vestibular sensitivities and ensures complete functionality when motion is disabled.
  - **Acceptance Criteria:**
    1. Testing with `prefers-reduced-motion: reduce` confirms all nonessential motion is suppressed while 100% of content and controls remain immediately visible and functional.

### 8.5 SEO & Discoverability (`NFR-SEO`)

- **NFR-SEO-001** — Metadata, Social Previews & Deployment Verification
  - **Description:** `index.html` shall define an accurate `<title>`, `<meta name="description">`, canonical URL, Open Graph (`og:title`, `og:description`, `og:image`, `og:type`), and Twitter Card tags using static SPA markup (with zero SSR or backend infrastructure introduced solely for SEO). Deployed production builds shall verify social preview metadata and image accessibility.
  - **Priority:** Must Have
  - **Rationale:** Ensures professional link previews when shared while keeping static SPA architecture proportionate.
  - **Acceptance Criteria:**
    1. HTML head inspection confirms valid `<title>`, description, canonical URL, Open Graph, and Twitter tags.
    2. Post-deployment verification on the live URL confirms social preview metadata and `og:image` resolve properly with HTTP `200`.

- **NFR-SEO-003** — Static `robots.txt` & Basic `sitemap.xml`
  - **Description:** `public/` shall include a clean static `robots.txt` and single-URL `sitemap.xml` pointing to the canonical portfolio URL.
  - **Priority:** Should Have
  - **Rationale:** Supports clean search indexing with minimal static files.
  - **Acceptance Criteria:**
    1. `/robots.txt` and `/sitemap.xml` serve cleanly from the built output.

- **NFR-SEO-005** — Pre-Launch Placeholder Guard
  - **Description:** Production release shall verify that zero `[PLACEHOLDER` strings remain in rendered text or metadata.
  - **Priority:** Must Have
  - **Rationale:** Prevents unfinished placeholder copy from going live publicly.
  - **Acceptance Criteria:**
    1. Pre-launch text search across `src/data/` and `index.html` returns zero unresolved `[PLACEHOLDER` tokens.

### 8.6 Maintainability (`NFR-MAINT`)

- **NFR-MAINT-001** — Strict TypeScript & Code Quality
  - **Description:** TypeScript (`strict: true`), ESLint, and Prettier shall pass cleanly before build/release.
  - **Priority:** Must Have
  - **Rationale:** Catches broken data shapes and UI bugs early.
  - **Acceptance Criteria:**
    1. `tsc --noEmit` and `npm run lint` exit `0`.

- **NFR-MAINT-002** — Clean, Simple SPA Structure
  - **Description:** Source code shall follow a straightforward modular structure (`src/components/`, `src/sections/`, `src/data/`, `src/styles/`, `src/hooks/`).
  - **Priority:** Must Have
  - **Rationale:** Keeps the codebase easy to read and extend without enterprise boilerplate.
  - **Acceptance Criteria:**
    1. Code review confirms clean separation between layout/UI, section components, and static data files.

- **NFR-MAINT-003** — Zero-UI-Edit Content Updates
  - **Description:** Updating personal details, projects, skills, or résumé availability shall require editing only `src/data/*.ts` (and optional assets in `public/`), without modifying JSX layout components.
  - **Priority:** Must Have
  - **Rationale:** Ensures painless long-term maintenance.
  - **Acceptance Criteria:**
    1. Adding a test project or skill item works cleanly by editing `src/data/` only.

- **NFR-MAINT-004** — Clear `README.md`
  - **Description:** The repository shall include a concise `README.md` documenting local development, production build, how to update `src/data/*.ts`, and static deployment steps.
  - **Priority:** Must Have
  - **Rationale:** Enables effortless setup after months away from the repository.
  - **Acceptance Criteria:**
    1. Clean setup following `README.md` runs dev and build commands without undocumented steps.

### 8.7 Compatibility & Responsiveness (`NFR-COMPAT`)

- **NFR-COMPAT-001** — Modern Cross-Browser Support
  - **Description:** The SPA shall render and function properly across recent stable versions of Chrome, Firefox, Safari, Edge, Android Chrome, and iOS Safari.
  - **Priority:** Must Have
  - **Rationale:** Covers standard visitor browsers on desktop and mobile.
  - **Acceptance Criteria:**
    1. Visual and interactive checks pass on Chromium, Firefox, and WebKit/Safari.

- **NFR-COMPAT-002** — Responsive Layout Coverage
  - **Description:** All five sections, navigation, and footer shall adapt cleanly across mobile (`320px–639px`), tablet (`640px–1023px`), and desktop (`>= 1024px`) viewports with zero horizontal overflow (`scrollWidth <= innerWidth`).
  - **Priority:** Must Have
  - **Rationale:** Eliminates broken layouts on any screen width.
  - **Acceptance Criteria:**
    1. Automated/manual viewport checks at `375px`, `768px`, `1280px`, and `1440px` show zero horizontal scrollbars.

- **NFR-COMPAT-003** — Resilience When Animations or External Fonts Are Disabled
  - **Description:** All content, navigation, and contact links shall remain completely usable if animations are disabled (`prefers-reduced-motion`) or external scripts/fonts are blocked.
  - **Priority:** Must Have
  - **Rationale:** Guarantees baseline reliability regardless of user settings or network restrictions.
  - **Acceptance Criteria:**
    1. Disabling animations keeps 100% of sections visible, readable, and interactive.

---

## 9. UI/UX & Visual Direction Summary
*(Governed normatively by [DESIGN_REQUIREMENTS.md](./DESIGN_REQUIREMENTS.md).)*

1. **Confirmed Visual Direction — Modern Hybrid:** Minimal, clean structural layouts paired with bold, expressive typography, strong visual hierarchy, generous whitespace, distinctive accent colors, carefully restrained gradients and layered backgrounds, subtle glass effects where appropriate (e.g., sticky navbar), and premium project card presentation.
2. **Avoided Patterns:** Generic starter-template styling, excessive gradients, excessive glassmorphism, glowing neon clutter, and arbitrary percentage skill bars.
3. **Dual-Theme Design:** Intentionally crafted Light Mode and Dark Mode palettes with semantic CSS tokens and verified WCAG 2.1 AA contrast.
4. **Iconography:** Unified **Lucide Icons** (`lucide-react`) for UI affordances plus clean monochrome/theme-adaptive technology icons where helpful.

---

## 10. Animation & Interaction Summary
*(Full specification governed by [DESIGN_REQUIREMENTS.md §5](./DESIGN_REQUIREMENTS.md#5-animation--interaction-specification).)*

1. **Consistent Animation Language:** **Motion** (`motion/react`) + restrained CSS transitions share a unified timing/easing vocabulary (`cubic-bezier(0.22, 1, 0.36, 1)`), prioritizing mobile performance and immediate Hero visibility.
2. **Eight Reference Categories (`ANIM-01` – `ANIM-08`):** Treated as a **design reference** rather than a mandate to animate every section or list—used selectively where they improve hierarchy and feel:
   - `ANIM-01`: Hero entrance reveal (keeping Hero text immediately visible and usable).
   - `ANIM-02`: Selective smooth section entrance animations on scroll (avoiding repetitive animation on every block).
   - `ANIM-03`: Selective staggered reveals (e.g., primary project card grid, not every list).
   - `ANIM-04`: Project-card hover interactions (subtle image zoom and elevation, desktop pointer only).
   - `ANIM-05`: Button and link micro-interactions.
   - `ANIM-06`: Smooth navigation (with optional active-section indication).
   - `ANIM-07`: Restrained theme-switching transitions.
   - `ANIM-08`: Subtle background/layered visual effects only where they add clear value (static layered gradients preferred; avoid continuous decorative drift unless clearly justified).
3. **Explicit Safeguards:** No WebGL/3D scenes, no interactive 2D canvas, no excessive parallax, no custom cursor effects, and no animations blocking Hero content. `<MotionConfig reducedMotion="user">` + CSS `@media (prefers-reduced-motion: reduce)` suppress **all nonessential motion** (not just positional transitions).

---

## 11. System Architecture & Technology Direction
*(Full architecture documented in [TECHNICAL_ARCHITECTURE.md](./TECHNICAL_ARCHITECTURE.md).)*

1. **Recommended Stack:** **React + TypeScript + Vite + Tailwind CSS + Motion + Lucide Icons**.
2. **Static SPA Architecture:** Pure client-side SPA outputting optimized static HTML/CSS/JS bundles (`dist/`) deployable to any static CDN (Cloudflare Pages, Vercel, Netlify, GitHub Pages).
3. **Typed Static Data:** Local TypeScript modules (`src/data/profile.ts`, `src/data/projects.ts`, `src/data/skills.ts`) enforce compile-time structure without MDX or Zod build pipelines.
4. **Zero Backend Overhead:** No Next.js server rendering, API routes, databases, auth, or CMS.

---

## 12. Data & Content Baseline (Truthfulness Preserved)

### 12.1 Verified Baseline Facts & Placeholders
- **Owner Name:** `[PLACEHOLDER: Portfolio Owner Full Name]`
- **Professional Focus:** Software Engineering, Backend Development, Full-Stack Development, Artificial Intelligence.
- **Education (shown compactly in About Me):** `HiLCoE School of Computer Science and Technology`, Addis Ababa, Ethiopia; Expected Graduation: `2027` (`[PLACEHOLDER: Exact Degree Title & Start Year]`).
- **Experience Highlights (shown compactly in About Me):** `iCog Labs` — AI-related experience (`[PLACEHOLDER: Job Title, Employment Type, Dates & Approved Highlights]`).
- **Email & Socials:** `[PLACEHOLDER: Email]`, `[PLACEHOLDER: GitHub URL]`, `[PLACEHOLDER: LinkedIn URL]`, optional verified links.
- **Resume PDF:** `[PLACEHOLDER: Verified PDF Resume availability & path]`.

### 12.2 Seed Projects (`src/data/projects.ts`)
*All unverified project descriptions, technology stacks, completion statuses, and URLs remain placeholders until explicitly approved by the owner prior to publishing.*

| # | Seed Project Title | Suggested Tech Badges | Status | Pending Owner Inputs |
| :--- | :--- | :--- | :--- | :--- |
| 1 | **DAFTECH / Event Ticketing System** | `[PLACEHOLDER: Verified Stack]` | `[PLACEHOLDER: completed \| ongoing \| experimental \| omit]` | Description, verified stack, repo/demo URLs (optional), screenshot (optional) |
| 2 | **AI-Powered Recommendation & Semantic Search System** | `[PLACEHOLDER: Verified AI/ML Stack]` | `[PLACEHOLDER: completed \| ongoing \| experimental \| omit]` | Description, verified models/tools, repo/demo URLs (optional), preview image (optional) |
| 3 | **E-Commerce Application** | `Django`, `JavaScript`, `PostgreSQL` | `[PLACEHOLDER: completed \| ongoing \| experimental \| omit]` | Description, additional verified stack, repo/demo URLs (optional), screenshot (optional) |
| 4 | **Income and Expense Management Application** | `C#`, `.NET` | `[PLACEHOLDER: completed \| ongoing \| experimental \| omit]` | Description, UI/DB stack details, repo/demo URLs (optional), screenshot (optional) |
| 5 | **React-Based Interactive Games** | `React`, `[PLACEHOLDER: TS/JS]` | `[PLACEHOLDER: completed \| ongoing \| experimental \| omit]` | Description, live demo URL (optional), repo URL (optional), screenshot (optional) |

---

## 13. Implementation Roadmap (3 Phases)

### Phase 1: Foundation and Visual System
- **Scope:** Initialize Vite + React + TypeScript (strict) + Tailwind CSS; define Modern Hybrid Light & Dark CSS design tokens; implement zero-flash theme script in `index.html`, theme persistence hook, and Theme Toggle; configure typography; build global layout shell (Sticky Navbar, Mobile Drawer, Skip-to-Content link, minimal Footer); create static typed data files (`src/data/profile.ts`, `projects.ts`, `skills.ts`) with verified baseline + explicit `[PLACEHOLDER]`s.
- **Deliverables:** Running SPA skeleton with Light/Dark mode switching, responsive navigation, and typed data structure.
- **Acceptance Criteria:** Zero FOUC on theme reload; mobile drawer keyboard accessible; `tsc --noEmit` and ESLint pass cleanly.

### Phase 2: Core Portfolio Sections and Interactions
- **Scope:** Implement all 5 primary sections—Hero (`FR-HOME-001..003`), About Me with compact Education & Experience highlights (`FR-ABOUT-001..003`), Projects Showcase with array order, optional status/featured badges & graceful missing-media/link states (`FR-PROJECT-001..003`, `007`, `011`, `012`), Categorized Skills with icons/badges and zero percentage bars (`FR-SKILL-001..003`), and Contact with `mailto:` and verified social links (`FR-CONTACT-001`, optional `006`)—plus optional Resume CTA guard (`FR-RESUME-001..003`).
- **Deliverables:** Complete single-page portfolio presenting all five sections responsively across mobile, tablet, and desktop.
- **Acceptance Criteria:** Zero horizontal overflow across `375px`–`1440px`; missing screenshots/links/resume degrade cleanly; zero percentage bars exist.

### Phase 3: Animation Refinement, Accessibility, Optimization, and Deployment
- **Scope:** Implement and refine the unified Motion language selectively using `ANIM-01`–`ANIM-08` as reference (keeping Hero immediately visible, prioritizing mobile performance, and avoiding continuous decorative drift unless clearly valuable); verify `<MotionConfig reducedMotion="user">` and CSS `@media (prefers-reduced-motion: reduce)` suppress all nonessential motion; run keyboard navigation & `axe-core` WCAG 2.1 AA audits across both themes; optimize project images, fonts, and static SEO/OG metadata (`index.html`, `robots.txt`, `sitemap.xml`); obtain explicit owner approval on all personal/project content (`[PLACEHOLDER]` replacement); deploy to static hosting and verify live social preview metadata.
- **Deliverables:** Production-ready static SPA deployed to the owner's chosen host/domain with verified social previews.
- **Acceptance Criteria:** All Section 15 Release Acceptance Criteria satisfied.

---

## 14. Revised MVP Definition

The **MVP** delivers the complete, focused single-page developer portfolio containing **only**:
1. A polished single-page website (SPA).
2. Hero section.
3. About Me section (with compact Education & Experience highlights).
4. Project showcase (cards with title, description, tech tags, safe links, and optional previews, featured emphasis, and status badges where useful).
5. Skills section (clean visual groupings, zero percentage bars).
6. Contact section (`mailto:` email CTA and verified social links; optional click-to-copy email `FR-CONTACT-006` if included).
7. Intentional Light and Dark themes (persistent + system-aware + zero FOUC).
8. Purposeful, selective Motion animation language (`ANIM-01`–`ANIM-08` as reference; optional active-section indicator `FR-NAV-003` and selective background/stagger motion; nonessential motion suppressed under `prefers-reduced-motion`).
9. Responsive behavior across mobile, tablet, and desktop.
10. Basic static SEO metadata, accessibility compliance, and static deployment readiness.

*All multi-route case studies, MDX/Zod pipelines, backend contact APIs, filtering/search, analytics, blogs, and admin tools remain excluded.*

---

## 15. Acceptance Criteria (Release Go / No-Go Checklist)

Before declaring the portfolio ready for public release:
1. **Verified Content & Owner Approval:** All `[PLACEHOLDER: ...]` tokens are replaced and **explicitly approved by the portfolio owner before publishing** (with unprovided optional fields cleanly omitted).
2. **Five-Section Scope Enforced:** Only Hero, About Me, Projects, Skills, and Contact exist as primary sections; zero bloated modules or dead routes.
3. **Visual & Theme Quality:** Modern Hybrid Light and Dark modes render cleanly with WCAG 2.1 AA contrast (`>= 4.5:1` text, `>= 3:1` UI) and zero FOUC.
4. **Motion & Reduced-Motion Parity:** Consistent Motion language keeps Hero immediately visible, uses selective staggers, preserves mobile smoothness, and suppresses all nonessential motion under `prefers-reduced-motion: reduce`.
5. **Accessibility & Responsiveness:** Full keyboard navigation, semantic landmarks, `>= 44x44px` mobile touch targets, zero `axe-core` critical/serious issues, and zero horizontal overflow (`320px`–`1440px+`).
6. **Build & Deployed SEO Verification:** `tsc --noEmit`, ESLint, and `vite build` pass cleanly; `robots.txt` and `sitemap.xml` are present; **social preview metadata (`og:title`, `og:description`, `og:image`, Twitter Card, canonical URL) is verified on the deployed site**; zero secrets or unnecessary external services exist.

---

## 16. Risks and Mitigation Strategies

| Risk ID | Risk Description | Likelihood | Impact | Mitigation Strategy |
| :--- | :--- | :--- | :--- | :--- |
| **RSK-001** | **Over-animation hurts mobile smoothness or delays content** | Medium | High | Animate `transform`/`opacity` only; avoid 3D/2D canvas/heavy parallax; enforce `<MotionConfig reducedMotion="user">` and non-blocking above-the-fold Hero text. |
| **RSK-002** | **Unverified `[PLACEHOLDER]` content ships to production** | Medium | High | Keep explicit `[PLACEHOLDER: ...]` syntax and run a pre-launch grep check across `src/data/` and `index.html`. |
| **RSK-003** | **Missing screenshots or private repos break card symmetry** | High | Medium | Design an intentional clean fallback preview frame and flexible link footer so private/no-demo projects look cohesive. |
| **RSK-006** | **Light Mode looks like inverted Dark Mode or fails contrast** | Low | High | Define independent semantic Light/Dark palettes in CSS variables and verify both with `axe-core` contrast checks. |

---

## 17. Requirements Traceability & Open Questions
- **Traceability Matrix:** Complete bidirectional mapping of active, revised, and removed v1.0.0 requirements is maintained in [TRACEABILITY_MATRIX.md](./TRACEABILITY_MATRIX.md).
- **Open Questions:** Pending stakeholder confirmations (`OQ-001` through `OQ-008`) are documented in [PRODUCT_DECISIONS.md §4](./PRODUCT_DECISIONS.md#4-unresolved-decisions--questions-for-stakeholder).
