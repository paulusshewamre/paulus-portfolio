# Portfolio Skill Readiness Audit

**Document Version:** 1.0.0  
**Date:** 2026-12-17  
**Scope:** Read-only readiness audit of the 19 installed project-scoped skills in `.agents/skills/` prior to Stitch visual design exploration  
**Authoritative Baseline:** [SRS.md](../requirements/SRS.md) (`v1.1.0`) · [DESIGN_REQUIREMENTS.md](../requirements/DESIGN_REQUIREMENTS.md) · [TECHNICAL_ARCHITECTURE.md](../requirements/TECHNICAL_ARCHITECTURE.md) · [SKILL_INVENTORY.md](./SKILL_INVENTORY.md)

---

## 1. Executive Verdict: **PASS**

All **19 project-scoped skills** documented in [SKILL_INVENTORY.md](./SKILL_INVENTORY.md) exist under `.agents/skills/<skill-name>/SKILL.md`, pass YAML frontmatter and metadata checks (`name`, `description`, model-invocation enabled), contain zero executable scripts, and are actively discovered by AGY in the workspace.

No blocking issues prevent starting **Stitch visual design exploration**. Eight non-blocking scope/stack caveats (detailed in Section 5) must be observed as precedence guardrails so the locked `SRS v1.1.0` specification always overrides older or multi-route examples inside general-purpose skills.

---

## 2. Inventory & Manifest Verification

Verified directly against `.agents/skills/` and [SKILL_INVENTORY.md](./SKILL_INVENTORY.md):

| # | Installed Skill | Manifest Path | `name` & `description` Valid | Auto-Discoverable (`disabled=False`) | Executable Scripts | Matches Inventory |
| :---: | :--- | :--- | :---: | :---: | :---: | :---: |
| 1 | `accessibility-compliance` | `.agents/skills/accessibility-compliance/SKILL.md` | Yes | Yes | None (`0`) | Yes |
| 2 | `animation-performance` | `.agents/skills/animation-performance/SKILL.md` | Yes | Yes | None (`0`) | Yes |
| 3 | `choreograph` | `.agents/skills/choreograph/SKILL.md` | Yes | Yes | None (`0`) | Yes |
| 4 | `design-system-patterns` | `.agents/skills/design-system-patterns/SKILL.md` | Yes | Yes | None (`0`) | Yes |
| 5 | `emil-design-eng` | `.agents/skills/emil-design-eng/SKILL.md` | Yes | Yes | None (`0`) | Yes |
| 6 | `framer-motion` | `.agents/skills/framer-motion/SKILL.md` | Yes | Yes | None (`0`) | Yes |
| 7 | `frontend-design` | `.agents/skills/frontend-design/SKILL.md` | Yes | Yes | None (`0`) | Yes |
| 8 | `react` | `.agents/skills/react/SKILL.md` | Yes | Yes | None (`0`) | Yes |
| 9 | `react-optimise` | `.agents/skills/react-optimise/SKILL.md` | Yes | Yes | None (`0`) | Yes |
| 10 | `react-testing-library` | `.agents/skills/react-testing-library/SKILL.md` | Yes | Yes | None (`0`) | Yes |
| 11 | `seo-audit` | `.agents/skills/seo-audit/SKILL.md` | Yes | Yes | None (`0`) | Yes |
| 12 | `tailwind-design-system` | `.agents/skills/tailwind-design-system/SKILL.md` | Yes | Yes | None (`0`) | Yes |
| 13 | `tailwind-responsive-ui` | `.agents/skills/tailwind-responsive-ui/SKILL.md` | Yes | Yes | None (`0`) | Yes |
| 14 | `typescript-advanced-types` | `.agents/skills/typescript-advanced-types/SKILL.md` | Yes | Yes | None (`0`) | Yes |
| 15 | `vercel-composition-patterns` | `.agents/skills/vercel-composition-patterns/SKILL.md` | Yes | Yes | None (`0`) | Yes |
| 16 | `visual-design-foundations` | `.agents/skills/visual-design-foundations/SKILL.md` | Yes | Yes | None (`0`) | Yes |
| 17 | `vite` | `.agents/skills/vite/SKILL.md` | Yes | Yes | None (`0`) | Yes |
| 18 | `vitest` | `.agents/skills/vitest/SKILL.md` | Yes | Yes | None (`0`) | Yes |
| 19 | `web-design-guidelines` | `.agents/skills/web-design-guidelines/SKILL.md` | Yes | Yes | None (`0`) | Yes |

### Internal Link Check
- Every `SKILL.md` and skill-facing `references/` link resolves cleanly (`emil-design-eng/SKILL.md` -> `../choreograph/SKILL.md` resolves because both sibling directories are installed; `choreograph/SKILL.md` -> `RECIPES.md` resolves).
- Only non-operational template doc links exist in `react-testing-library/README.md:94` and `react-testing-library/assets/templates/_template.md:40` (`[...](URL)` placeholders from the upstream skill template).

---

## 3. AGY Workspace Discovery Confirmation

Confirmed via both filesystem inspection and AGY's live mounted `<skills>` list in this session:
- All **19** project-scoped skills under `/home/blart/Documents/frontedProjects/portfolio/.agents/skills/*/SKILL.md` are discovered and registered alongside existing global plugin skills (`a11y-debugging`, `chrome-devtools`, `debug-optimize-lcp`, `web-perf`).
- None of the 19 skills set `disable-model-invocation: true`, ensuring AGY can activate any of them autonomously or on explicit request.

---

## 4. Activity-to-Skill Mapping

| Upcoming Portfolio Activity | Primary Skills to Consult | Supporting / Global Skills | Focus & Output |
| :--- | :--- | :--- | :--- |
| **1. Stitch design exploration & visual direction** | `frontend-design`, `visual-design-foundations` | `web-design-guidelines` | Translate *Modern Hybrid* direction into Stitch prompts/screens across the 5 sections (`Hero`, `About Me`, `Projects`, `Skills`, `Contact`) without generic template clichés. |
| **2. Design system & Light/Dark theme definition** | `design-system-patterns`, `tailwind-design-system` | `visual-design-foundations` | Define semantic CSS variables (`Editorial Daylight` & `Obsidian Studio`), `@custom-variant dark`, `180ms ease` theme transition, and `index.html` zero-flash script. |
| **3. Typography, spacing & color decisions** | `visual-design-foundations`, `frontend-design` | `tailwind-responsive-ui`, `accessibility-compliance` | Apply `Plus Jakarta Sans` / `Inter` / `JetBrains Mono` scale, `<= 65ch` prose width, 4px/8px rhythm, and WCAG AA (`4.5:1` / `3:1`) contrast. |
| **4. Motion & interaction design** | `emil-design-eng`, `choreograph`, `animation-performance`, `framer-motion` | `web-design-guidelines`, `accessibility-compliance` | Apply `cubic-bezier(0.22, 1, 0.36, 1)`, keep Hero immediately visible, use selective staggers, gate hover behind `@media (hover: hover)`, use `LazyMotion`/`motion/react`, and suppress nonessential motion under `prefers-reduced-motion`. |
| **5. Translating approved designs into React components** | `react`, `vercel-composition-patterns`, `typescript-advanced-types`, `tailwind-design-system`, `vite` | `framer-motion` | Build clean TypeScript contracts (`src/data/*.ts`), composable UI primitives (`ProjectCard`, `StatusBadge`, `SkillBadge`, `Navbar`), and static Vite SPA structure. |
| **6. Responsive design & accessibility validation** | `tailwind-responsive-ui`, `accessibility-compliance`, `web-design-guidelines` | `a11y-debugging` *(global)*, `chrome-devtools` *(global)*, `react-testing-library` | Verify `320px–1440px` zero horizontal overflow, `>= 44x44px` tap targets, semantic landmarks, `:focus-visible` outlines, keyboard navigation, and `prefers-reduced-motion` parity. |
| **7. Performance & final quality assurance** | `react-optimise`, `animation-performance`, `seo-audit`, `vitest`, `react-testing-library` | `web-perf` *(global)*, `debug-optimize-lcp` *(global)*, `vite` | Verify lean Vite `dist/` bundle, optimized static images (`CLS <= 0.1`), `robots.txt`/`sitemap.xml`, deployed social preview metadata (`og:image`), and passing `tsc` / lint / unit & component tests. |

---

## 5. Conflicting or Outdated Instructions Identified

Whenever an installed skill's general-purpose example conflicts with the portfolio's authoritative specification (`SRS.md v1.1.0`, `DESIGN_REQUIREMENTS.md v1.1.0`, `TECHNICAL_ARCHITECTURE.md v1.1.0`), **the authoritative requirements always take precedence**.

### 5.1 `framer-motion` vs. `motion/react`
- **Where Observed:**
  - `framer-motion/references/*.md` (61 import lines) and `react/references/rsc-avoid-client-only-libs.md` (3 lines: lines 14, 26, 44) import from `"framer-motion"` instead of `"motion/react"`.
  - Meanwhile, `emil-design-eng/SKILL.md:153` and `choreograph` reference `"motion/react"` / `motion.dev`, matching `TECHNICAL_ARCHITECTURE.md`.
- **Resolution Rule:** Use **`motion/react`** (package `motion` v12+) for all imports (`LazyMotion`, `m`, `MotionConfig`, `domAnimation`) while applying the bundle/re-render optimization rules from `framer-motion`.

### 5.2 Tailwind CSS v3 vs. Tailwind CSS v4
- **Where Observed:**
  - `visual-design-foundations/SKILL.md:100-133` includes a Tailwind v3 `tailwind.config.js` example (`module.exports = { theme: { extend: ... } }`).
  - `tailwind-responsive-ui/references/bp-content-driven-breakpoints.md:32` mentions `tailwind.config — or @theme in v4` in a comment while using `@theme` syntax.
  - `tailwind-design-system` targets **Tailwind CSS v4** (`@import "tailwindcss"`, `@theme`, `@custom-variant dark`), and its v3 hits (`SKILL.md:25-26`, `references/advanced-patterns.md:290-291, 314`) are explicit *Don't / Migration* items.
- **Resolution Rule:** Use **Tailwind CSS v4 CSS-first configuration** (`@import "tailwindcss"`, `@theme`, `@custom-variant dark`) per `tailwind-design-system` and `TECHNICAL_ARCHITECTURE.md §2.2`. Ignore the v3 `tailwind.config.js` snippet in `visual-design-foundations` (as well as its `<use href="/icons.svg#..." />` sprite example on line 295, since Lucide React is locked).

### 5.3 Next.js / RSC Assumptions vs. React + Vite SPA
- **Where Observed:**
  - `react` (`pproenca/dot-skills`) has 125 lines referencing Server Components (`rsc-*`), `'use client'` boundaries, `useActionState` server actions, and rule `9.4` (`cross-boundary-coherence`).
  - `framer-motion/references/bundle-*.md` (8 lines) and `design-system-patterns/references/theming-architecture.md:451-464` illustrate `app/layout.tsx` / Next.js `RootLayout`, and `tailwind-design-system/references/advanced-patterns.md:117` includes `'use client'`.
  - `react-optimise/SKILL.md:3,112` and `seo-audit/references/international-seo.md` mention Next.js/SSR contexts.
- **Resolution Rule:** Ignore all Server Component (`rsc-*`), `'use client'`, `app/layout.tsx`, and server-action rules. Place the zero-flash inline theme script directly in `index.html` `<head>` per `TECHNICAL_ARCHITECTURE.md §6.1` and mount `<MotionConfig reducedMotion="user">` in `src/main.tsx`.

### 5.4 Multi-Route Architecture vs. Five-Section Single-Page Portfolio
- **Where Observed:**
  - `react-optimise` (`bundle-route-splitting.md`, `bundle-prefetch-routes.md`, `fetch-route-preloading.md`) recommends route-level `React.lazy` splitting and prefetching.
  - `web-design-guidelines/references/command.md:97, 99` advises `"URL reflects state—filters, tabs, pagination... in query params"` and `"Deep-link all stateful UI (nuqs)"`.
  - `framer-motion/references/exit-mode-wait.md` focuses on multi-page route transitions; `vite/references/build-and-ssr.md` covers `vite build --ssr`; `seo-audit` includes multi-page, `hreflang`, local-SEO, and SaaS sections.
- **Resolution Rule:** Keep a **single-route, five-section SPA** (`#hero`, `#about`, `#projects`, `#skills`, `#contact`). Do not introduce client routers, route splitting, URL query-param filter sync, `nuqs`, SSR builds, or multi-page SEO branches.

### 5.5 Subtle Policy & Cross-Reference Caveats
- **Reduced Motion Strictness:** `emil-design-eng/SKILL.md:523` advises keeping gentler opacity/color fades (`"fewer and gentler animations, not zero"`), whereas `SRS.md NFR-A11Y-006` and `DESIGN_REQUIREMENTS.md §5.1` require suppressing **all nonessential motion** (including opacity fades, scale/zoom, icon rotations, `180ms` color transition delays, and decorative motion) under `prefers-reduced-motion: reduce`. **Follow `SRS.md` (`NFR-A11Y-006`).**
- **Hero Entrance Timing:** `choreograph/SKILL.md:75` suggests `100–150ms` steps across `0.5–0.6s` for personal/marketing heroes, whereas `DESIGN_REQUIREMENTS.md §5.2 ANIM-01` requires Hero headline and CTAs to be **immediately visible (`opacity: 1`) and usable** with at most a `<= 350ms`, `<= 8px` non-blocking settle. **Follow `DESIGN_REQUIREMENTS.md` (`ANIM-01`).**
- **Non-Installed Sibling Mentions:** `animation-performance/SKILL.md:3, 16` mentions `animate` and `review-animations` by name (not as file links); these skills were intentionally omitted to avoid redundancy and `disable-model-invocation` conflicts.

---

## 6. Stage-by-Stage Skill Usage Workflow

### Stage 1: Stitch Design Exploration (Next Stage)
- **Consult Together:** `frontend-design` + `visual-design-foundations` + `design-system-patterns`
- **Role:** Define the *Modern Hybrid* visual identity, palette contrast, expressive typography hierarchy, generous spacing, and 5-section composition while keeping `[PLACEHOLDER: ...]` tokens intact.
- **Defer for Later:** `vite`, `vitest`, `react-testing-library`, `framer-motion`, `react-optimise`, `seo-audit`.

### Stage 2: Phase 1 — Foundation, Tokens & Shell
- **Consult Together:** `tailwind-design-system` + `design-system-patterns` + `visual-design-foundations` + `typescript-advanced-types` + `vite`
- **Role:** Configure Vite + Tailwind v4 `@theme` Light/Dark tokens (`180ms ease`), zero-flash `index.html` theme script, `src/data/*.ts` TypeScript interfaces, and responsive Header/MobileDrawer/Footer/Skip-link.

### Stage 3: Phase 2 — Core Portfolio Sections & Components
- **Consult Together:** `react` *(skip RSC/actions)* + `vercel-composition-patterns` + `tailwind-responsive-ui` + `accessibility-compliance`
- **Role:** Implement `Hero`, `About`, `Projects`, `Skills`, and `Contact` with clean composition, graceful missing-image/link/resume fallbacks, zero percentage bars, and WCAG 2.1/2.2 AA semantics.

### Stage 4: Phase 3 — Motion Refinement, QA, SEO & Deployment
- **Consult Together (Motion):** `emil-design-eng` + `choreograph` + `animation-performance` + `framer-motion` *(with `motion/react` imports and `SRS.md` reduced-motion precedence)*
- **Consult Together (QA & Launch):** `web-design-guidelines` *(skip query-param rule)* + `accessibility-compliance` + `react-optimise` + `seo-audit` *(single-page crawl/meta only)* + `vitest` + `react-testing-library` + global `a11y-debugging` / `chrome-devtools` / `web-perf` / `debug-optimize-lcp`

---

## 7. Remaining Issues & Final Verdict

- **Remaining Issues:** **0 blocking issues.** All 8 documented items in Section 5 are scoped instruction-precedence notes arising from general-purpose upstream skills and are cleanly mitigated by following `SRS.md v1.1.0`, `DESIGN_REQUIREMENTS.md v1.1.0`, and `TECHNICAL_ARCHITECTURE.md v1.1.0`.
- **Final Verdict:** **PASS** — The 19-skill portfolio collection is verified, AGY-discoverable, conflict-mapped, and ready for Stitch visual design exploration.
