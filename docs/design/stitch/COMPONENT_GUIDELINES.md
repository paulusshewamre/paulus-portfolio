# Component Design Guidelines

**Stage:** Stage 3 — Finalized  
**Direction:** Direction B — Contemporary Digital Studio (*Modern Hybrid*)  
**Iconography Standard:** `lucide-react` (`1.75px`–`2px` uniform stroke, `16px` inside buttons/tiles/badges, `20px` inside header/card icon wells; always `aria-hidden="true"` when paired with visible text).  
**Accessibility Baseline:** Semantic HTML5 (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`), single `<h1>`, sequential `<h2>`->`<h3>`, `:focus-visible` `2px solid var(--accent-primary)` (`2px` offset), `>= 44×44px` mobile touch targets.

---

## 1. Sticky Navigation Bar (`Navbar`)

- **Structure:** Full-width sticky bar (`height: 64px` desktop/tablet, `60px` mobile; `z-50`), inner container `max-w-6xl` (`1152px`) with `px-4 min-[375px]:px-5 md:px-8`.
  - **Left:** Brand wordmark/monogram link (`href="#hero"`, `Plus Jakarta Sans 800`, `1rem–1.125rem`, `whitespace-nowrap`, `[PLACEHOLDER: Brand]`).
  - **Center (`md:` `>= 768px` only):** 4 smooth-scroll anchor links (`About`, `Projects`, `Skills`, `Contact`) with `gap-5 lg:gap-7`, `14px` `Inter 500`.
  - **Right:** Conditional `Resume` pill CTA (rendered **only** when `profile.resume.enabled === true`, linking to `profile.resume.url`) + `ThemeToggle` (`44×44px` mobile / `40×40px` desktop hit box) + on `< 768px`, `Menu` drawer button (`44×44px`, `border: 1px solid var(--border-control)`).
- **Backdrop & Scroll State:** Transparent at `scrollY === 0`; transitions (`180ms`) to `background-color: var(--bg-glass)`, `backdrop-filter: blur(12px)`, and `1px solid var(--border-subtle)` bottom border once scrolled.
- **Optional Active-Section Indicator (`FR-NAV-003` — *Could Have, Optional*):** Not required. If enabled in implementation via `IntersectionObserver`, highlights active link with `--accent-primary` text and subtle `2px` underline (`aria-current="location"`).
- **States:**
  - *Default:* `--text-secondary`.
  - *Hover:* `--text-primary` / `--accent-primary`.
  - *Focus-Visible:* `2px` `--accent-primary` outline with `2px` offset, `rounded-lg`.
  - *Anchor Offset:* All target `<section id="...">` elements enforce `scroll-margin-top: 84px`.

---

## 2. Mobile Navigation Drawer (`MobileDrawer`, `< 768px`)

- **Refinement Rule:** **No secondary horizontal pill strip** below the mobile navbar. All section navigation on `< 768px` lives inside this single accessible slide-over drawer.
- **Structure:**
  - **Scrim:** Fixed full-viewport backdrop (`var(--bg-scrim)` + subtle `blur(4px)`), closes drawer on click.
  - **Drawer Panel:** Right-anchored slide-over (`width: min(84vw, 320px)`, `height: 100dvh`, `background: var(--bg-surface)`, `border-left: 1px solid var(--border-subtle)`, `overscroll-behavior: contain`, `env(safe-area-inset-*)` padding).
  - **Header Row:** Left brand (`14px` `Plus Jakarta Sans 700`, `min-w-0 truncate` so it never pushes buttons off-edge even at `320px`) + `ThemeToggle` (`44×44px`, `shrink-0`) + `Close (X)` button (`44×44px`, `shrink-0`, `border: 1px solid var(--border-control)`, `aria-label="Close navigation menu"`).
  - **Nav Links:** Full-width stacked links (`About`, `Projects`, `Skills`, `Contact`), each `min-height: 48px`, `px-3`, `rounded-xl`, `01`–`04` mono index prefix + trailing `ChevronRight` (`16px`).
  - **Footer Slot:** Conditional full-width `Download Resume` primary button (`min-height: 48px`, hidden when `resume.enabled === false`), plus verified `GitHub ↗` & `LinkedIn ↗` pill links (`min-height: 44px`, `border: 1px solid var(--border-control)`), and `[PLACEHOLDER: email@example.com]`.
- **Behavior & States:** Opens from Hamburger button (`aria-expanded`), manages/traps focus inside drawer while open, closes on `Esc`, backdrop click, or link activation, and restores focus to the Hamburger trigger.

---

## 3. Hero Actions & Focal Card (`Hero`)

- **Primary CTA (`View My Projects` -> `#projects`):**
  - Filled button (`min-height: 48px`, `px-6`, `rounded-xl`, `bg: var(--accent-primary)`, `color: var(--accent-primary-fg)`, trailing `ArrowRight` `16px`).
  - *Hover:* `bg: var(--accent-primary-hover)`; trailing arrow translates `+3px` X.
  - *Active:* `transform: scale(0.97)`.
  - *Focus-Visible:* `2px solid var(--accent-primary)`, `2px` offset.
- **Secondary CTA (`Contact Me` -> `#contact`):**
  - Elevated outline button (`min-height: 48px`, `px-6`, `rounded-xl`, `bg: var(--bg-surface)`, `border: 1px solid var(--border-control)`, `color: var(--text-primary)`).
  - *Hover:* `border-color: var(--accent-primary)`, `color: var(--accent-primary)`.
  - *Active:* `transform: scale(0.97)`.
- **Hero Inline Links (`GitHub ↗`, `LinkedIn ↗`, conditional `Download Resume`):**
  - **Hit Area & Boundary:** Every link enforces `min-height: 44px`, `min-w-[44px]`, `px-4`, `rounded-xl`, `bg: var(--bg-surface-subtle)`, `border: 1px solid var(--border-control)`, `gap-2`, `13px–14px` `Inter 500`, external `ArrowUpRight` (`16px`) with `target="_blank" rel="noopener noreferrer"`.
  - *Hover:* `border-color: var(--accent-primary)`, `bg: var(--accent-primary-tint)`.
  - *Graceful Resume Guard (`FR-RESUME-003`):* When `profile.resume.enabled === false`, the `Download Resume` pill is omitted cleanly with zero spacing gap (`flex-wrap gap-3`).
- **Right Focal Card (`Current Focus`):** Elevated `var(--bg-surface)` (`rounded-2xl`, `p-6 sm:p-7`, `1px solid var(--border-subtle)`, `var(--shadow-card)`), displaying `HiLCoE '27 · School of Computer Science & Technology`, `iCog Labs`, `Addis Ababa, Ethiopia`, and `[PLACEHOLDER: Availability]`. On Tablet (`768px–1023px`) and Mobile (`< 768px`), compacts into a single-column card/strip below the Hero links.

---

## 4. Section Headings (`SectionHeading`)

- **Structure:** Consistent left-aligned header opening Sections 2–5 (`About Me`, `Selected Projects`, `Technical Skills`, `Get in Touch`).
  - **Mono Index Eyebrow:** `JetBrains Mono 500`, `12px`, uppercase, `letter-spacing: 0.06em`, `color: var(--accent-primary)` (`01 / ABOUT ME`, `02 / SELECTED WORK`, `03 / CAPABILITIES`, `04 / CONTACT`).
  - **Heading (`<h2>`):** `Plus Jakarta Sans 800`, `--type-h2`, `color: var(--text-primary)`, `mt-2`.

---

## 5. About Information Blocks (`About`)

- **Left Column (`6 cols` desktop/tablet):** Concise personal narrative, technical interests (Software Engineering, Backend, Full-Stack, AI), and what the owner enjoys building (`Inter 400`, `16px`, `line-height: 1.65`, `max-w-[65ch]`).
- **Right Column (`6 cols` desktop/tablet):** Elevated `var(--bg-surface)` card (`rounded-2xl`, `p-5 sm:p-7`, `1px solid var(--border-subtle)`, `var(--shadow-card)`) divided by a `1px` `--border-subtle` rule into two compact blocks (no standalone Education/Experience/Achievements sections):
  - **Education Row:** `40×40px` `rounded-xl` `--bg-surface-subtle` icon well (`GraduationCap`) + `EDUCATION` mono label + `HiLCoE School of Computer Science and Technology, Addis Ababa` + `Expected 2027 · [PLACEHOLDER: Degree & Start Year]`.
  - **Experience Row:** `40×40px` `rounded-xl` `--bg-surface-subtle` icon well (`Briefcase`) + `EXPERIENCE` mono label + `iCog Labs` + `[PLACEHOLDER: AI Role, Dates & Approved Highlights]`.

---

## 6. Featured Project Card (`ProjectCard` with `featured?: true`)

- **Configurable Role (`FR-PROJECT-002`, `OQ-005`):** Applied when `project.featured === true` (demonstrated on Project #1 *DAFTECH / Event Ticketing System*; configurable for any project or omitted via `src/data/projects.ts`).
- **Anatomy (Desktop & Tablet):** Full-width (`col-span-full`) horizontal split card (`grid-cols-1 md:grid-cols-12`), `rounded-2xl`, `bg: var(--bg-surface)`, `border: 1px solid var(--border-subtle)`, `var(--shadow-card)`, `overflow-hidden`.
  - **Media Half (`md:col-span-6`, always LEFT on split view):** `16:10` aspect frame rendering crisp preview `<img>` (`object-cover`) or the standardized Dashed Fallback Frame if `image` is omitted.
  - **Content Half (`md:col-span-6`, `p-5 sm:p-6 lg:p-8 flex flex-col min-w-0`):**
    - Top badge row: `Featured` pill (`--accent-primary-tint` / `--accent-primary`) + optional `StatusBadge` (`Completed`, `Ongoing`, `Experimental` — omitted cleanly when `status` is undefined).
    - Title (`<h3>`, `--type-h3-featured`), description (`--text-secondary`), technology badges (`rounded-md`, `--bg-surface-subtle`, `12px` mono), and `mt-auto pt-4` quiet footer action pills (`GitHub ↗` / `Live Demo ↗`, `min-height: 44px`, `--bg-surface-subtle`, `1px solid var(--border-control)`, omitted cleanly if URL unavailable).
- **Mobile (`< 768px`):** Stacks vertically (`Media Top / Content Bottom`) into the same card rhythm as standard cards while keeping the `Featured` pill and quiet `44px` action links.

---

## 7. Standard Project Cards (`ProjectCard`)

- **Anatomy:** Vertical flex column (`flex flex-col h-full min-w-0`), `rounded-2xl`, `bg: var(--bg-surface)`, `border: 1px solid var(--border-subtle)`, `var(--shadow-card)`, `p-5 sm:p-6`.
  - **Top Frame (`16:10`):** `aspect-[16/10] w-full rounded-xl overflow-hidden mb-5` containing `<img>` (`loading="lazy" decoding="async"`) or `ProjectPreviewFallback`.
  - **Header Row:** Optional `StatusBadge` (text + `12px` Lucide icon: `CheckCircle2` / `Clock` / `FlaskConical` — never color alone; omitted cleanly if `status` is undefined) + Title (`<h3>`, `--type-h3`).
  - **Description & Tech Stack:** Concise description (`16px`, `--text-secondary`) + wrapped `6px` radius tech pills (`--bg-surface-subtle`, `1px solid var(--border-subtle)`).
  - **Footer (`mt-auto pt-4 border-t border-subtle flex flex-wrap gap-3`):** Quiet pill/text links for `GitHub ↗` and/or `Live Demo ↗` (`min-height: 44px`, `px-3.5`, `rounded-lg`, `bg: var(--bg-surface-subtle)`, `border: 1px solid var(--border-control)`, `target="_blank" rel="noopener noreferrer"`). **Never** use filled primary CTA buttons on project cards (keeps CTA hierarchy focused on Hero & Contact) and **never** nest `<a>` tags inside cards.
- **Interactive States (`@media (hover: hover)` desktop only):**
  - *Hover:* `translateY(-3px)`, `border-color: var(--border-strong)`, `box-shadow: var(--shadow-card-hover)`, and `1.0 -> 1.03` image scale (`200ms` `ease-out`).
  - *Focus-Visible:* Links expose `2px solid var(--accent-primary)` `:focus-visible` outlines.

---

## 8. Project Image Fallback (`ProjectPreviewFallback`)

- **Purpose (`FR-PROJECT-007`, `NFR-UX-004`):** Guarantees identical `16:10` visual geometry and zero broken-image placeholders when `project.image` is omitted.
- **Visual Spec:**
  - Container: `aspect-[16/10] w-full rounded-xl flex flex-col items-center justify-center gap-2.5 p-4`
  - Surface: `background: var(--bg-surface-subtle)` (`#EFECE6` Light / `#1A2129` Dark)
  - Border: `1.5px dashed var(--border-control)` (`#8A867C` Light / `#5E7187` Dark) for symmetrical visual legibility across both themes without darkening decorative card borders.
  - Content (`aria-hidden="true"`): `24px` muted Lucide icon (`Layers` / `Terminal` / `Cpu`) in `--text-muted` + concise mono caption (`NO PREVIEW · ...` in `11px–12px` `JetBrains Mono`, `--text-muted`).

---

## 9. Skill Category Cards (`Skills`)

- **Structure:** 5 category cards (`Programming Languages`, `Frameworks & Libraries`, `Databases`, `AI & Core Technologies`, `Tools & Platforms`) loaded from `src/data/skills.ts`.
- **Card Styling:** `rounded-2xl`, `bg: var(--bg-surface)`, `border: 1px solid var(--border-subtle)`, `var(--shadow-card)`, `p-5 sm:p-6`, `min-w-0`.
  - **Header:** `32×32px` `--bg-surface-subtle` icon badge (`16px` `--accent-primary` Lucide icon) + Category Title (`<h3>`, `16px–18px` `Plus Jakarta Sans 700`).
  - **Body:** `flex flex-wrap gap-2.5` packing of **Icon-and-Label Skill Tiles**.
- **Hard Guardrail (`FR-SKILL-002`):** **Zero** percentage bars, numeric ratings, star icons, or cross-filtering buttons.

---

## 10. Icon-and-Label Skill Tiles (`SkillBadge`)

- **Structure:** Rectangular tile pairing a leading monochrome/accented icon (`16px`, `aria-hidden="true"`) and concise technology label (`14px` `Inter 500`, `color: var(--text-primary)`).
- **Dimensions & Surface:**
  - `min-height: 40px` (desktop/tablet), `min-height: 44px` (mobile), `px-3 py-2`, `rounded-lg` (`8px`).
  - Light: `bg: var(--bg-canvas)` (`#F8F7F4`), `border: 1px solid var(--border-subtle)`.
  - Dark: `bg: var(--bg-surface-subtle)` (`#1A2129`), `border: 1px solid var(--border-subtle)`.
- **Overflow Prevention:** Using `flex-wrap` inside category cards (instead of rigid `grid-cols-2` on narrow screens) ensures long labels or `[PLACEHOLDER: Verified AI/ML Skills]` tiles never clip or truncate with ellipsis at `320px`, `390px`, or `1024px`.
- **Non-Interactive Role:** Skill tiles are static informational items (per `PD-004`, no click-to-filter state).

---

## 11. Contact Links & CTA (`Contact`)

- **Structure:** Elevated closing split panel (`rounded-2xl`, `bg: var(--bg-surface)`, `border: 1px solid var(--border-subtle)`, `var(--shadow-card)`, subtle `2px` top accent rule in `--accent-primary`, `p-5 sm:p-8 lg:p-10`).
  - **Left Column (`md:col-span-7`):** Brief invitation copy (`<= 55ch`), visible email reference (`[PLACEHOLDER: email@example.com]`), Primary `mailto:` CTA (`Send Email`, `min-height: 48px`, filled `--accent-primary`), and **optional** `Copy Email` button (`FR-CONTACT-006` *Could Have* — outline `1px solid var(--border-control)`, `min-height: 48px`; if included, toggles label/icon to `Copied` and announces via `aria-live="polite"`).
  - **Right Column (`md:col-span-5`):** Stacked verified social cards (`GitHub` + `LinkedIn`, `min-height: 64px`, `rounded-xl`, `bg: var(--bg-surface-subtle)`, `border: 1px solid var(--border-subtle)`, leading icon + label + short subtitle + trailing `ArrowUpRight`, `target="_blank" rel="noopener noreferrer"`).
- **Zero Backend Forms:** No `<form>`, input fields, Turnstile widget, or API calls.

---

## 12. Minimal Footer (`Footer`)

- **Structure:** Compact bottom band (`border-t: 1px solid var(--border-subtle)`, `py-8`).
- **Desktop/Tablet:** Single horizontal row (`flex justify-between items-center`): Left = `[PLACEHOLDER: Portfolio Owner Full Name]`; Right = quick section links (`About`, `Projects`, `Skills`, `Contact`).
- **Mobile:** Centered stacked layout (`gap-4`), all links `min-height: 44px` tap height. Consistent across all screens (no hardcoded studio copyright, no redundant `Resume` footer link, no back-to-top button per `FR-NAV-004`).

---

## 13. Theme Toggle (`ThemeToggle`)

- **Structure:** Native `<button type="button">` (`44×44px` mobile, `40×40px` desktop, `rounded-full`, `bg: var(--bg-surface)`, `border: 1px solid var(--border-control)`, `var(--shadow-card)`).
- **Iconography & ARIA:** Renders `Moon` (`18px`) in Light Mode (`aria-label="Switch to dark mode"`) and `Sun` (`18px`) in Dark Mode (`aria-label="Switch to light mode"`), plus an `aria-live="polite"` screen-reader announcement on toggle.
- **States:**
  - *Hover:* `border-color: var(--accent-primary)`, `color: var(--accent-primary)`.
  - *Active:* `transform: scale(0.94)`.
  - *Focus-Visible:* `2px solid var(--accent-primary)`, `2px` offset.
