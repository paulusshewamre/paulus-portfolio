# UI/UX, Visual Identity & Animation Design Requirements

**Document Version:** 1.1.0  
**Date:** 2026-12-17  
**Status:** Draft — Awaiting Owner Approval  
**Purpose:** Visual direction, dual-theme design tokens, five-section layout structure, and intentional Motion specification for the single-page Personal Developer Portfolio SPA.  
**Related Documents:** [SRS.md](./SRS.md) · [PRODUCT_DECISIONS.md](./PRODUCT_DECISIONS.md) · [TECHNICAL_ARCHITECTURE.md](./TECHNICAL_ARCHITECTURE.md) · [TRACEABILITY_MATRIX.md](./TRACEABILITY_MATRIX.md)

---

## 1. Design Philosophy & Visual Direction

### 1.1 Confirmed Visual Direction: *Modern Hybrid*
The portfolio blends minimal, disciplined layout structure with expressive visual craft—delivering a bespoke, senior-feeling developer portfolio rather than a generic starter template.

Core pillars:
1. **Minimal & Clean Layout:** Generous whitespace, clear section rhythm, and restrained `1px` structural framing keep focus on identity and projects.
2. **Bold, Expressive Typography & Hierarchy:** High-contrast display headings paired with crisp body sans and subtle monospace accents create immediate visual authority.
3. **Intentional Atmospheric Depth:** Carefully balanced subtle gradients, layered soft background surfaces, and restrained glass effects (e.g., sticky translucent header) add depth without clutter.
4. **Premium Project Presentation:** Projects take center stage via clean visual framing, crisp status indicators (`Completed`, `Ongoing`, `Experimental`), technology badges, and graceful handling of missing previews or private repositories.
5. **Purposeful, Refined Motion:** Smooth entrance choreography, staggered reveals, tactile hover interactions, and restrained transitions elevate usability while respecting `prefers-reduced-motion`.

**Explicitly Avoided:** Generic template aesthetics, excessive neon/rainbow gradients, heavy full-page glassmorphism, decorative clutter, arbitrary skill percentage bars, and custom cursor gimmicks.

---

## 2. Visual Identity & Design Tokens

All design tokens are defined as semantic CSS custom properties in `src/styles/index.css` so Light Mode and Dark Mode operate as two intentionally crafted systems—**Light Mode is never a naive inversion of Dark Mode**.

### 2.1 Color Palette (Light & Dark Modes)

#### Light Mode (*Editorial Daylight*)
Designed around warm-cool paper brightness, crisp structural edges, and soft multi-layered elevation shadows.

| Semantic Token | Hex / Value | Usage | Contrast Notes |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#FAFAFC` | Primary page background | Soft off-white prevents harsh glare |
| `--bg-surface` | `#FFFFFF` | Project cards, About summary block, elevated tiles | Clean lift over canvas via border + shadow |
| `--bg-surface-subtle` | `#F3F4F8` | Skill badges, secondary pills, image fallback frames | Subtle tonal separation |
| `--bg-glass` | `rgba(255, 255, 255, 0.78)` | Sticky scrolled navbar backdrop | Paired with `backdrop-filter: blur(12px)` |
| `--border-subtle` | `#E4E4EA` | Card outlines, section dividers | Crisp hairline boundary |
| `--border-strong` | `#CBD5E1` | Hovered/focused interactive card borders | Clear visual feedback |
| `--text-primary` | `#0B0D14` | Hero name, headings, primary labels | > 17:1 against `#FFFFFF` |
| `--text-secondary` | `#475569` | Body paragraphs, project descriptions | ~7.3:1 against `#FFFFFF` (AAA) |
| `--text-muted` | `#64748B` | Secondary captions, metadata labels | ~4.7:1 against `#FFFFFF` (AA) |
| `--accent-primary` | `#2563EB` | Primary CTAs, active nav indicator, key links | ~5.1:1 with `#FFFFFF` button text |
| `--accent-primary-hover` | `#1D4ED8` | Primary CTA hover/active state | High contrast |
| `--accent-secondary` | `#0D9488` | Secondary accent, "Completed" status badge | Distinct technical teal |
| `--status-ongoing` | `#B45309` | "Ongoing" status badge text/border | WCAG AA on subtle amber tint (`#FEF3C7`) |
| `--status-experimental` | `#6D28D9` | "Experimental" status badge text/border | WCAG AA on subtle violet tint (`#EDE9FE`) |
| `--shadow-card` | `0 4px 20px -4px rgba(15, 23, 42, 0.06)` | Resting card elevation | Soft daylight depth |
| `--shadow-card-hover` | `0 16px 36px -12px rgba(15, 23, 42, 0.12)` | Hovered project card elevation | Refined tactile lift |

#### Dark Mode (*Obsidian Studio*)
Designed around deep obsidian-slate surfaces, tonal surface stepping, subtle top-edge highlights, and luminous accents without halation.

| Semantic Token | Hex / Value | Usage | Contrast Notes |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#090A0F` | Primary page background | Deep obsidian-slate (avoids pure `#000` halation) |
| `--bg-surface` | `#11131B` | Project cards, About highlight card | Tonal elevation above canvas |
| `--bg-surface-subtle` | `#181B26` | Skill pills, secondary badges, fallback frames | Clear nested depth |
| `--bg-glass` | `rgba(9, 10, 15, 0.76)` | Sticky scrolled navbar backdrop | Paired with `backdrop-filter: blur(12px)` |
| `--border-subtle` | `#232634` | Hairline structural card/section borders | Crisp edge separation |
| `--border-strong` | `#3B4259` | Hovered/focused card borders | Distinct interaction cue |
| `--text-primary` | `#F4F5F8` | Headings, primary copy | > 16:1 against `#11131B` |
| `--text-secondary` | `#A1A7B8` | Body prose, project summaries | ~7.2:1 against `#11131B` (AAA) |
| `--text-muted` | `#848B9E` | Metadata, subtle annotations | >= 4.9:1 against `#11131B` (AA) |
| `--accent-primary` | `#3B82F6` | Primary CTAs, active highlights | Crisp on dark surfaces |
| `--accent-primary-text` | `#60A5FA` | Inline links and accent text | ~7.3:1 against `#090A0F` |
| `--accent-secondary` | `#2DD4BF` | Secondary accent, "Completed" status badge | Luminous teal |
| `--status-ongoing` | `#FBBF24` | "Ongoing" status badge | High legibility on dark tint |
| `--status-experimental` | `#A78BFA` | "Experimental" status badge | High legibility on dark tint |
| `--shadow-card` | `inset 0 1px 0 rgba(255, 255, 255, 0.05)` | Resting card top highlight | Replaces heavy drop shadows in dark mode |
| `--shadow-card-hover` | `0 18px 40px -15px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.09)` | Hovered card elevation | Subtle depth without neon glow |

### 2.2 Typography System

- **Display & Headings:** `Plus Jakarta Sans` (weights `600`, `700`, `800`) — bold, expressive geometric presence.
- **Body & UI Sans:** `Inter` (weights `400`, `500`, `600`) — clean, effortless readability across sections.
- **Technical Monospace:** `JetBrains Mono` (weights `400`, `500`) — reserved for section index tags (`01 //`), status labels, and compact metadata.

#### Typographic Scale
| Role | Token | Size (Mobile -> Desktop) | Weight | Line Height | Tracking |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Display (`h1`)** | `--text-display` | `clamp(2.5rem, 6vw, 4.5rem)` | `700`–`800` | `1.05` | `-0.03em` |
| **Section Heading (`h2`)** | `--text-h2` | `clamp(1.85rem, 3.2vw, 2.75rem)` | `700` | `1.12` | `-0.025em` |
| **Card / Block Heading (`h3`)** | `--text-h3` | `1.25rem` – `1.5rem` | `600` | `1.25` | `-0.015em` |
| **Hero / Section Lead** | `--text-lead` | `1.125rem` – `1.25rem` | `400` | `1.6` | `0em` |
| **Body Default** | `--text-body` | `1rem` (`16px`) | `400` | `1.65` | `0em` |
| **Nav / Control Label** | `--text-ui` | `0.875rem` (`14px`) | `500` | `1.4` | `0em` |
| **Badge / Mono Meta** | `--text-mono` | `0.75rem` – `0.8125rem` | `500` | `1.4` | `+0.02em` |

**Readability Rule:** Narrative prose blocks in About Me and Hero maintain `max-width: 65ch`. Fonts load with `font-display: swap`.

### 2.3 Spacing, Radii, Gradients & Iconography

- **Spacing Scale:** Consistent `4px`/`8px` rhythm (`4, 8, 12, 16, 24, 32, 48, 64, 96, 128px`).
  - Section padding: `py-20` (`80px`) on mobile, `py-28` to `py-32` (`112px`–`128px`) on desktop.
  - Card internal padding: `20px` (mobile) to `28px` (desktop).
  - Grid gutters: `20px` (mobile) to `24px`–`28px` (desktop).
- **Border Radius:**
  - `6px` (`rounded-md`) for tech badges and status pills.
  - `12px` (`rounded-xl`) for buttons, contact cards, and skill group panels.
  - `16px` (`rounded-2xl`) for project cards and About highlight cards.
  - `9999px` (`rounded-full`) for theme toggle and pill accents.
- **Careful Gradients & Layered Backgrounds:**
  - Soft radial atmospheric accent gradients behind the Hero and subtle masked dot/grid patterns (`opacity <= 0.10` Light / `<= 0.16` Dark) that fade cleanly into `--bg-canvas` at section edges.
  - No harsh full-card gradient backgrounds or unreadable gradient text blocks.
- **Iconography:**
  - **Lucide Icons** (`lucide-react`, `1.75px` stroke) for all UI controls, external link cues, status indicators, and social/contact icons.
  - Clean theme-adaptive monochrome/duotone icons for technology skills where helpful.

---

## 3. Five-Section Layout Architecture & Responsive Grid

### 3.1 Breakpoints & Container
| Breakpoint | Viewport | Layout Grid | Container Max-Width | Side Padding |
| :--- | :--- | :--- | :--- | :--- |
| **Mobile (`base`)** | `< 640px` | Single / 4-col stack, `16px` gap | `100%` | `20px` |
| **Tablet (`md`)** | `768px – 1023px` | 8-col grid, `20px` gap | `768px`–`960px` | `32px` |
| **Desktop (`lg`/`xl`)** | `>= 1024px` | 12-col grid, `24px` gap | `1152px` (`max-w-6xl`) | `32px`–`48px` |

### 3.2 Page Structure (Strict 5 Primary Sections)
1. **Sticky Header Navigation:**
   - Brand name/monogram on left; anchor links (`About`, `Projects`, `Skills`, `Contact`) in center/right; optional `Resume` link + `Theme Toggle` button on right.
   - Subtle glass effect (`--bg-glass` + `backdrop-blur-md` + `1px` bottom border) activates cleanly after initial scroll.
   - Below `768px`, collapses to a clean mobile drawer toggle (`>= 44x44px` hit target).
2. **Section 1 — Hero (`#hero`):**
   - Clean editorial composition (generous vertical breathing room, bounded cleanly above the fold).
   - Displays owner name (`h1`), concise professional headline, short intro, Primary CTA (`View My Projects` -> `#projects`), Secondary CTA (`Contact Me` -> `#contact`), verified GitHub/LinkedIn/social icon links, and optional `Download Resume` button when enabled.
   - Backed by a restrained layered CSS radial glow + subtle grid mask (no 2D canvas or 3D scene).
3. **Section 2 — About Me (`#about`):**
   - Balanced 2-column desktop layout (stacks cleanly on mobile):
     - **Left (`7 cols`):** Personal introduction, areas of interest (Software Engineering, Backend, Full-Stack, AI), and a concise explanation of what the owner enjoys building (`<= 65ch`).
     - **Right (`5 cols`):** Compact structured **Background & Education Card** presenting:
       - **Education:** `HiLCoE School of Computer Science and Technology` (Addis Ababa, Ethiopia · Expected Graduation `2027` · `[PLACEHOLDER: Degree]`).
       - **Experience Highlight:** `iCog Labs` (`[PLACEHOLDER: Role, Dates & Brief Highlight]`).
       - **Current Focus / Availability:** `[PLACEHOLDER: Availability]`.
4. **Section 3 — Projects (`#projects`):**
   - Clean grid showcase (`1 col` mobile, `2 col` tablet/desktop) rendering projects in their natural array order, with optional emphasis when `featured: true` is set.
   - **No** filter tabs, search bars, or dedicated case-study routes.
   - Each **Project Card** contains:
     - **Preview Frame (`16:10` aspect ratio):** Renders project screenshot/preview image with subtle inner border when available; when no image is available yet, renders an intentional minimal architectural/typographic preview frame over `--bg-surface-subtle` so cards never look broken.
     - **Header Row:** Project Title (`h3`) + optional Status Badge (`Completed`, `Ongoing`, or `Experimental` with icon + label where useful).
     - **Body:** Concise description + technology badges.
     - **Footer Actions:** Clean links to `GitHub` and `Live Demo` when provided (omitting unavailable links cleanly without breaking card alignment). Card heights align cleanly via flex-column `mt-auto` footer spacing.
5. **Section 4 — Skills (`#skills`):**
   - Clean responsive bento/multi-column card grid grouping technical skills into understandable categories:
     - *Programming Languages*
     - *Frameworks & Libraries*
     - *Databases*
     - *AI & Core Technologies*
     - *Tools & Platforms*
   - Each category renders a subtle surface card with clean skill badges/icons.
   - **Zero** percentage bars, numeric ratings, or click-to-filter links.
6. **Section 5 — Contact (`#contact`):**
   - Focused, high-conversion closing section (centered editorial card or clean 2-column split):
     - Brief invitation to reach out for internships, roles, or engineering collaborations.
     - Prominent `mailto:` Primary CTA (`Send an Email`) plus optional one-click `Copy Email` enhancement.
     - Verified social link cards/buttons (GitHub, LinkedIn, plus any optional verified profile).
     - **No** contact form, Turnstile widget, or backend API.
7. **Minimal Footer:**
   - Owner attribution and quick section/social links (no back-to-top button unless final visual design demonstrates a clear need for it).

---

## 4. UI States & Graceful Fallbacks

Every component handles its edge states cleanly without layout breakage:
- **Interactive Hover & Focus States:** All buttons, links, cards, and theme controls show clear hover feedback and high-contrast `2px solid var(--accent-primary)` `:focus-visible` outlines (`2px` offset).
- **Missing Project Screenshot:** Intentional clean fallback visual frame (`16:10`) preserves grid symmetry.
- **Unavailable Repo / Missing Live Demo:** Omitted links leave no dead buttons or layout gaps; `mt-auto` footer aligns all cards evenly.
- **Unavailable Resume:** When `resume.enabled` is `false`, the Resume button is omitted cleanly without leaving awkward spacing gaps.
- **Optional Copy Email Feedback:** If included, clicking `"Copy Email"` switches icon/label to `"Copied"` (`--accent-secondary`) briefly and announces via `aria-live="polite"`.

---

## 5. Animation & Interaction Specification

### 5.1 Consistent Animation Language & Guardrails
- **Consistent Language:** **Motion** (`motion/react`) + CSS transitions share one unified timing curve (`cubic-bezier(0.22, 1, 0.36, 1)`) and restrained durations (`150ms–200ms` micro-interactions; `350ms–500ms` reveals).
- **Selective Restraint:** Avoid animating every section or list mechanically. Apply scroll reveals and staggers **selectively** where they clarify hierarchy (e.g., primary project grid) while keeping content effortless to scan.
- **Immediate Hero Usability:** Hero text and primary CTAs must be **immediately visible and interactive on load**—never hidden behind delayed entrance sequences.
- **GPU-Composited & Mobile-First:** Animate `transform` (`translate`, `scale`) and `opacity` only (plus scoped `180ms ease` color/background/border transitions on theme switch). Keep mobile motion light and avoid hover-dependent affordances on touch devices.
- **Full Reduced-Motion Respect:** `<MotionConfig reducedMotion="user">` wraps the application alongside CSS `@media (prefers-reduced-motion: reduce)` to suppress **all nonessential motion**—including positional reveals, opacity fades, staggers, zoom/scale effects, icon rotations, color transition delays, and any decorative motion—keeping the site 100% usable.
- **Explicitly Excluded:** Heavy 3D/WebGL scenes, interactive 2D canvas, excessive parallax, unmotivated continuous decorative movement, and custom cursor effects.

### 5.2 Motion Design Reference (`ANIM-01` – `ANIM-08`)
*Note: These eight categories serve as a cohesive **design reference**, not a mandate to apply every animation everywhere.*

| ID | Animation / Interaction | 1. Where It Appears | 2. Trigger | 3. What It Accomplishes | 4. Expected Behavior | 5. Performance Considerations | 6. Mobile Behavior | 7. Accessibility Considerations |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **ANIM-01** | **Hero Entrance Reveal** | Hero typography & CTAs | Initial mount | Adds subtle polish on arrival without delaying readability | Hero headline/CTAs render **immediately visible and usable** (`opacity: 1`), using at most a swift, non-blocking micro-settle (`<= 350ms`, `<= 8px` slide) or subtle accent reveal | Zero render-blocking delay; `transform` only | Instant or ultra-light `<= 250ms` settle | All nonessential motion suppressed under `prefers-reduced-motion: reduce` |
| **ANIM-02** | **Selective Section Entrances on Scroll** | Key content section containers (used selectively, not on every block) | Section enters viewport (`once: true`, threshold `~0.1`) | Adds gentle pacing without creating repetitive scroll fatigue | Subtle `12px` lift + fade over `400ms` (`cubic-bezier(0.22, 1, 0.36, 1)`); prose remains clean and immediate | `once: true` disconnects observer; zero scroll-event polling | Reduced travel (`8px`) or static display on mobile for fast scrolling | Disabled (`opacity: 1`, `y: 0` immediately) under `prefers-reduced-motion` |
| **ANIM-03** | **Selective Staggered Reveals** | Project cards grid (applied selectively where grouping benefits) | Grid enters viewport (`once: true`) | Guides visual scanning across cards without simultaneous pop | Sibling cards settle sequentially with crisp `50ms` stagger (`<= 400ms` total) | Bounded to small card grid; `transform`/`opacity` only | Faster `30ms` stagger or unified reveal on small screens | Suppressed completely under `prefers-reduced-motion` |
| **ANIM-04** | **Project-Card Hover Interactions** | Project cards | Pointer hover (`@media (hover: hover)`) or `:focus-visible` | Signals interactivity and highlights preview imagery | Subtle elevation (`translateY(-3px)`), border shift, refined shadow/highlight, and `1.0 -> 1.03` image zoom inside `overflow-hidden` (`200ms`) | `overflow: hidden` isolates paint; zero layout thrashing | Hover lift/zoom disabled on touch screens (`@media (hover: hover)`) | `:focus-visible` border highlight preserved; zoom suppressed under `prefers-reduced-motion` |
| **ANIM-05** | **Button & Link Micro-Interactions** | CTAs, project links, social icons (and optional Copy Email) | Hover, `:active`, click | Confirms interaction crisply | Subtle `scale(0.98)` press, `3px` trailing arrow shift on hover, optional Copy/Check cross-fade | Lightweight CSS transitions (`150ms`) | Immediate tap feedback; `>= 44x44px` targets | Clear `:focus-visible` ring; micro-transitions suppressed under `prefers-reduced-motion` |
| **ANIM-06** | **Smooth Navigation (Optional Active Indicator)** | Sticky top Navbar & Mobile Drawer | Nav click + scroll (`IntersectionObserver` if active indicator enabled) | Supports effortless jumping across the 5 sections | Navbar gains `--bg-glass` backdrop on scroll; smooth scroll to target (`scroll-margin-top`); optional active-section indicator updates cleanly | Native `scroll-behavior` + `IntersectionObserver` | Mobile drawer opens/closes cleanly (`200ms`) | `aria-current` if active indicator used; instant jump & drawer swap under `prefers-reduced-motion` |
| **ANIM-07** | **Restrained Theme-Switching Transitions** | Surface colors, borders, text, Theme Toggle icon | Clicking Theme Toggle | Makes Light/Dark transitions feel intentional without jarring flash | Scoped `180ms ease` transition on `background-color`, `color`, and `border-color`; optional clean Sun/Moon icon swap | Never uses `transition: all *`; zero layout cost | Instantaneous response on tap | Dynamic `aria-label`; transition durations & icon spin suppressed under `prefers-reduced-motion` |
| **ANIM-08** | **Subtle Layered Background Depth** | Hero / subtle surface backdrop | Static by default (ambient drift only if clearly valuable) | Adds Modern Hybrid atmosphere without distracting from content | Crisp static radial glow & subtle grid mask (`opacity <= 0.10` Light / `<= 0.16` Dark); avoid continuous movement unless it adds clear value | Static CSS layers carry zero ongoing frame/GPU cost | Static subtle gradient only on mobile | Marked `aria-hidden="true"`; any movement completely disabled under `prefers-reduced-motion` |
