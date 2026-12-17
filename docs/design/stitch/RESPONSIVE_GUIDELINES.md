# Responsive Layout & Spacing Guidelines

**Stage:** Stage 3 — Finalized & Verified  
**Direction:** Direction B — Contemporary Digital Studio (*Modern Hybrid*)  
**Methodology:** Mobile-first CSS (`min-width` breakpoints), `4px`/`8px` spacing scale, zero horizontal overflow (`scrollWidth <= innerWidth` across `320px–1440px+`).  
**Compliance:** `SRS NFR-COMPAT-002`, `NFR-UX-005`, `DESIGN_REQUIREMENTS.md §3`

---

## 1. Breakpoints, Grids & Container System

| Breakpoint Tier | Target Viewports Verified | Tailwind Prefix | Grid Columns | Gutter | Side Padding | Container Max-Width |
| :--- | :--- | :--- | :---: | :---: | :---: | :--- |
| **Mobile (Base)** | `320px` & `390px` (`< 768px`) | *(default)* | `4` cols / `1`-col stack | `16px` (`gap-4`) | `16px` at `320px` / `20px` at `375px+` (`px-4 min-[375px]:px-5`) | `100%` |
| **Tablet** | `768px` & `834px` (`768px–1023px`) | `md:` | `8` cols / `2`-col grids | `20px` (`gap-5`) | `32px` (`px-8`) | `100%` (bounded `max-w-6xl`) |
| **Desktop** | `1024px` & `1440px` (`>= 1024px`) | `lg:` / `xl:` | `12` cols | `24px–28px` (`gap-6 lg:gap-7`) | `32px–40px` (`px-8 lg:px-10`) | `1152px` (`max-w-6xl`) |

---

## 2. Spacing Scale & Section Rhythm

- **Base Rhythm (`4px`/`8px`):** `4, 8, 12, 16, 20, 24, 32, 48, 64, 80, 112px`.
- **Vertical Section Padding:**
  - **Hero:** `pt-10 pb-14` (`40px / 56px`) on Mobile -> `md:pt-16 md:pb-20` on Tablet -> `lg:pt-20 lg:pb-24` (`80px / 96px`) on Desktop. Bounded cleanly so H1, lead, and primary CTAs render **above the fold** on `320×568`, `390×844`, `834×1194`, and `1440×900`.
  - **Content Sections (`About`, `Projects`, `Skills`, `Contact`):** `py-14` (`56px`) on Mobile -> `md:py-20` (`80px`) on Tablet -> `lg:py-24` (`96px`) on Desktop.
- **Card Internal Padding:**
  - Mobile: `20px` (`p-5`).
  - Tablet/Desktop: `24px–32px` (`sm:p-6 lg:p-8` on Featured & Contact panels).
- **Sticky Header Clearance:** Every `<section id="...">` includes `scroll-margin-top: 84px` (`scroll-mt-21`) so anchor jumps never tuck headings behind the `64px` sticky Navbar.

---

## 3. Section-by-Section Responsive Adaptation

| Section | Mobile (`320px` & `390px`) | Tablet (`768px` & `834px`) | Desktop (`1024px` & `1440px`) |
| :--- | :--- | :--- | :--- |
| **Navbar** | Single row (`60px`): `[PLACEHOLDER: Brand]` (`nowrap`) + `ThemeToggle` (`44×44px`) + `Menu` (`44×44px`). **No secondary horizontal pill strip.** Opens `MobileDrawer`. | Single row (`64px`): Brand + inline `About / Projects / Skills / Contact` + optional `Resume` + `ThemeToggle`. | Single row (`64px`): Centered anchor links + optional `Resume` pill + `ThemeToggle`. |
| **1. Hero** | `1`-col vertical stack: Eyebrow -> H1 (`32px–36px`) -> Lead -> full-width Primary & Secondary CTAs (`48px`) -> wrapped `>= 44px` pill links (`GitHub ↗`, `LinkedIn ↗`, `Download Resume`) -> compact `Current Focus` card. | `1`-col stack with wrapped `>= 44px` pill links and full-width compact `Current Focus` strip below links (fits comfortably above the fold at `768px` & `834px`). | Asymmetric `12`-col split (`lg:col-span-7` Hero copy/actions + `lg:col-span-5` elevated `Current Focus` card). |
| **2. About Me** | `1`-col stack: Narrative (`<= 65ch`) above elevated Education (`HiLCoE 2027`) & Experience (`iCog Labs`) card. | `2`-col split (`md:grid-cols-12`: `6 + 6`) with matched vertical alignment. | `2`-col split (`lg:grid-cols-12`: `6 + 6`) with balanced narrative & background card. |
| **3. Projects (5-Card Layout)** | `1`-col vertical stack (`gap-6`) of all 5 cards. Quiet `44px` pill action links (`GitHub ↗`, `Live Demo ↗`). | **Featured #1 horizontal split card** (`md:col-span-2`, `6+6` split) on top + **`2 × 2` grid** (`grid-cols-2`, `gap-5`) for Projects #2–#5 (`~342px` card width at `768px`). | **Featured #1 horizontal split card** (`lg:col-span-2`, `6+6` split) on top + **`2 × 2` grid** (`grid-cols-2`, `gap-7`) for Projects #2–#5 (`~460px` card width at `1024px`, `~520px` at `1440px`). |
| **4. Skills** | `1`-col stack of 5 category cards; inside each card, `flex-wrap` `icon + label` skill tiles (`min-height: 44px`) so zero labels truncate at `320px`. | `2`-col grid (`md:grid-cols-2`) of 5 category cards; Card #5 (`Tools & Platforms`) spans `md:col-span-2` cleanly; `flex-wrap` internal tiles. | `6`-col bento grid (`lg:grid-cols-6`): top 3 cards `lg:col-span-2` each, bottom 2 cards `lg:col-span-3` each; `flex-wrap` internal tiles avoid cramping at `1024px`. |
| **5. Contact** | Elevated card (`p-5`): stacked full-width `Send Email`, optional `Copy Email`, and stacked `GitHub ↗` / `LinkedIn ↗` cards (`>= 64px` height). | `2`-col split (`md:grid-cols-12`: `7 + 5`) inside elevated Contact card. | `2`-col split (`lg:grid-cols-12`: `7 + 5`) with `Send Email` + optional `Copy Email` left, stacked `GitHub ↗` + `LinkedIn ↗` cards right. |
| **Footer** | Centered vertical stack (`gap-4`), all links `>= 44px` tap height. | Single horizontal row (`justify-between`). | Single horizontal row (`justify-between`). |

---

## 4. Breakpoint Stress-Check & Five-Project Edge-Case Rules

1. **Narrow Mobile (`320px`):**
   - `px-4` (`288px` inner width), `32px` Hero H1, `flex-wrap` skill tiles, `min-w-0` on every flex/grid child, and `14px` truncated brand in `MobileDrawer` (`min(84vw, 320px)` = `268.8px` at `320px` viewport) guarantee **zero horizontal overflow**, zero clipped text, and comfortable `44×44px` tap targets.
2. **Configurable Featured Project (`FR-PROJECT-002`):**
   - When 1 project sets `featured: true` (default 5-project seed), Project 1 spans full width (`col-span-full`) and the remaining 4 form a symmetrical `2 × 2` grid on Tablet & Desktop (`0` orphan cells).
   - If `featured` is omitted on all projects, the grid falls back cleanly to `md:grid-cols-2` with equal-height cards (`h-full flex flex-col` + `mt-auto` footer).

---

## 5. Touch & Safe-Area Rules (`NFR-UX-005`)

1. **Minimum `44×44px` Hit Areas:** Navbar Menu toggle, mobile `ThemeToggle`, `MobileDrawer` Close button, drawer nav links (`48px`), Hero CTAs (`48px`), Hero pill links (`GitHub ↗`, `LinkedIn ↗`, `Download Resume`), Project `GitHub ↗`/`Live Demo ↗` links, Contact links, and Footer mobile links.
2. **Hover Isolation (`@media (hover: hover) and (pointer: fine)`):** Card lift (`translateY(-3px)`) and image zoom (`scale(1.03)`) activate **only** on true pointer hover devices—touch screens receive crisp `:active` press feedback without sticky hover states.
3. **Viewport & Input Hygiene:** Never disable pinch-zoom (`user-scalable=no` prohibited); apply `touch-action: manipulation` on buttons/links; include `env(safe-area-inset-*)` padding in `MobileDrawer`.
