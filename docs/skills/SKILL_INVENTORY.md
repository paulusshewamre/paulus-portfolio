# Portfolio Project Skill Inventory

**Document Version:** 1.0.0  
**Date:** 2026-12-17  
**Project Scope:** Personal Developer Portfolio SPA (`SRS v1.1.0`)  
**Workspace Discovery Path:** `.agents/skills/<skill-name>/SKILL.md`

---

## A. Project Context

This curated, project-scoped skill collection was assembled prior to Stitch visual design exploration and implementation to equip AGY with specialized expertise aligned to the locked portfolio architecture:

- **Product & Sections:** Minimal single-page SPA containing **Hero**, **About Me**, **Projects**, **Skills**, and **Contact**.
- **Locked Stack:** React + TypeScript + Vite + Tailwind CSS v4 + Motion (`motion/react`) + Lucide Icons.
- **Design & Quality Priorities:** *Modern Hybrid* visual direction, complete intentional Light and Dark themes (`180ms ease` transitions), purposeful and restrained animations honoring `prefers-reduced-motion: reduce`, WCAG 2.1/2.2 AA accessibility, responsive behavior, static SEO readiness, and lean bundle performance.
- **Discovery & Scoping Mechanism:** Per AGY's customization specification (`agy-customizations`), workspace-specific skills placed in `.agents/skills/*/SKILL.md` are discovered automatically with highest precedence, leaving global AGY plugins (`a11y-debugging`, `chrome-devtools`, `debug-optimize-lcp`, `web-perf`, etc.) untouched and unduplicated.

---

## B. Installed Skills (19 Project-Scoped Skills)

### 1. UI/UX, Visual Design & Design Systems

#### 1.1 `frontend-design`
- **Capability Category:** UI/UX & Visual Design
- **Main Purpose:** Guides distinctive, editorial-grade visual direction, typography, layout restraint, and anti-template craft.
- **Source Repository & URL:** `anthropics/skills` — https://github.com/anthropics/skills/tree/main/skills/frontend-design
- **Installed Path:** `.agents/skills/frontend-design/SKILL.md`
- **Why Selected:** Official Anthropic skill focused directly on avoiding generic template aesthetics and executing deliberate *Modern Hybrid* visual identities.
- **How AGY Should Use It:** Activate during Stitch design direction validation, hero/card visual framing, typography pairing, and pre-implementation visual self-critique.

#### 1.2 `web-design-guidelines`
- **Capability Category:** UI/UX Design & Quality Audit
- **Main Purpose:** Audits UI code against 100+ Vercel Web Interface Guidelines covering accessibility, focus states, typography, image sizing, performance, touch interactions, and dark mode (`color-scheme`).
- **Source Repository & URL:** `vercel-labs/agent-skills` — https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines
- **Installed Path:** `.agents/skills/web-design-guidelines/SKILL.md`
- **Why Selected:** Official Vercel skill with zero external runtime scripts (`references/command.md` bundled locally); provides concrete `file:line` design/UX review discipline.
- **How AGY Should Use It:** Run as a structured design/UX/accessibility compliance audit against implemented `.tsx` and `.css` files before release.

#### 1.3 `visual-design-foundations`
- **Capability Category:** Visual Design, Typography & Color
- **Main Purpose:** Defines modular typography scales, line-height ratios, 8-point spacing rhythm, semantic color tokens, WCAG contrast calculations, and icon sizing systems.
- **Source Repository & URL:** `wshobson/agents` — https://github.com/wshobson/agents/tree/main/plugins/ui-design/skills/visual-design-foundations
- **Installed Path:** `.agents/skills/visual-design-foundations/SKILL.md`
- **Why Selected:** Complements high-level art direction with concrete typographic scales, contrast math, and spacing ratios matching `DESIGN_REQUIREMENTS.md`.
- **How AGY Should Use It:** Reference when translating `DESIGN_REQUIREMENTS.md §2` tokens into CSS custom properties and verifying Light/Dark contrast ratios.

#### 1.4 `design-system-patterns`
- **Capability Category:** Design Systems & Theming
- **Main Purpose:** Establishes primitive/semantic/component token hierarchies, `prefers-color-scheme` + `localStorage` theming infrastructure, and scalable component variant APIs.
- **Source Repository & URL:** `wshobson/agents` — https://github.com/wshobson/agents/tree/main/plugins/ui-design/skills/design-system-patterns
- **Installed Path:** `.agents/skills/design-system-patterns/SKILL.md`
- **Why Selected:** Directly supports intentional Light/Dark dual-theme token architecture without token sprawl or naive color inversion.
- **How AGY Should Use It:** Consult when designing CSS token structure, `useTheme` state, and reusable UI primitives (`ProjectCard`, `StatusBadge`, `SkillBadge`).

---

### 2. Motion & Animation

#### 2.1 `emil-design-eng`
- **Capability Category:** Motion Design & Interaction Engineering
- **Main Purpose:** Teaches tactile micro-interactions, custom `ease-out` curves, sub-300ms UI timing budgets, `:active` press scale, GPU-only transforms, touch hover gating, and animation restraint.
- **Source Repository & URL:** `emilkowalski/skills` — https://github.com/emilkowalski/skills/tree/main/skills/emil-design-eng
- **Installed Path:** `.agents/skills/emil-design-eng/SKILL.md`
- **Why Selected:** Industry-standard interaction craft from Emil Kowalski (Sonner, Vaul); emphasizes *when not to animate* just as strongly as how to animate.
- **How AGY Should Use It:** Apply to button/link micro-interactions, project-card hover states (`@media (hover: hover)`), and theme/drawer transitions.

#### 2.2 `choreograph`
- **Capability Category:** Motion Choreography
- **Main Purpose:** Coordinates multi-element sequences (Lead/Support/Decoration/Static roles), selective non-uniform staggers, one-entrance-per-container discipline, and reduced-motion collapse.
- **Source Repository & URL:** `emilkowalski/skills` — https://github.com/emilkowalski/skills/tree/main/skills/choreograph
- **Installed Path:** `.agents/skills/choreograph/SKILL.md`
- **Why Selected:** Directly prevents bloated, slow staggered reveals and keeps Hero content immediately usable while preserving *Modern Hybrid* polish (`RECIPES.md` bundled).
- **How AGY Should Use It:** Use when implementing `ANIM-01` (Hero reveal) and selective `ANIM-02`/`ANIM-03` (Projects grid reveals) so choreography never delays reading or interaction.

#### 2.3 `animation-performance`
- **Capability Category:** Animation Performance
- **Main Purpose:** Enforces composite-only (`transform`/`opacity`) animations, prevents React per-frame state re-renders, avoids main-thread layout/paint thrashing, and guides DevTools verification on mid-range mobile devices.
- **Source Repository & URL:** `emilkowalski/skills` — https://github.com/emilkowalski/skills/tree/main/skills/animation-performance
- **Installed Path:** `.agents/skills/animation-performance/SKILL.md`
- **Why Selected:** Directly guards mobile smoothness (`NFR-PERF-005`) and prevents `layout`/`layoutId` or `blur()` bottlenecks on busy frames.
- **How AGY Should Use It:** Consult when implementing scroll/hover animations and auditing motion performance before Phase 3 completion.

#### 2.4 `framer-motion`
- **Capability Category:** Motion for React (`motion/react`)
- **Main Purpose:** Provides 42 prioritized React Motion optimization rules covering `LazyMotion` bundle reduction, `useMotionValue`/`useTransform`, `viewport={{ once: true }}`, `AnimatePresence`, and `layoutId`.
- **Source Repository & URL:** `pproenca/dot-skills` — https://github.com/pproenca/dot-skills/tree/main/skills/.experimental/framer-motion
- **Installed Path:** `.agents/skills/framer-motion/SKILL.md`
- **Why Selected:** Strongest structured reference for Motion React bundle discipline (`LazyMotion` + `m`) and zero-rerender patterns.
- **How AGY Should Use It:** Use for React Motion architecture (`LazyMotion`, `viewport={{ once: true }}`), substituting `motion/react` imports per `TECHNICAL_ARCHITECTURE.md` instead of the older `framer-motion` package name shown in some examples.

---

### 3. Frontend Engineering (React, TypeScript, Tailwind CSS v4, Vite)

#### 3.1 `react`
- **Capability Category:** Modern React (React 19 SPA Patterns)
- **Main Purpose:** Covers modern React 19 patterns (`ref` as prop, `<Context>`, derived state during render, effect cleanup, and codebase deduplication/hygiene) explicitly scoped away from Next.js App Router.
- **Source Repository & URL:** `pproenca/dot-skills` — https://github.com/pproenca/dot-skills/tree/main/skills/.curated/react
- **Installed Path:** `.agents/skills/react/SKILL.md`
- **Why Selected:** Curated, React 19-accurate, and free of Next.js App Router assumptions, matching our Vite SPA architecture.
- **How AGY Should Use It:** Apply when authoring section components, custom hooks (`useTheme`), and performing codebase-hygiene sweeps (removing dead code or duplicated logic).

#### 3.2 `vercel-composition-patterns`
- **Capability Category:** React Component Architecture
- **Main Purpose:** Eliminates boolean-prop proliferation in favor of clean `children` composition, explicit variants, and maintainable component boundaries.
- **Source Repository & URL:** `vercel-labs/agent-skills` — https://github.com/vercel-labs/agent-skills/tree/main/skills/composition-patterns
- **Installed Path:** `.agents/skills/vercel-composition-patterns/SKILL.md`
- **Why Selected:** Official Vercel React architecture skill; keeps `ProjectCard`, `SectionHeading`, `Navbar`, and `ui/` primitives simple and composable.
- **How AGY Should Use It:** Use when designing component props and avoiding messy boolean mode flags.

#### 3.3 `tailwind-design-system`
- **Capability Category:** Tailwind CSS v4 & Tokens
- **Main Purpose:** Implements CSS-first Tailwind CSS v4 configuration (`@import "tailwindcss"`, `@theme`, `@custom-variant dark`, semantic tokens, and `@starting-style`) with zero external sync scripts.
- **Source Repository & URL:** `wshobson/agents` — https://github.com/wshobson/agents/tree/main/plugins/frontend-mobile-development/skills/tailwind-design-system
- **Installed Path:** `.agents/skills/tailwind-design-system/SKILL.md`
- **Why Selected:** Targets Tailwind v4 cleanly in pure Markdown without requiring external Python doc-sync downloads.
- **How AGY Should Use It:** Use when writing `src/styles/index.css` (`@theme`, `.dark` token overrides) and utility-based UI components.

#### 3.4 `tailwind-responsive-ui`
- **Capability Category:** Responsive Design (Tailwind CSS)
- **Main Purpose:** Provides 49 prioritized responsive rules covering mobile-first breakpoints, fluid `clamp()` typography, `44px` minimum touch targets, `hover-to-tap`, and overflow prevention.
- **Source Repository & URL:** `pproenca/dot-skills` — https://github.com/pproenca/dot-skills/tree/main/skills/.experimental/tailwind-responsive-ui
- **Installed Path:** `.agents/skills/tailwind-responsive-ui/SKILL.md`
- **Why Selected:** Directly addresses `NFR-COMPAT-002` (zero horizontal overflow across `320px–1440px`) and `NFR-UX-005` (`>= 44x44px` mobile touch targets).
- **How AGY Should Use It:** Apply when structuring the 5 responsive sections, mobile navigation drawer, and responsive card grids.

#### 3.5 `typescript-advanced-types`
- **Capability Category:** TypeScript
- **Main Purpose:** Guides strict compile-time modeling (`interface` contracts, discriminated unions, `unknown` over `any`, type guards, `const` assertions) without runtime schema bloat.
- **Source Repository & URL:** `wshobson/agents` — https://github.com/wshobson/agents/tree/main/plugins/javascript-typescript/skills/typescript-advanced-types
- **Installed Path:** `.agents/skills/typescript-advanced-types/SKILL.md`
- **Why Selected:** Aligns with `TECHNICAL_ARCHITECTURE.md §5` (`tsc --noEmit` strict compile-time safety replacing Zod).
- **How AGY Should Use It:** Use when defining `src/data/profile.ts`, `src/data/projects.ts`, `src/data/skills.ts`, and component prop interfaces.

#### 3.6 `vite`
- **Capability Category:** Vite Build & Tooling
- **Main Purpose:** Covers `vite.config.ts`, ESM conventions, asset handling (`public/`, asset queries), environment behavior, and optimized production `dist/` builds.
- **Source Repository & URL:** `antfu/skills` — https://github.com/antfu/skills/tree/main/skills/vite
- **Installed Path:** `.agents/skills/vite/SKILL.md`
- **Why Selected:** Authoritative ecosystem reference maintained by Anthony Fu (`antfu/skills`), zero scripts, pure Vite focus.
- **How AGY Should Use It:** Use during Phase 1 Vite setup and Phase 3 production bundle/asset verification (`vite build`, `vite preview`).

---

### 4. Accessibility, Performance, SEO & Testing

#### 4.1 `accessibility-compliance`
- **Capability Category:** Accessibility (WCAG 2.2 AA)
- **Main Purpose:** Guides semantic HTML, ARIA patterns, keyboard navigation, focus management, live regions, `prefers-reduced-motion`, 200% zoom, and mobile screen-reader support.
- **Source Repository & URL:** `wshobson/agents` — https://github.com/wshobson/agents/tree/main/plugins/ui-design/skills/accessibility-compliance
- **Installed Path:** `.agents/skills/accessibility-compliance/SKILL.md`
- **Why Selected:** Provides proactive implementation patterns that pair cleanly with the already-installed runtime Chrome DevTools `a11y-debugging` plugin skill.
- **How AGY Should Use It:** Reference when implementing the skip link, mobile drawer focus handling, accessible status badges, and keyboard walkthrough checks.

#### 4.2 `react-optimise`
- **Capability Category:** Frontend Performance
- **Main Purpose:** Covers SPA bundle size optimization, barrel-file elimination, image lazy loading & LCP priority, CLS size reservations, and render bottleneck prevention.
- **Source Repository & URL:** `pproenca/dot-skills` — https://github.com/pproenca/dot-skills/tree/main/skills/.experimental/react-optimise
- **Installed Path:** `.agents/skills/react-optimise/SKILL.md`
- **Why Selected:** React-SPA-specific optimization guide complementing the global `web-perf` and `debug-optimize-lcp` browser-auditing skills.
- **How AGY Should Use It:** Use during Phase 3 to keep the Vite production bundle lean (`NFR-PERF-003`), reserve media dimensions (`CLS <= 0.1`), and optimize asset loading.

#### 4.3 `seo-audit`
- **Capability Category:** Static SPA SEO
- **Main Purpose:** Structured technical and on-page SEO audit covering `robots.txt`, `sitemap.xml`, canonicals, `<title>`, `<meta description>`, heading hierarchy, and live browser checks.
- **Source Repository & URL:** `coreyhaines31/marketingskills` — https://github.com/coreyhaines31/marketingskills/tree/main/skills/seo-audit
- **Installed Path:** `.agents/skills/seo-audit/SKILL.md`
- **Why Selected:** Well-maintained open-source SEO audit checklist (`v2.3.1`); pure Markdown with zero scripts.
- **How AGY Should Use It:** Apply technical crawlability and on-page sections (`robots.txt`, `sitemap.xml`, canonical, `<title>`/`<meta description>`, deployed OG check) proportionally to our single-page SPA, ignoring multi-page/SaaS/local-SEO branches.

#### 4.4 `vitest`
- **Capability Category:** Unit & Integration Testing
- **Main Purpose:** Fast Vite-native test configuration, Vitest `test`/`expect`/`vi` APIs, jsdom/happy-dom environments, and coverage setup.
- **Source Repository & URL:** `antfu/skills` — https://github.com/antfu/skills/tree/main/skills/vitest
- **Installed Path:** `.agents/skills/vitest/SKILL.md`
- **Why Selected:** Authoritative Vitest reference aligned seamlessly with our Vite build pipeline.
- **How AGY Should Use It:** Use if unit/component tests are added to verify theme persistence, data integrity, or optional UI state behavior.

#### 4.5 `react-testing-library`
- **Capability Category:** React Component & Accessibility Testing
- **Main Purpose:** Enforces user-centric React Testing Library queries (`getByRole`, `getByLabelText`), `userEvent`, focus/ARIA assertions, and avoiding brittle implementation-detail tests.
- **Source Repository & URL:** `pproenca/dot-skills` — https://github.com/pproenca/dot-skills/tree/main/skills/.experimental/react-testing-library
- **Installed Path:** `.agents/skills/react-testing-library/SKILL.md`
- **Why Selected:** Complements `vitest` by ensuring React UI tests verify real accessible roles, keyboard navigation, and rendered output.
- **How AGY Should Use It:** Use when writing component tests for `Navbar`, `ThemeToggle`, `ProjectCard`, and `Contact` states.

---

## C. Skills Not Selected (Evaluated & Excluded)

| Candidate Skill | Source Repository | Reason Not Installed |
| :--- | :--- | :--- |
| **`impeccable`** | `pbakaus/impeccable` | Ships a 781-line launcher script (`scripts/impeccable`) that downloads and executes a remote platform binary (`impeccable-engine`) plus a 569KB JS browser harness; its design/critique value is cleanly covered without binary execution risk by `frontend-design`, `web-design-guidelines`, and `emil-design-eng`. |
| **`ui-ux-pro-max`** | `nextlevelbuilder/ui-ux-pro-max-skill` | Relies on a Python CLI search script (`scripts/search.py`), embeds 20 GSAP presets (conflicting with Motion-only direction), and persists extra `design-system/` files that overlap our locked `DESIGN_REQUIREMENTS.md`. |
| **`tailwind-4-docs`** | `lombiq/tailwind-agent-skills` | Blocks guidance until a Python sync script (`sync_tailwind_docs.py --accept-docs-license`) downloads source-available non-OSS docs over the network; replaced by script-free `tailwind-design-system`. |
| **`vercel-react-best-practices`** | `vercel-labs/agent-skills` | Heavily weighted toward Next.js RSC/SSR/server-action rules (`server-*`, `next/dynamic`), which conflict with our pure Vite SPA; SPA-relevant rules are covered cleanly by `react` and `react-optimise`. |
| **`review-animations`** | `emilkowalski/skills` | Sets `disable-model-invocation: true` in frontmatter, preventing autonomous AGY discovery/activation; its review standards are largely echoed in `emil-design-eng` + `animation-performance`. |
| **`animate`** | `emilkowalski/skills` | Largely overlaps `emil-design-eng` + `choreograph` + `animation-performance` from the same repository; omitted to avoid redundant skill bloat. |
| **`playwright-best-practices`** | `currents-dev/playwright-best-practices-skill` | Very large multi-domain E2E/CI/OAuth/Electron reference suite that is disproportionate to a minimal 5-section static SPA, especially since AGY already has `chrome-devtools` and `a11y-debugging` MCP skills globally. |
| **`framer-motion` (single-file)** | `jonathanhatchi/framer-motion-skill` | Useful `motion/react` v12 cheat sheet, but lacks the depth, `LazyMotion` bundle optimization, and re-render rules of `pproenca/dot-skills` `framer-motion` + `emil-design-eng`. |
| **`lucide-react-dynamic-icons`** | `skills.sh` community listing | Narrow wrapper around dynamic icon imports (`DynamicIcon`); unnecessary for a portfolio importing a small static set of Lucide icons directly (tree-shaken by Vite). |
| **`a11y-debugging` / `web-perf` / `debug-optimize-lcp`** | Global AGY Plugins (`chrome-devtools-plugin`, `cloudflare`) | Already installed globally in `~/.gemini/config/plugins/`; not duplicated in `.agents/skills/`. |

---

## D. Coverage Matrix

| Portfolio Capability | Primary Installed Project Skills | Supporting Global AGY Skills | Coverage Status & Notes |
| :--- | :--- | :--- | :--- |
| **UI/UX** | `frontend-design`, `web-design-guidelines` | — | **Full** |
| **Visual Design** | `frontend-design`, `visual-design-foundations` | — | **Full** |
| **Typography & Color** | `visual-design-foundations`, `frontend-design`, `tailwind-design-system` | — | **Full** |
| **Design Systems** | `design-system-patterns`, `tailwind-design-system` | — | **Full** |
| **Animation & Interactions** | `emil-design-eng`, `choreograph`, `animation-performance`, `framer-motion` | — | **Full** *(note `framer-motion` uses `framer-motion` import strings in examples; map to `motion/react`)* |
| **React & TypeScript** | `react`, `vercel-composition-patterns`, `typescript-advanced-types`, `vite` | — | **Full** |
| **Tailwind CSS (v4)** | `tailwind-design-system`, `tailwind-responsive-ui` | — | **Full** |
| **Responsive Design** | `tailwind-responsive-ui`, `web-design-guidelines` | `chrome-devtools` | **Full** |
| **Accessibility** | `accessibility-compliance`, `web-design-guidelines`, `emil-design-eng` | `a11y-debugging` | **Full** *(static + runtime DevTools)* |
| **Performance** | `react-optimise`, `animation-performance`, `framer-motion`, `vite` | `web-perf`, `debug-optimize-lcp` | **Full** *(static + runtime CWV)* |
| **SEO** | `seo-audit` | — | **Covered** *(minor gap: social preview OG/Twitter Card tags rely on `web-design-guidelines` / manual live verification rather than a dedicated OG-card skill)* |
| **Testing** | `vitest`, `react-testing-library` | `chrome-devtools`, `a11y-debugging` | **Full** *(unit, component, and live browser/a11y verification)* |

**Identified Capability Gaps (Minor):**
1. **Lucide React Iconography:** No standalone `lucide-react` skill was installed; direct named imports (`import { Github, Mail } from 'lucide-react'`) are standard, tree-shaken by Vite, and covered by `visual-design-foundations` + `web-design-guidelines` (`aria-hidden="true"` / `aria-label`).
2. **Social Preview (`og:image` / Twitter Card) Meta Tag Validation:** `seo-audit` focuses primarily on crawlability, canonicals, and on-page search tags; deployed social preview validation (`NFR-SEO-001`) will rely on direct `<head>` inspection and live URL checks during Phase 3.

---

## E. Maintenance and Security

1. **Zero Executable Scripts Installed:** Every one of the 19 installed skills under `.agents/skills/` was inspected prior to installation and contains **only Markdown, plain text, and JSON metadata** (`*.md`, `*.txt`, `*.json`). Zero `.sh`, `.py`, `.js`, or binary executables were installed.
2. **No Credentials or Env Exposure:** None of the installed skills request API keys, secrets, tokens, or network fetches during use.
3. **Stack & Scope Alignment Notes:**
   - **`framer-motion` (`pproenca/dot-skills`):** Example snippets import from `"framer-motion"` and reference `app/layout.tsx`; when implementing for this portfolio, apply its `LazyMotion`/`m`/re-render rules using `"motion/react"` in our Vite SPA per [TECHNICAL_ARCHITECTURE.md](file:///home/blart/Documents/frontedProjects/portfolio/docs/requirements/TECHNICAL_ARCHITECTURE.md).
   - **`react` (`pproenca/dot-skills`) & `web-design-guidelines` (`vercel-labs`):** Include occasional RSC/`'use client'` or URL-sync rules meant for multi-route/full-stack React apps; skip SSR/RSC/URL-filter rules that conflict with our single-page static portfolio scope (`SRS v1.1.0 §4.2`).
   - **`seo-audit` (`coreyhaines31/marketingskills`):** Includes multi-page, local-SEO, and SaaS marketing sections; use only technical crawlability (`robots.txt`, `sitemap.xml`, canonicals) and single-page metadata sections, and ignore `.agents/product-marketing.md` references.
4. **Update Hygiene:** All upstream repository URLs are recorded in Section B so individual skills can be re-reviewed and updated manually without running unverified installer scripts.
