# Motion & Interaction Guidelines

**Stage:** Stage 3 — Finalized  
**Direction:** Direction B — Contemporary Digital Studio (*Modern Hybrid*)  
**Target Library:** `motion/react` (`LazyMotion` + `domAnimation` + `m.*` + `<MotionConfig reducedMotion="user">`) + scoped CSS transitions  
**Skill Foundations:** `emil-design-eng` · `choreograph` · `animation-performance` · `framer-motion` *(adapted to `motion/react`)*  
**Authoritative Precedence:** `SRS.md NFR-A11Y-006`, `NFR-UX-003`, `NFR-PERF-005`, `DESIGN_REQUIREMENTS.md §5` (`ANIM-01`–`ANIM-08`)

---

## 1. Core Motion Philosophy & Hard Guardrails

1. **Hero Immediately Visible & Usable (`ANIM-01`, `NFR-UX-003`):**
   - Hero `<h1>`, lead statement, Primary/Secondary CTAs, and Hero pill links **must mount at `opacity: 1` and be clickable immediately on first paint**. Never trap above-the-fold Hero content at `opacity: 0` behind entrance sequences.
2. **Unified Easing & Timing Budget:**
   - **Entrance / Settle Curve:** `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)` (decisive initial velocity, calm settle; never use `ease-in` for UI entrances).
   - **Drawer Slide Curve:** `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)` (`220ms` open / `190ms` exit).
   - **Micro-Interactions:** `140ms–220ms` (`<= 300ms` UI rule).
   - **Scroll Reveals:** `350ms–400ms` (`once: true`).
3. **One Entrance Per Container (`choreograph`):**
   - Never animate a parent section container *and* stagger all its nested pills/badges simultaneously. Choose one focal level per section (e.g., `#projects` staggers the 5 cards while badges inside cards stay static).
4. **GPU-Composited Properties Only (`animation-performance`, `NFR-PERF-005`):**
   - Animate **strictly `transform` and `opacity`** via `m.*` / CSS transitions (plus scoped `180ms ease` `background-color`, `color`, `border-color` on theme switch). Never animate `width`, `height`, `top`, `left`, `margin`, `padding`, `box-shadow`, or inherited CSS custom properties frame-by-frame. Never use `transition: all`.
5. **Strict Reduced-Motion Suppression (`SRS NFR-A11Y-006`):**
   - Per `SRS.md` precedence over general skill defaults, `prefers-reduced-motion: reduce` suppresses **all nonessential motion** globally—including positional slides, opacity fades, card hover zooms, icon rotations, staggers, and `180ms` theme color transition delays—leaving 100% of content static, immediate, and usable.

---

## 2. Choreography & Specification Matrix (`ANIM-01` – `ANIM-08`)

| ID | Element / Interaction | Trigger | Choreography Role | Motion Behavior & Budget | Reduced-Motion (`reduce`) Behavior |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **ANIM-01** | **Hero Entrance Settle** | Initial mount | **Lead** (`h1`, CTAs), **Support** (`Current Focus` card), **Static** (glow/grid) | Immediate `opacity: 1` on text & CTAs; optional subtle `translateY(6px -> 0)` micro-settle (`260ms`, `--ease-out`) on `Current Focus` card without hiding or delaying interaction. | Instant (`y: 0`, `opacity: 1`, `duration: 0`). |
| **ANIM-02** | **Selective Section Reveals** | Viewport entry (`once: true`, `amount: 0.12`) | **Lead** (Section heading / About card / Contact panel) | Applied selectively (not on every paragraph): `translateY(12px -> 0)` + `opacity` over `380ms` (`8px` on mobile). `once: true` disconnects observer immediately. | Disabled (`opacity: 1`, `y: 0` immediately). |
| **ANIM-03** | **Selective Project Grid Stagger** | `#projects` grid entry (`once: true`) | **Support** (Projects #1–#5) | Non-uniform shrinking stagger (`0ms, 45ms, 85ms, 120ms, 150ms` — capped `<= 350ms` total; `30ms` step on mobile) with `10px` Y-translate. Tech/status badges inside cards stay static. | Suppressed completely (all 5 cards render together immediately). |
| **ANIM-04** | **Project Card Hover** | Pointer hover (`@media (hover: hover) and (pointer: fine)`) | Interactive feedback | Card shifts `translateY(-3px)` (`200ms var(--ease-out)`), border shifts `--border-subtle` -> `--border-strong`, preview `<img>` inside `overflow-hidden` scales `1 -> 1.03` (`220ms`). Disabled on touch devices. | Hover lift/zoom suppressed (`transform: none`); `:focus-visible` outline preserved. |
| **ANIM-05** | **Button, Link & Copy Micro-Interactions** | Hover, `:active`, click | Tactile confirmation | `:active` presses to `scale(0.97)` (`140ms var(--ease-out)`); trailing `ArrowRight`/`ArrowUpRight` shifts `+3px` on hover; optional `Copy Email` (`FR-CONTACT-006`) swaps `Copy` -> `Check` (`150ms`). | Scale/arrow shift/cross-fade suppressed; instant state text swap + `aria-live="polite"`. |
| **ANIM-06** | **Navbar & `MobileDrawer`** | Scroll, nav click, Menu toggle | Spatial continuity | Sticky bar transitions `background-color` & `border-color` (`180ms`) after scroll; `MobileDrawer` slides `translateX(100% -> 0)` (`220ms` open / `190ms` exit, `--ease-drawer`) + scrim opacity (`180ms`). Smooth anchor scrolling (`scroll-behavior: smooth`). Optional active-section indicator (`FR-NAV-003`) if enabled. | Instant drawer mount/unmount; `scroll-behavior: auto` instant section jump. |
| **ANIM-07** | **Theme Toggle Transition** | Theme toggle click | Restrained state continuity | Scoped `transition: background-color 180ms ease, color 180ms ease, border-color 180ms ease` on themed surfaces/text; Sun/Moon icon swap (`150ms`). Initial `<head>` inline script applies theme with **0ms** delay before paint (zero FOUC). | `transition-duration: 0ms` across all elements; instant theme & icon swap. |
| **ANIM-08** | **Hero Atmospheric Backdrop** | Static (`aria-hidden="true"`) | **Static** | Static `--hero-glow` radial gradient + masked `dot-grid` CSS layer (`opacity <= 0.10` Light / `<= 0.16` Dark). Zero continuous ambient drift, parallax, or infinite loops (`0` GPU idle cost). | Static (unchanged; zero motion). |

---

## 3. Implementation Blueprint (`motion/react`)

```tsx
// src/main.tsx — Bundle-lean root configuration
import { LazyMotion, MotionConfig, domAnimation } from 'motion/react';

<MotionConfig reducedMotion="user" transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}>
  <LazyMotion features={domAnimation} strict>
    <App />
  </LazyMotion>
</MotionConfig>
```

### Phase 3 Implementation Verification Rules
- Import strictly from `'motion/react'` (`m`, `AnimatePresence`, `LazyMotion`, `domAnimation`, `MotionConfig`) — **never** `'framer-motion'`.
- Define variants outside React render functions (`framer-motion` `rerender-variants-object`) and never call `setState` inside scroll/pointer frame loops.
- Include global CSS `@media (prefers-reduced-motion: reduce)` override setting `scroll-behavior: auto` and `transition-duration: 0.01ms !important; animation-duration: 0.01ms !important;` for nonessential CSS transitions.
- Verify fast top-to-bottom scrolling leaves zero sections stuck at `opacity: 0` (`NFR-UX-003`).
