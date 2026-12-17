# Portfolio Design System — Direction B: Contemporary Digital Studio

**Stage:** Stage 3 — Finalized Implementation-Ready Design System  
**Date:** 2026-12-17  
**Status:** Finalized Design Specification — Awaiting Owner Sign-Off Before Application Implementation  
**Locked Visual Direction:** Direction B (*Contemporary Digital Studio*) under *Modern Hybrid*  
**Stage 3 Stitch Project:** `Portfolio — Direction B: Final Design System (Stage 3)` (`projects/651789042472912723`)  
**Preserved Stage 1 Exploration:** `projects/14471452452734679702` · [exploration/EXPLORATION.md](./exploration/EXPLORATION.md)  
**Preserved Stage 2 Refinement:** [refined/](./refined/)  
**Authoritative Requirements:** [SRS.md](../../requirements/SRS.md) (`v1.1.0`) · [PRODUCT_DECISIONS.md](../../requirements/PRODUCT_DECISIONS.md) (`v1.1.0`) · [DESIGN_REQUIREMENTS.md](../../requirements/DESIGN_REQUIREMENTS.md) (`v1.1.0`) · [TECHNICAL_ARCHITECTURE.md](../../requirements/TECHNICAL_ARCHITECTURE.md) (`v1.1.0`)

---

## 1. Design System Overview

This document defines the finalized, implementation-ready design system for the single-page Personal Developer Portfolio SPA, built on the locked **Direction B — Contemporary Digital Studio** visual identity.

### Core Identity Pillars
1. **Warm Studio Daylight + Obsidian Studio Dark:** Two independently calibrated themes—warm alabaster daylight (`#F8F7F4` canvas, `#FFFFFF` elevated cards, `#EFECE6` inset frames) and deep obsidian-slate dark mode (`#0B0E11` canvas, `#13181E` stepped cards, `#1A2129` inset frames)—anchored by **Botanical Teal** (`#0F766E` Light / `#2DD4BF` Dark) as primary accent and **Cobalt** (`#1D4ED8` Light / `#60A5FA` Dark) as secondary accent.
2. **Strict Five-Section Single-Page Structure:** **Hero**, **About Me** (with compact HiLCoE `2027` & iCog Labs highlights), **Projects** (5 entries: 1 configurable featured horizontal split card + `2 × 2` grid on tablet/desktop; 1-col stack on mobile), **Skills** (5 elevated category cards with `icon + label` tiles, zero percentage bars), and **Contact** (`mailto:` CTA + verified socials), framed by a sticky Navbar, single accessible `MobileDrawer`, and minimal Footer.
3. **Architectural & Baseline Discipline:** `4px`/`8px` spacing rhythm, `1px` structural card hairlines (`#E2DFD7` / `#242D38`), `>= 3:1` interactive control borders (`#8A867C` / `#5E7187`), symmetrical `16:10` dashed fallback frames when project images are omitted, and uniform `1.75px–2px` Lucide stroke iconography.
4. **Restrained Atmospheric Depth & Motion:** Static radial botanical-teal wash + masked dot grid confined to the Hero backdrop (`aria-hidden="true"`), paired with purposeful `motion/react` (`LazyMotion` + `MotionConfig`) interactions that keep Hero content immediately visible and suppress all nonessential motion under `prefers-reduced-motion: reduce`.

---

## 2. Stage 2 & Stage 3 Refinements Consolidated

| # | Refinement | Final Visual & Technical Specification |
| :-: | :--- | :--- |
| 1 | **Icon-and-Label Skill Tiles** | Structured rectangular `icon + label` tiles (`8px` radius, `min-height: 40px` desktop / `44px` mobile) wrapped with `flex-wrap` inside 5 elevated category cards so no skill name or `[PLACEHOLDER: ...]` token clips at `320px`–`390px` or `1024px`. |
| 2 | **Single `MobileDrawer` (No Secondary Strip)** | Mobile (`< 768px`) uses only a sticky single-row header (`[PLACEHOLDER: Brand]` + `44×44px` `ThemeToggle` + `44×44px` `Menu` toggle) opening a right-anchored `MobileDrawer`. Drawer header uses `14px` truncated brand text so both `44×44px` controls fit cleanly inside `min(84vw, 320px)`. |
| 3 | **Hero & Card Touch Targets (`>= 44×44px`)** | Hero inline links (`GitHub ↗`, `LinkedIn ↗`, optional `Download Resume`), Project card links (`GitHub ↗`, `Live Demo ↗`), `ThemeToggle`, and Footer mobile links enforce `min-height: 44px` (`min-width: 44px`) with `1px solid var(--border-control)` interactive boundaries. |
| 4 | **Quiet Project Action Hierarchy on Mobile** | Mobile project cards use quiet pill links (`--bg-surface-subtle` + `--border-control`) matching tablet/desktop rather than filled primary teal buttons, reserving primary filled CTAs for Hero (`View My Projects`) and Contact (`Send Email`). |
| 5 | **Symmetrical Dashed Fallback Frames** | Projects without screenshots render an identical `16:10` inset frame (`--bg-surface-subtle` + `1.5px dashed var(--border-control)`) in both Light and Dark themes without darkening decorative `--border-subtle` card borders. |
| 6 | **Consistent Headings, Brand & Minimal Footer** | Standardized section indices (`01 / ABOUT ME` – `04 / CONTACT`), `<h2>` titles (`About Me`, `Selected Projects`, `Technical Skills`, `Get in Touch`), `[PLACEHOLDER: Brand]`, and minimal Footer (`[PLACEHOLDER: Portfolio Owner Full Name]` + 4 section links) across all 8 screens. |
| 7 | **WCAG 2.1 AA Verified Contrast** | Verified Light `--text-muted` (`#576361`), Light `--status-ongoing-fg` (`#92400E`), Light/Dark `--border-control` (`#8A867C` / `#5E7187`), and Dark `--accent-primary-fg` (`#081C1A` on `#2DD4BF` / `#5EEAD4`). |

---

## 3. Final Stitch Screen Inventory (`docs/design/stitch/final/`)

All Stage 1 explorations ([exploration/](./exploration/)) and Stage 2 refinements ([refined/](./refined/)) remain untouched. The 8 finalized screens reside under `docs/design/stitch/final/`:

| # | Screen State | Viewport / Device | Theme | Stitch Screen ID | Screenshot | HTML Export |
| :-: | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | **Desktop Light** | Desktop (`2560px` @2x) | Warm Studio Daylight | `0d1f605bfdca4e5791d8711eaa8c3ef8` | [desktop-light.png](./final/screenshots/desktop-light.png) | [desktop-light.html](./final/exports/desktop-light.html) |
| 2 | **Desktop Dark** | Desktop (`2560px` @2x) | Obsidian Studio | `2f8eb90533864401ba92f4fc15676b81` | [desktop-dark.png](./final/screenshots/desktop-dark.png) | [desktop-dark.html](./final/exports/desktop-dark.html) |
| 3 | **Tablet Light** | Tablet (`834px` / `2560px` @2x) | Warm Studio Daylight | `0a126185affb4bc69050082bfc29f0ed` | [tablet-light.png](./final/screenshots/tablet-light.png) | [tablet-light.html](./final/exports/tablet-light.html) |
| 4 | **Tablet Dark** | Tablet (`834px` / `2560px` @2x) | Obsidian Studio | `e6fb6cb53ab44ead9e51220d73a175ed` | [tablet-dark.png](./final/screenshots/tablet-dark.png) | [tablet-dark.html](./final/exports/tablet-dark.html) |
| 5 | **Mobile Light** | Mobile (`390px` / `780px` @2x) | Warm Studio Daylight | `7b0d4d1d43bb4e71978e848214c62518` | [mobile-light.png](./final/screenshots/mobile-light.png) | [mobile-light.html](./final/exports/mobile-light.html) |
| 6 | **Mobile Dark** | Mobile (`390px` / `780px` @2x) | Obsidian Studio | `6432f936eed24e96858bf25651c7e7bc` | [mobile-dark.png](./final/screenshots/mobile-dark.png) | [mobile-dark.html](./final/exports/mobile-dark.html) |
| 7 | **Mobile Drawer Open — Light** | Mobile (`390×844` / `780×1768` @2x) | Warm Studio Daylight | `efc07383d272435495af5e412b1e02b7` | [mobile-drawer-light.png](./final/screenshots/mobile-drawer-light.png) | [mobile-drawer-light.html](./final/exports/mobile-drawer-light.html) |
| 8 | **Mobile Drawer Open — Dark** | Mobile (`390×844` / `780×1768` @2x) | Obsidian Studio | `8a877e25769f409488a6396fa8521892` | [mobile-drawer-dark.png](./final/screenshots/mobile-drawer-dark.png) | [mobile-drawer-dark.html](./final/exports/mobile-drawer-dark.html) |

> [!IMPORTANT]
> **Content Truthfulness & Configurable Scope:**
> - Visible UI content across all 8 final screenshots strictly preserves `[PLACEHOLDER: ...]` markers and verified baseline facts (`HiLCoE 2027`, `iCog Labs`, `Django`, `JavaScript`, `PostgreSQL`, `C#`, `.NET`, `React`).
> - Project #1 (`DAFTECH / Event Ticketing System`) demonstrates the `featured: true` split card layout, and sample status pills (`Ongoing`, `Experimental`, `Completed`, plus omitted status on #4) and preview photos (#1, #3, #5 vs. dashed fallback on #2, #4) demonstrate visual system states—**featured selection, statuses, descriptions, stacks, URLs, and images remain 100% configurable in `src/data/projects.ts`** pending owner confirmation (`OQ-005`).
> - Active-section nav highlighting (`FR-NAV-003`) and click-to-copy email (`FR-CONTACT-006`) remain **optional** enhancements.
> - In a few Stitch HTML export files, residual `<title>` tags or prototype `mailto:`/`script` fallback strings retained prototype strings (`Alex Rivera` / `alex.rivera@example.com`). These exports are visual reference snapshots only; React implementation will source `<title>` and `mailto:` exclusively from `index.html` / `src/data/profile.ts` with zero invented details.

---

## 4. Design System Document Map

| Document | Responsibility |
| :--- | :--- |
| [FINAL_DESIGN_REVIEW.md](./FINAL_DESIGN_REVIEW.md) | Complete Stage 3 design review, audit findings, contrast & responsive verification, unresolved owner decisions, and approval checklist. |
| [COLOR_TOKENS.md](./COLOR_TOKENS.md) | Semantic Light & Dark CSS variables, Tailwind v4 `@theme` mapping, and mathematically verified WCAG 2.1 AA contrast tables. |
| [TYPOGRAPHY.md](./TYPOGRAPHY.md) | `Plus Jakarta Sans`, `Inter`, and `JetBrains Mono` hierarchy, fluid `clamp()` scales, `<= 65ch` measure, and `@fontsource` loading. |
| [COMPONENT_GUIDELINES.md](./COMPONENT_GUIDELINES.md) | Anatomy, variants, spacing, optional guards, and interactive states for Navbar, `MobileDrawer`, Hero, About, Projects, Skills, Contact, Footer, and `ThemeToggle`. |
| [RESPONSIVE_GUIDELINES.md](./RESPONSIVE_GUIDELINES.md) | Mobile-first breakpoints (`320px`–`1440px+`), 12/8/4-col grids, `>= 44×44px` touch rules, and 5-project responsive behavior. |
| [MOTION_GUIDELINES.md](./MOTION_GUIDELINES.md) | `motion/react` (`LazyMotion` + `MotionConfig`) architecture, `ANIM-01`–`ANIM-08` budgets, immediate Hero visibility, and `prefers-reduced-motion: reduce` suppression. |
