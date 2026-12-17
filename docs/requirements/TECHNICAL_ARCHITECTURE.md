# Technical Architecture Specification

**Document Version:** 1.1.0  
**Date:** 2026-12-17  
**Status:** Draft — Awaiting Owner Approval  
**Related Documents:** [SRS.md](./SRS.md) · [PRODUCT_DECISIONS.md](./PRODUCT_DECISIONS.md) · [DESIGN_REQUIREMENTS.md](./DESIGN_REQUIREMENTS.md) · [TRACEABILITY_MATRIX.md](./TRACEABILITY_MATRIX.md)

---

## 1. Architectural Goals & Principles

1. **Proportional Simplicity:** Match the architecture strictly to a minimal single-page developer portfolio SPA—zero server rendering infrastructure, zero backend APIs, zero databases, and zero CMS complexity.
2. **Modern Frontend Foundation:** Standardize on **React + TypeScript + Vite + Tailwind CSS + Motion + Lucide Icons** for fast builds, clean DX, and crisp interactive motion.
3. **Compile-Time Data Safety:** Store profile, projects, and skills in strongly typed TypeScript files (`src/data/*.ts`) verified by `tsc --noEmit` without Zod or MDX runtime pipelines.
4. **Zero-Flash Dual Themes:** Resolve Light/Dark preference via a tiny synchronous `<head>` script before React mounts, backed by CSS custom properties and `localStorage` persistence.
5. **Static CDN Readiness:** Output a self-contained static bundle (`dist/`) deployable effortlessly to Cloudflare Pages, Vercel, Netlify, or GitHub Pages with zero runtime secrets.

---

## 2. Technology Evaluation & Recommended Stack

### 2.1 Frontend Framework & Build Tool
| Option | Strengths | Assessment for This Scope | Verdict |
| :--- | :--- | :--- | :--- |
| **React + TypeScript + Vite** | Fast HMR & builds, simple SPA mental model, pure static `dist/` output, zero server/RSC complexity, seamless integration with Tailwind CSS & Motion. | Ideal fit for a single-page 5-section portfolio with no backend routes or per-project detail pages. | **Recommended** |
| **Next.js (App Router)** | Built-in SSR/RSC, `/projects/[slug]` SSG, Route Handlers (`/api/contact`). | Unnecessary overhead now that multi-page case studies, MDX, and Contact API are out of scope. | Removed (Overkill) |
| **Astro** | Low baseline JS for content sites. | Unified React + Motion (`layoutId`, `AnimatePresence`, `<MotionConfig>`) across a 5-section interactive SPA is cleaner in a pure React + Vite tree. | Not Selected |

### 2.2 Styling, Icons & Animation Layer
| Layer | Recommended Choice | Alternatives Rejected | Rationale |
| :--- | :--- | :--- | :--- |
| **Styling & Tokens** | **Tailwind CSS v4 + Semantic CSS Variables** | Styled Components, CSS Modules | Clean utility styling paired with semantic Light/Dark CSS tokens (`--bg-canvas`, `--bg-surface`, `--accent-primary`, etc.). |
| **Theme Engine** | **Inline Pre-Paint Script + React `useTheme` Hook** | `next-themes` (Next.js oriented) | ~20 lines of dependency-free code prevents FOUC, detects `prefers-color-scheme`, and persists overrides in `localStorage`. |
| **Animation** | **Motion (`motion/react`) + CSS Transitions** | GSAP + ScrollTrigger, Three.js / WebGL, custom 2D Canvas | Single declarative library supporting `<MotionConfig reducedMotion="user">`, selective scroll reveals, selective staggered grids, and optional `layoutId` active nav indicators (only if final design requires them) without 3D/Canvas bloat. |
| **Iconography** | **Lucide Icons (`lucide-react`)** | Mixed icon packs | Crisp, uniform stroke icons (`1.75px`) with tree-shakeable imports. |

### 2.3 Content & Infrastructure Decisions
- **Content Storage:** Static typed TypeScript modules (`src/data/profile.ts`, `src/data/projects.ts`, `src/data/skills.ts`).
  - *Removed:* MDX files, Zod schemas, filesystem repository adapters, headless CMS, and admin dashboards.
- **Contact Mechanism:** Direct `mailto:` action and external links to GitHub/LinkedIn (with click-to-copy email as an optional enhancement).
  - *Removed:* `POST /api/contact`, Resend SDK, Cloudflare Turnstile, and server-side rate limiting.
- **SEO & Metadata:** Static `<title>`, `<meta description>`, canonical URL, Open Graph, Twitter Card tags in `index.html`, plus static `public/robots.txt` and `public/sitemap.xml`—verified after deployment without introducing SSR or backend infrastructure.
- **Resume Handling:** Optional static PDF placed in `public/resume/` and toggled/configured via `profile.resume` in `src/data/profile.ts`.
- **Analytics:** Explicitly excluded from MVP to avoid unnecessary third-party scripts.

---

## 3. High-Level System Architecture

```mermaid
flowchart LR
    Owner["Portfolio Owner (Edits src/data/*.ts & public/)"] -->|"git push"| CI["Static Build (tsc + vite build)"]
    CI -->|"Generates dist/"| CDN["Static Hosting CDN (Cloudflare Pages / Vercel / Netlify / GitHub Pages)"]
    CDN -->|"HTTPS GET (HTML / CSS / JS / WebP / PDF)"| Browser["Visitor Browser (Desktop / Tablet / Mobile)"]
    Browser -->|"OS prefers-color-scheme & localStorage"| Theme["Zero-Flash Theme Init & Toggle"]
    Browser -->|"mailto: / External Links"| External["Mail Client / GitHub / LinkedIn / Live Demos"]
```

### Key Architectural Characteristics
1. **Single-Bundle Static Delivery:** `vite build` produces static HTML (`index.html`), hashed CSS/JS chunks, optimized images, and optional résumé PDF—requiring zero Node.js server runtime or serverless functions.
2. **Zero Client Secrets:** No `.env` API secrets exist; nothing sensitive can leak into client JavaScript.
3. **Resilient External Boundaries:** Outbound links (`GitHub`, `LinkedIn`, `Live Demo`, `mailto:`) have zero runtime SDK dependencies.

---

## 4. Proposed Directory Structure

*(Blueprint only—no application code or files created during requirements revision.)*

```text
portfolio/
├── docs/
│   └── requirements/               # SRS, Product Decisions, Design, Architecture, Traceability
├── public/
│   ├── images/
│   │   └── projects/               # Optimized WebP/AVIF/PNG project previews
│   ├── resume/                     # Optional static PDF resume asset
│   ├── favicon.svg                 # Brand favicon
│   ├── og-image.png                # Social preview image (1200x630)
│   ├── robots.txt                  # Search crawler directives
│   └── sitemap.xml                 # Single-URL sitemap
├── index.html                      # Document shell, SEO/OG meta tags, zero-flash theme script
├── package.json
├── tsconfig.json                   # Strict TypeScript config (strict: true)
├── vite.config.ts                  # Vite + React + Tailwind plugin config
└── src/
    ├── main.tsx                    # React root mount + <MotionConfig reducedMotion="user">
    ├── App.tsx                     # Single-page composition (Navbar + 5 Sections + Footer)
    ├── styles/
    │   └── index.css               # Tailwind import, Light/Dark CSS custom properties, font faces
    ├── hooks/
    │   └── useTheme.ts             # Light/Dark state, localStorage & prefers-color-scheme sync
    │       # (optional useActiveSection.ts if active-section indicator is included)
    ├── data/
    │   ├── profile.ts              # Identity, About narrative, HiLCoE & iCog highlights, contact, resume
    │   ├── projects.ts             # Selected projects in array order (required: title/description/technologies; optional: status?, featured?, image?, repoUrl?, demoUrl?)
    │   └── skills.ts               # Categorized skills groupings
    ├── components/
    │   ├── layout/
    │   │   ├── Navbar.tsx          # Sticky frosted header, section links, ThemeToggle, MobileMenu
    │   │   ├── MobileDrawer.tsx    # Accessible responsive drawer (< 768px)
    │   │   ├── ThemeToggle.tsx     # Sun/Moon accessible toggle button
    │   │   └── Footer.tsx          # Minimal attribution & quick links (no back-to-top unless clearly needed)
    │   ├── motion/
    │   │   ├── Reveal.tsx          # Non-blocking scroll reveal wrapper (once: true)
    │   │   └── StaggerGroup.tsx    # Selective staggered grid entrance wrapper
    │   └── ui/
    │       ├── SectionHeading.tsx  # Consistent numbered/editorial section title
    │       ├── StatusBadge.tsx     # Optional Completed / Ongoing / Experimental badge
    │       ├── ProjectCard.tsx     # Card with hover elevation/zoom & graceful fallback frame
    │       └── SkillBadge.tsx      # Clean icon + label pill
    └── sections/
        ├── Hero.tsx                # Section 1: Identity, headline, intro, CTAs, socials, optional resume
        ├── About.tsx               # Section 2: Narrative + compact HiLCoE & iCog Labs card
        ├── Projects.tsx            # Section 3: Selected project cards grid (array order)
        ├── Skills.tsx              # Section 4: Categorized technical skills
        └── Contact.tsx             # Section 5: Direct mailto:, verified socials, optional copy email
```

---

## 5. TypeScript Data Contracts (`src/data/`)

All data modules use strict TypeScript interfaces checked by `tsc --noEmit`:

### 5.1 Profile Data (`src/data/profile.ts`)
```ts
export interface ProfileData {
  fullName: string;
  brandMark: string;
  headline: string;
  heroIntro: string;
  location: string;
  email: string;
  availability: string;
  about: {
    paragraphs: string[];
    interests: string[];
    enjoyBuilding: string;
    education: {
      institution: string;
      location: string;
      degree: string;
      period: string;
      expectedGraduation: string;
    };
    experienceHighlights: Array<{
      organization: string;
      role: string;
      period: string;
      highlight: string;
      url?: string;
    }>;
  };
  resume: {
    enabled: boolean;
    url: string;
    fileName: string;
  };
  socials: Array<{
    label: string;
    href: string;
    icon: 'github' | 'linkedin' | 'globe' | 'mail';
  }>;
}
```

### 5.2 Project Data (`src/data/projects.ts`)
Projects render in natural array order; only `title`, `description`, and `technologies` are required, keeping optional fields genuinely optional:
```ts
export type ProjectStatus = 'completed' | 'ongoing' | 'experimental';

export interface ProjectItem {
  title: string;
  description: string;
  technologies: string[];
  status?: ProjectStatus;
  featured?: boolean;
  image?: {
    src: string;
    alt: string;
  };
  repoUrl?: string;
  demoUrl?: string;
}
```

### 5.3 Skills Data (`src/data/skills.ts`)
```ts
export interface SkillCategory {
  id: string;
  title: string;
  items: Array<{
    name: string;
    iconKey?: string;
  }>;
}
```

---

## 6. Theme Initialization & Scroll Navigation Flow

### 6.1 Zero-Flash Theme Resolution
1. **Before First Paint (`index.html` inline `<script>`):**
   - Reads `localStorage.getItem('theme')`.
   - If `'light'` or `'dark'`, applies `data-theme` / `.dark` class on `<html>` immediately.
   - Otherwise, evaluates `window.matchMedia('(prefers-color-scheme: dark)').matches` and applies the matching theme (or default fallback per `OQ-008`).
2. **Runtime Toggle (`useTheme` hook):**
   - Toggles class/attribute on `<html>`, saves explicit preference to `localStorage`, and triggers restrained CSS color/background/border transitions (`180ms ease`, suppressed under `prefers-reduced-motion: reduce`).

### 6.2 Section Navigation
- Primary navigation uses native anchor links (`#about`, `#projects`, `#skills`, `#contact`) with CSS `scroll-behavior: smooth` (disabled under `prefers-reduced-motion`) and `scroll-margin-top` so section headings clear the sticky header.
- An optional `useActiveSection` hook (`IntersectionObserver`) may be added if the final visual design benefits from active-section nav highlighting.

---

## 7. Deployment & Hosting

- **Build Command:** `npm run build` (`tsc -b && vite build` outputting static `dist/`).
- **Target Hosting:** Any modern static CDN—**Cloudflare Pages**, **Vercel**, **Netlify**, or **GitHub Pages**.
- **Security Headers:** Configured via host header file (e.g., `public/_headers` for Cloudflare Pages/Netlify or `vercel.json` for Vercel) setting `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, and `X-Frame-Options: DENY`.
- **Key Technical Trade-Offs:**
  1. **Static SPA vs. Next.js SSR:** Trades away dynamic server routes and per-project URLs (`/projects/[slug]`) in exchange for dramatically simpler code, zero backend maintenance, and instant static CDN hosting.
  2. **TypeScript Compile-Time Types vs. Runtime Zod + MDX:** Zero runtime validation bundle weight while maintaining strict schema safety at build time (`tsc`).
  3. **Motion + CSS vs. 2D Canvas / WebGL:** Eliminates GPU/battery overhead and mobile scroll jank while still delivering refined entrance, stagger, hover, and navigation animations.
