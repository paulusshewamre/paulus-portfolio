# Stage 3 — Final Design Review & Approval Specification

**Stage:** Stage 3 — Final Design Review & Finalization (Design-Only)  
**Date:** 2026-12-17  
**Status:** Design Finalized — Awaiting Explicit Owner Sign-Off Before Application Implementation  
**Locked Visual Direction:** **Direction B — Contemporary Digital Studio** (*Modern Hybrid*)  
**Authoritative Baseline:** [SRS.md](../../requirements/SRS.md) (`v1.1.0`) · [PRODUCT_DECISIONS.md](../../requirements/PRODUCT_DECISIONS.md) (`v1.1.0`) · [DESIGN_REQUIREMENTS.md](../../requirements/DESIGN_REQUIREMENTS.md) (`v1.1.0`) · [TECHNICAL_ARCHITECTURE.md](../../requirements/TECHNICAL_ARCHITECTURE.md) (`v1.1.0`) · [TRACEABILITY_MATRIX.md](../../requirements/TRACEABILITY_MATRIX.md) (`v1.1.0`)

---

## 1. Overall Design Assessment

The Stage 2 design system for **Direction B — Contemporary Digital Studio** was audited across visual polish, content truthfulness, WCAG 2.1 Level AA contrast, responsive behavior (`320px`–`1440px`), keyboard/touch accessibility, and `motion/react` motion discipline.

### Key Findings Caught & Resolved in Stage 3
1. **Cross-Viewport Consistency & Content Truthfulness:** Stage 2 Stitch exports had minor brand/heading drift (`dev.studio`, `Contemporary Digital Studio`, inconsistent `<h2>` wording, footer copyright year `2025`, extra mobile footer `Resume` link) and sample skills/descriptions. All 8 final Stitch screens (`docs/design/stitch/final/`) were regenerated and visually verified to enforce unified section headings, `[PLACEHOLDER: Brand]` / `[PLACEHOLDER: Portfolio Owner Full Name]`, verified baseline facts (`HiLCoE 2027`, `iCog Labs`, `Django`, `JavaScript`, `PostgreSQL`, `C#`, `.NET`, `React`), and explicit `[PLACEHOLDER: ...]` tokens.
2. **Mobile Project Action Hierarchy:** Stage 2 mobile renders placed filled primary teal buttons on every project card, creating 8+ competing CTAs. Final mobile design standardizes quiet `>= 44px` pill links (`GitHub ↗`, `Live Demo ↗`) matching tablet and desktop, reserving filled primary CTAs strictly for Hero (`View My Projects`) and Contact (`Send Email`).
3. **Symmetrical Dashed Fallback Frames:** Stage 2 Dark Mode cards rendered faint or missing dashed borders on `#1A2129` fallback boxes. Final specifications lock `1.5px dashed var(--border-control)` (`#8A867C` Light / `#5E7187` Dark) on `ProjectPreviewFallback` so empty-image frames look cohesive in both themes without darkening decorative `--border-subtle` card borders.
4. **Narrow-Screen (`320px`) & `MobileDrawer` Header Fit:** Stage 2 `grid-cols-2` skill tiles truncated `[PLACEHOLDER: Verified Skills]` with ellipsis on mobile, and a wide `[PLACEHOLDER: Brand]` clipped the `X` close button in the `320px` drawer header. Final design switches skill tile containers to `flex-wrap`, tightens `--type-display` lower bound to `32px`, and specifies a `14px` truncated drawer header brand so `ThemeToggle` (`44×44px`) + `Close` (`44×44px`) fit cleanly.
5. **Contrast Table Precision:** Mathematical audit of every Light/Dark token pair verified all five Stage 2 accessibility refinements and corrected `COLOR_TOKENS.md`'s Dark `--accent-primary-hover` (`#5EEAD4`) button contrast note (`11.92:1` with `#081C1A` ink; `13.08:1` against `#0B0E11`).

---

## 2. Final Approved Visual Direction

**Direction B — Contemporary Digital Studio** (*Modern Hybrid*) is preserved intact without introducing any new direction:
- **Warm Studio Daylight (Light):** `#F8F7F4` alabaster canvas, `#FFFFFF` elevated cards with soft diffused daylight shadows (`--shadow-card`), `#EFECE6` inset surfaces, `#E2DFD7` hairlines, `#0F766E` Botanical Teal primary accent, `#1D4ED8` Cobalt secondary accent.
- **Obsidian Studio (Dark):** `#0B0E11` deep obsidian canvas, `#13181E` stepped cards with subtle top-edge highlight, `#1A2129` inset surfaces, `#242D38` hairlines, `#2DD4BF` Luminous Botanical Teal primary accent (`#081C1A` filled CTA text), `#60A5FA` Cobalt secondary accent.
- **Signature Structural Elements Preserved:** Asymmetric editorial Hero + `Current Focus` card, compact About Me with `HiLCoE 2027` & `iCog Labs` card, configurable Featured Split Project card + `2 × 2` grid, `16:10` dashed project image fallback frames, 5 elevated Skills category cards with `icon + label` tiles (zero percentage bars), split Contact panel (`mailto:` + optional `Copy Email` + socials), sticky Navbar, single `MobileDrawer`, and minimal Footer.

---

## 3. Final Color and Typography Decisions

### Color Decisions ([COLOR_TOKENS.md](./COLOR_TOKENS.md))
- **Botanical Teal Primary / Cobalt Secondary:** Preserved for Direction B (`#0F766E` / `#2DD4BF` primary; `#1D4ED8` / `#60A5FA` secondary). *(Note: `docs/requirements/DESIGN_REQUIREMENTS.md §2.1` was left unmodified and still lists Cobalt primary / Teal secondary pending owner approval to sync.)*
- **Verified Refinements Kept:**
  - Light muted text `--text-muted`: **`#576361`**
  - Light ongoing status `--status-ongoing-fg`: **`#92400E`** (on `#FEF3C7`)
  - Light control border `--border-control`: **`#8A867C`**
  - Dark control border `--border-control`: **`#5E7187`**
  - Dark accent foreground `--accent-primary-fg`: **`#081C1A`** (on `#2DD4BF` / `#5EEAD4`)
- **Decorative Card Borders Unchanged:** `--border-subtle` (`#E2DFD7` Light / `#242D38` Dark) and `--border-strong` (`#C5C0B4` Light / `#374556` Dark) remain subtle and were not darkened.

### Typography Decisions ([TYPOGRAPHY.md](./TYPOGRAPHY.md))
- **Font Stack:** `Plus Jakarta Sans` (`700`, `800`) for display/headings, `Inter` (`400`, `500`, `600`) for body/UI, `JetBrains Mono` (`400`, `500`) strictly for section eyebrows, badges, fallback captions, and metadata—loaded via self-hosted `@fontsource` packages with `font-display: swap`.
- **Fluid Scale Adjustment:** Hero `<h1>` (`--type-display`) finalized at `clamp(2rem, 4.2vw + 0.65rem, 3.5rem)` (`32px` at `320px` -> `56px` at `1440px`); `<h2>` at `clamp(1.625rem, 2.2vw + 0.75rem, 2.25rem)` (`26px` -> `36px`).
- **Canonical Section Headings:** `01 / ABOUT ME` (`About Me`), `02 / SELECTED WORK` (`Selected Projects`), `03 / CAPABILITIES` (`Technical Skills`), `04 / CONTACT` (`Get in Touch`).
- **Measure & Hygiene:** Prose constrained to `<= 65ch` (`58ch` Hero lead, `65ch` About bio, `55ch` Contact lead); proper `…` ellipsis and `tabular-nums` on `2027` and `01`–`04`.

---

## 4. Final Component Specifications

Full component anatomy, variants, and states are locked in [COMPONENT_GUIDELINES.md](./COMPONENT_GUIDELINES.md):
- **Navbar:** `64px` desktop/tablet (`60px` mobile), `[PLACEHOLDER: Brand]` (`nowrap`), 4 anchor links (`md:+`), conditional `Resume` pill (`profile.resume.enabled` guard), `ThemeToggle` (`1px solid var(--border-control)`), mobile `Menu` trigger (`44×44px`), frosted `--bg-glass` scroll state, `scroll-margin-top: 84px`, optional `IntersectionObserver` active indicator (`FR-NAV-003`).
- **`MobileDrawer` (`< 768px`):** Single accessible slide-over drawer (`width: min(84vw, 320px)`, `overscroll-behavior: contain`, `env(safe-area-inset-*)`), `14px` truncated brand header + `ThemeToggle` + `Close (X)`, `48px` nav rows, conditional `Download Resume`, `44px` social pills, `Esc`/scrim close, focus return. **Zero** secondary horizontal pill bar.
- **Hero:** `48px` Primary (`View My Projects →`) & Secondary (`Contact Me`) CTAs, `>= 44px` `GitHub ↗` / `LinkedIn ↗` / conditional `Download Resume` pill links (`1px solid var(--border-control)`), elevated `Current Focus` card (`HiLCoE '27`, `iCog Labs`, `Addis Ababa, Ethiopia`, `[PLACEHOLDER: Availability]`).
- **About Me:** Narrative (`<= 65ch`) + elevated Education (`HiLCoE 2027`) & Experience (`iCog Labs`) card (no standalone sections).
- **Projects (5 entries, array order):** Configurable `featured: true` horizontal split card (`Media Left / Content Right` on `md:+`, stacked on mobile) + `2 × 2` grid (`md:+`); `16:10` image or standardized dashed `ProjectPreviewFallback`; optional `StatusBadge` (`Completed`, `Ongoing`, `Experimental` with icon + text, never color alone); quiet `>= 44px` `GitHub ↗` / `Live Demo ↗` links (`rel="noopener noreferrer"`), zero nested `<a>` tags.
- **Skills:** 5 elevated category cards with `flex-wrap` `icon + label` tiles (`min-height: 40px` desktop / `44px` mobile); zero percentage bars, ratings, or filter state.
- **Contact:** Elevated split card with `2px` top accent rule, `mailto:` Primary CTA (`48px`), optional `Copy Email` button (`FR-CONTACT-006`, `aria-live="polite"`), stacked `GitHub ↗` & `LinkedIn ↗` cards (`>= 64px` height), zero forms/APIs.
- **Footer:** Minimal bottom bar (`[PLACEHOLDER: Portfolio Owner Full Name]` + 4 section links, `>= 44px` mobile tap targets, no back-to-top button).
- **`ThemeToggle`:** Circular button (`44×44px` mobile / `40×40px` desktop, `1px solid var(--border-control)`), dynamic `aria-label`, `aria-live="polite"` status cue.

---

## 5. Final Responsive Behavior

Verified across all six required breakpoints (`320px`, `390px`, `768px`, `834px`, `1024px`, `1440px`) in [RESPONSIVE_GUIDELINES.md](./RESPONSIVE_GUIDELINES.md):
- **Mobile (`320px` & `390px`):** `1`-col vertical stack across all 5 sections and 5 projects; `px-4` (`320px`) / `px-5` (`375px+`); `32px` Hero H1; `flex-wrap` skill tiles; `min-w-0` containment; `>= 44×44px` touch targets; zero horizontal overflow (`scrollWidth <= innerWidth`).
- **Tablet (`768px` & `834px`):** Single-row inline Navbar; `1`-col Hero with compact `Current Focus` strip; `2`-col About split; **Featured #1 horizontal split + `2 × 2` Projects grid**; `2`-col Skills grid (card #5 spans `2` cols); `2`-col Contact split.
- **Desktop (`1024px` & `1440px`):** `max-w-6xl` (`1152px`); asymmetric `12`-col Hero (`7 + 5`); `2`-col About split (`6 + 6`); **Featured #1 horizontal split + `2 × 2` Projects grid**; `3 + 2` bento Skills grid (`lg:grid-cols-6` with `flex-wrap` tiles preventing `1024px` cramping); `7 + 5` Contact split.

---

## 6. Final Accessibility Verification

### Contrast Matrix Verification (Programmatically Verified — WCAG 2.1 AA)

| Pair | Theme | Ratio | Standard | Result |
| :--- | :---: | :---: | :---: | :---: |
| `--text-primary` (`#121A19`) on Canvas / Surface / Subtle | Light | `16.51` / `17.68` / `15.00:1` | `>= 4.5:1` | **PASS (AAA)** |
| `--text-secondary` (`#43504E`) on Canvas / Surface / Subtle | Light | `7.85` / `8.41` / `7.14:1` | `>= 4.5:1` | **PASS (AAA)** |
| `--text-muted` (`#576361`) on Canvas / Surface / Subtle | Light | `5.83` / `6.25` / `5.30:1` | `>= 4.5:1` | **PASS (AA)** |
| `--accent-primary` (`#0F766E`) on Canvas / Surface / Tint / Subtle | Light | `5.11` / `5.47` / `4.84` / `4.64:1` | `>= 4.5:1` | **PASS (AA)** |
| `#FFFFFF` on `--accent-primary` (`#0F766E`) / Hover (`#0D615B`) | Light | `5.47:1` / `7.30:1` | `>= 4.5:1` | **PASS (AA/AAA)** |
| `--accent-secondary` (`#1D4ED8`) on Canvas / Surface | Light | `6.26:1` / `6.70:1` | `>= 4.5:1` | **PASS (AA)** |
| Status Badges (`Completed` / `Ongoing #92400E` / `Experimental #6D28D9`) | Light | `4.84` / `6.37` / `5.98:1` | `>= 4.5:1` | **PASS (AA)** |
| `--border-control` (`#8A867C`) on Canvas / Surface / Subtle | Light | `3.39` / `3.63` / `3.08:1` | `>= 3.0:1` | **PASS (WCAG 1.4.11)** |
| `--text-primary` (`#F2F5F7`) on Canvas / Surface / Subtle | Dark | `17.67` / `16.29` / `14.83:1` | `>= 4.5:1` | **PASS (AAA)** |
| `--text-secondary` (`#A2B0BE`) on Canvas / Surface / Subtle | Dark | `8.75` / `8.06` / `7.34:1` | `>= 4.5:1` | **PASS (AAA)** |
| `--text-muted` (`#7F8E9D`) on Canvas / Surface / Subtle | Dark | `5.77` / `5.32` / `4.84:1` | `>= 4.5:1` | **PASS (AA)** |
| `--accent-primary` (`#2DD4BF`) on Canvas / Surface / Subtle / Tint | Dark | `10.40` / `9.58` / `8.72` / `8.05:1` | `>= 4.5:1` | **PASS (AAA)** |
| `--accent-primary-fg` (`#081C1A`) on `#2DD4BF` / Hover (`#5EEAD4`) | Dark | `9.47:1` / `11.92:1` | `>= 4.5:1` | **PASS (AAA)** |
| `--accent-secondary` (`#60A5FA`) on Canvas / Surface | Dark | `7.61:1` / `7.02:1` | `>= 4.5:1` | **PASS (AAA)** |
| Status Badges (`Completed` / `Ongoing #FBBF24` / `Experimental #A78BFA`) | Dark | `8.05` / `9.64` / `6.08:1` | `>= 4.5:1` | **PASS (AA/AAA)** |
| `--border-control` (`#5E7187`) on Canvas / Surface / Subtle | Dark | `3.86` / `3.56` / `3.24:1` | `>= 3.0:1` | **PASS (WCAG 1.4.11)** |

### Additional Accessibility Safeguards
- Semantic HTML5 landmarks (`<header>`, `<nav>`, `<main id="main-content">`, `<section>`, `<article>`, `<footer>`), skip-to-content link, single `<h1>`, sequential `<h2>`->`<h3>`.
- `:focus-visible` `2px solid var(--accent-primary)` (`2px` offset) on all interactive controls.
- `>= 44×44px` touch targets on mobile interactive controls.
- Status badges pair icon + text label (never color alone); decorative icons/backgrounds use `aria-hidden="true"`.
- `MobileDrawer` uses `aria-expanded`, `Esc`/scrim close, and focus restoration.

---

## 7. Final Motion and Interaction Specifications

Locked in [MOTION_GUIDELINES.md](./MOTION_GUIDELINES.md):
- **Library Architecture:** `motion/react` (`LazyMotion` + `domAnimation` + `m.*` + `<MotionConfig reducedMotion="user">`) + scoped CSS transitions (`180ms ease` strictly on `background-color`, `color`, `border-color`; never `transition: all`).
- **Immediate Hero Usability (`ANIM-01`):** Hero text and CTAs mount immediately visible (`opacity: 1`) and interactive; zero blocking loaders.
- **Selective Restraint (`ANIM-02`–`ANIM-03`):** `once: true` selective scroll reveals and capped `<= 350ms` project grid stagger (`one entrance per container`); badges inside cards stay static.
- **Pointer-Scoped Hover (`ANIM-04`–`ANIM-05`):** Card lift (`-3px`) and `1.03` image zoom gated behind `@media (hover: hover) and (pointer: fine)`; `:active` press scale `0.97` (`140ms`).
- **Drawer & Backdrop (`ANIM-06`–`ANIM-08`):** `220ms` drawer curve (`cubic-bezier(0.32, 0.72, 0, 1)`); Hero radial/dot-grid backdrop strictly **static** (`0` idle loops).
- **Reduced Motion (`SRS NFR-A11Y-006`):** `prefers-reduced-motion: reduce` suppresses all nonessential motion globally (positional slides, opacity fades, zoom, staggers, icon swaps, and `180ms` color transition delays).

---

## 8. Final Screen Inventory

All 8 final screens live in `docs/design/stitch/final/` (Stitch project `651789042472912723`):

1. **Desktop Light:** [desktop-light.png](./final/screenshots/desktop-light.png) · [desktop-light.html](./final/exports/desktop-light.html) (`0d1f605bfdca4e5791d8711eaa8c3ef8`)
2. **Desktop Dark:** [desktop-dark.png](./final/screenshots/desktop-dark.png) · [desktop-dark.html](./final/exports/desktop-dark.html) (`2f8eb90533864401ba92f4fc15676b81`)
3. **Tablet Light:** [tablet-light.png](./final/screenshots/tablet-light.png) · [tablet-light.html](./final/exports/tablet-light.html) (`0a126185affb4bc69050082bfc29f0ed`)
4. **Tablet Dark:** [tablet-dark.png](./final/screenshots/tablet-dark.png) · [tablet-dark.html](./final/exports/tablet-dark.html) (`e6fb6cb53ab44ead9e51220d73a175ed`)
5. **Mobile Light:** [mobile-light.png](./final/screenshots/mobile-light.png) · [mobile-light.html](./final/exports/mobile-light.html) (`7b0d4d1d43bb4e71978e848214c62518`)
6. **Mobile Dark:** [mobile-dark.png](./final/screenshots/mobile-dark.png) · [mobile-dark.html](./final/exports/mobile-dark.html) (`6432f936eed24e96858bf25651c7e7bc`)
7. **Mobile Drawer Open — Light:** [mobile-drawer-light.png](./final/screenshots/mobile-drawer-light.png) · [mobile-drawer-light.html](./final/exports/mobile-drawer-light.html) (`efc07383d272435495af5e412b1e02b7`)
8. **Mobile Drawer Open — Dark:** [mobile-drawer-dark.png](./final/screenshots/mobile-drawer-dark.png) · [mobile-drawer-dark.html](./final/exports/mobile-drawer-dark.html) (`8a877e25769f409488a6396fa8521892`)

---

## 9. Outstanding Owner Decisions (Preserved Unresolved)

All owner questions in [PRODUCT_DECISIONS.md §4](../../requirements/PRODUCT_DECISIONS.md#4-unresolved-decisions--questions-for-stakeholder) remain open and unguessed:

| ID | Topic | Decision Needed from Owner |
| :--- | :--- | :--- |
| **OQ-001** | **Personal Identity** | Exact Full Name, Brand/Monogram, headline, and Hero introduction. |
| **OQ-002** | **Contact & Socials** | Email address, GitHub URL, LinkedIn URL, and optional verified profiles. |
| **OQ-003** | **iCog Labs Highlights** | Exact role title, dates/timeframe, and NDA-safe 1–3 sentence highlight for About Me. |
| **OQ-004** | **HiLCoE Education Details** | Exact degree title and start year alongside Expected Graduation `2027`. |
| **OQ-005** | **Seed Projects & Featured Selection** | For all 5 seed projects: confirm which project (if any) uses `featured: true` (DAFTECH is configurable, not locked), plus approved descriptions, verified stacks, optional statuses (`completed` / `ongoing` / `experimental` / omit), optional URLs, and optional screenshots. |
| **OQ-006** | **Resume PDF Availability** | Confirm whether a verified PDF résumé will be included at launch (`profile.resume.enabled`). |
| **OQ-007** | **Hosting & Domain** | Preferred static host and canonical/OG domain URL. |
| **OQ-008** | **Default Theme Fallback** | Fallback theme when visitor OS reports no `prefers-color-scheme` preference (recommended: Dark Mode while honoring OS preference first). |

**Optional Enhancements Status (Remains Optional):**
- `FR-NAV-003` Active-section scroll indicator (`Could Have` / optional).
- `FR-CONTACT-006` Click-to-copy email button (`Could Have` / optional).

---

## 10. Limitations & Unresolved Issues

1. **Requirement Document Accent Sync (`DESIGN_REQUIREMENTS.md §2.1`):** Authoritative requirements were intentionally left untouched (`DESIGN_REQUIREMENTS.md` still lists Cobalt primary / Teal secondary, whereas locked Direction B uses Botanical Teal primary / Cobalt secondary). Recommend syncing `DESIGN_REQUIREMENTS.md §2.1` upon owner approval.
2. **Stitch HTML Export Prototype Metadata:** Visual renders across all 8 final PNGs are 100% placeholder-compliant (`[PLACEHOLDER: ...]`), while a few raw Stitch HTML exports retain prototype `<title>` or `mailto:`/`script` fallback strings (`Alex Rivera` / `alex.rivera@example.com` in `desktop-dark.html`, `desktop-light.html`, `tablet-dark.html`, `tablet-light.html`, `mobile-drawer-dark.html`). These HTML exports are design reference snapshots only; React implementation must pull all metadata exclusively from `index.html` and `src/data/profile.ts` with zero hardcoded prototype strings.
3. **Device-Level Motion Profiling:** `motion/react` frame-budget timing (`ANIM-01`–`ANIM-08`) is specified from code/architecture rules (`transform`/`opacity` only) and must be verified with Chrome DevTools Performance trace and `prefers-reduced-motion` emulation during Phase 3 implementation.
4. **Placeholder Content Blocking Launch (`NFR-SEO-005`):** Production launch requires replacing all `[PLACEHOLDER: ...]` tokens with owner-approved copy/assets via `OQ-001`–`OQ-008`.

---

## 11. Final Design Approval Checklist for the Owner

Before authorizing Phase 1 React implementation, please review and confirm:

- [ ] **Visual Direction & 8 Final Screens:** Approve the 8 finalized Direction B screens in [docs/design/stitch/final/screenshots/](./final/screenshots/).
- [ ] **Color Refinements & Accent Polarity:** Confirm Botanical Teal primary (`#0F766E` / `#2DD4BF`) + Cobalt secondary (`#1D4ED8` / `#60A5FA`), plus the 5 verified contrast refinements (`#576361`, `#92400E`, `#8A867C`, `#5E7187`, `#081C1A`), and authorize updating `DESIGN_REQUIREMENTS.md §2.1` to match.
- [ ] **Optional Enhancements Decision:** Confirm whether to include `FR-NAV-003` (active-section nav indicator) and/or `FR-CONTACT-006` (click-to-copy email button).
- [ ] **Owner Content & Configuration (`OQ-001`–`OQ-008`):** Provide verified answers (or confirm building Phase 1–2 with explicit `[PLACEHOLDER: ...]` data files first while awaiting final copy/assets).
- [ ] **Proceed Authorization:** Explicitly instruct to begin Phase 1 application implementation.
