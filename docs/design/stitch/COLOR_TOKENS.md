# Color Tokens & Dual-Theme Specification

**Stage:** Stage 3 — Finalized & Verified  
**Direction:** Direction B — Contemporary Digital Studio (*Modern Hybrid*)  
**Themes:** *Warm Studio Daylight* (Light) & *Obsidian Studio* (Dark)  
**Compliance Target:** WCAG 2.1 Level AA (`>= 4.5:1` normal text, `>= 3.0:1` large text, UI icons & interactive control boundaries)  
**Tailwind Target:** Tailwind CSS v4 (`@import "tailwindcss"`, `@theme`, `@custom-variant dark`)

---

## 1. Anchor Palette & Verified Refinements

Direction B's core anchor palette is preserved verbatim:
- **Light Canvas (`--bg-canvas`):** `#F8F7F4` | **Light Cards (`--bg-surface`):** `#FFFFFF` | **Light Inset (`--bg-surface-subtle`):** `#EFECE6`
- **Dark Canvas (`--bg-canvas`):** `#0B0E11` | **Dark Cards (`--bg-surface`):** `#13181E` | **Dark Inset (`--bg-surface-subtle`):** `#1A2129`
- **Primary Accent (Botanical Teal):** `#0F766E` (Light) / `#2DD4BF` (Dark)
- **Secondary Accent (Cobalt):** `#1D4ED8` (Light) / `#60A5FA` (Dark)

### Stage 2/3 Accessibility Refinements — Mathematically Verified & Retained

| Token | Original Stage 1 | Final Verified Value | Verified Contrast & Rationale |
| :--- | :---: | :---: | :--- |
| `--text-muted` *(Light)* | `#647270` | **`#576361`** | `#647270` scored `4.26:1` on `#EFECE6` (fail AA). `#576361` achieves **`5.30:1`** on `#EFECE6`, **`5.83:1`** on `#F8F7F4`, and **`6.25:1`** on `#FFFFFF` (all AA Pass). |
| `--status-ongoing-fg` *(Light)* | `#B45309` | **`#92400E`** | `#92400E` achieves **`6.37:1`** on `#FEF3C7` pill bg, **`6.01:1`** on `#EFECE6`, and **`7.09:1`** on `#FFFFFF`. |
| `--border-control` *(Light)* | *(Shared `--border-strong`)* | **`#8A867C`** | Decorative card hairlines (`#E2DFD7`) remain subtle; interactive control outlines (`Secondary CTA`, `Hero pills`, `Copy Email`, `ThemeToggle`, `Dashed fallback`) achieve **`3.39:1`** on `#F8F7F4`, **`3.63:1`** on `#FFFFFF`, and **`3.08:1`** on `#EFECE6` (`>= 3.0:1` WCAG 1.4.11 Pass). |
| `--border-control` *(Dark)* | *(Shared `--border-strong`)* | **`#5E7187`** | Decorative card borders (`#242D38` / `#374556`) remain un-darkened; interactive control outlines and Dark dashed fallback frames achieve **`3.86:1`** on `#0B0E11`, **`3.56:1`** on `#13181E`, and **`3.24:1`** on `#1A2129` (`>= 3.0:1` WCAG 1.4.11 Pass). |
| `--accent-primary-fg` *(Dark)* | *(Not separated)* | **`#081C1A`** | Filled `#2DD4BF` CTAs cannot use white text (`~1.9:1` fail). `#081C1A` achieves **`9.47:1`** on `#2DD4BF` and **`11.92:1`** on `#5EEAD4` hover (AAA Pass). |

> [!NOTE]
> `docs/requirements/DESIGN_REQUIREMENTS.md §2.1` originally listed Cobalt (`#2563EB` / `#3B82F6`) as primary accent and Teal as secondary. Per the locked **Direction B** choice, **Botanical Teal (`#0F766E` / `#2DD4BF`)** is primary and **Cobalt (`#1D4ED8` / `#60A5FA`)** is secondary. `DESIGN_REQUIREMENTS.md` has not been modified; reconciling that token table requires explicit owner approval.

---

## 2. Light Mode Token Table (*Warm Studio Daylight*)

| Semantic Token | Value | Usage | Verified Contrast Ratio(s) |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#F8F7F4` | Page background, `<body />`, Light skill tiles (`color-scheme: light`) | Base layer |
| `--bg-surface` | `#FFFFFF` | Project cards, About card, Skill category cards, Contact panel, `MobileDrawer` | Elevated layer |
| `--bg-surface-subtle` | `#EFECE6` | Tech pills, icon wells, missing-image fallback frames, Hero/Project pill links | Inset layer |
| `--bg-glass` | `rgba(248, 247, 244, 0.86)` | Sticky scrolled header (`backdrop-filter: blur(12px)`) | Semi-opaque canvas |
| `--bg-scrim` | `rgba(18, 26, 25, 0.36)` | `MobileDrawer` modal backdrop | Dimming overlay |
| `--text-primary` | `#121A19` | Headings (`h1`–`h3`), primary labels, brand mark | **`16.51:1`** canvas / **`17.68:1`** surface / **`15.00:1`** subtle |
| `--text-secondary` | `#43504E` | Body prose, project descriptions, nav links | **`7.85:1`** canvas / **`8.41:1`** surface / **`7.14:1`** subtle |
| `--text-muted` | `#576361` | Section mono indices, captions, metadata labels | **`5.83:1`** canvas / **`6.25:1`** surface / **`5.30:1`** subtle |
| `--text-disabled` | `#6E7875` | Disabled UI control labels (WCAG exempt) | `4.26:1` canvas / `3.87:1` subtle |
| `--accent-primary` | `#0F766E` | Primary CTA fill, active/accent icons, focus ring | **`5.11:1`** canvas / **`5.47:1`** surface / **`4.64:1`** subtle |
| `--accent-primary-hover` | `#0D615B` | Primary CTA hover/active fill | **`7.30:1`** with `#FFFFFF` text |
| `--accent-primary-fg` | `#FFFFFF` | Text/icon inside filled primary CTA | **`5.47:1`** on `#0F766E` |
| `--accent-primary-tint` | `#E6F4F1` | Eyebrow pill fill, `Completed` / `Featured` fill, hover tint | **`4.84:1`** with `#0F766E` text |
| `--accent-secondary` | `#1D4ED8` | Optional secondary link highlight / Cobalt accent cue | **`6.26:1`** canvas / **`6.70:1`** surface |
| `--border-subtle` | `#E2DFD7` | Decorative card borders, section dividers, skill tile hairlines | Subtle `1px` framing (non-control) |
| `--border-strong` | `#C5C0B4` | Decorative card hover border, dot-grid mask dots | `1.81:1` on surface (non-control) |
| `--border-control` | `#8A867C` | Outline buttons, Hero/Project pill links, `ThemeToggle`, dashed fallback frame | **`3.39:1`** canvas / **`3.63:1`** surface / **`3.08:1`** subtle |
| `--status-completed-fg` / `-bg` | `#0F766E` / `#E6F4F1` | `Completed` status badge | **`4.84:1`** |
| `--status-ongoing-fg` / `-bg` | `#92400E` / `#FEF3C7` | `Ongoing` status badge | **`6.37:1`** (`6.01:1` on subtle) |
| `--status-experimental-fg` / `-bg` | `#6D28D9` / `#EDE9FE` | `Experimental` status badge | **`5.98:1`** |
| `--status-error` | `#B91C1C` | Error / broken-state indicator (if needed) | **`6.04:1`** canvas / **`6.47:1`** surface |
| `--shadow-card` | `0 6px 24px -6px rgba(18, 26, 25, 0.07)` | Resting card elevation (Level 1 -> 2) | Soft daylight depth |
| `--shadow-card-hover` | `0 16px 36px -12px rgba(18, 26, 25, 0.13)` | Hovered project card elevation (Level 3) | Tactile lift |
| `--hero-glow` | `radial-gradient(circle at 65% 25%, rgba(15, 118, 110, 0.09) 0%, transparent 58%)` | Hero atmospheric backdrop (`aria-hidden="true"`) | Restrained depth |

---

## 3. Dark Mode Token Table (*Obsidian Studio*)

| Semantic Token | Value | Usage | Verified Contrast Ratio(s) |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#0B0E11` | Page background, `<body />` (`color-scheme: dark`) | Avoids pure `#000` halation |
| `--bg-surface` | `#13181E` | Project cards, About card, Skill category cards, Contact panel, `MobileDrawer` | Tonal step +1 |
| `--bg-surface-subtle` | `#1A2129` | Skill tiles, tech pills, icon wells, missing-image fallback frames, Hero/Project pills | Tonal step +2 |
| `--bg-glass` | `rgba(11, 14, 17, 0.82)` | Sticky scrolled header (`backdrop-filter: blur(12px)`) | Semi-opaque obsidian |
| `--bg-scrim` | `rgba(5, 7, 9, 0.64)` | `MobileDrawer` modal backdrop | Dimming overlay |
| `--text-primary` | `#F2F5F7` | Headings (`h1`–`h3`), primary labels, brand mark | **`17.67:1`** canvas / **`16.29:1`** surface / **`14.83:1`** subtle |
| `--text-secondary` | `#A2B0BE` | Body prose, project descriptions, nav links | **`8.75:1`** canvas / **`8.06:1`** surface / **`7.34:1`** subtle |
| `--text-muted` | `#7F8E9D` | Section mono indices, captions, metadata labels | **`5.77:1`** canvas / **`5.32:1`** surface / **`4.84:1`** subtle |
| `--text-disabled` | `#6D7C8B` | Disabled UI control labels (WCAG exempt) | `4.42:1` canvas / `3.71:1` subtle |
| `--accent-primary` | `#2DD4BF` | Primary CTA fill, active icons, focus ring | **`10.40:1`** canvas / **`9.58:1`** surface / **`8.72:1`** subtle |
| `--accent-primary-hover` | `#5EEAD4` | Primary CTA hover/active fill | **`11.92:1`** with `#081C1A` (`13.08:1` on `#0B0E11`) |
| `--accent-primary-fg` | `#081C1A` | Text/icon inside filled `#2DD4BF` primary CTA | **`9.47:1`** on `#2DD4BF` |
| `--accent-primary-tint` | `#102B2A` | Eyebrow badge fill, `Completed` / `Featured` fill, hover tile tint | **`8.05:1`** with `#2DD4BF` text |
| `--accent-secondary` | `#60A5FA` | Secondary link highlight / Cobalt accent cue | **`7.61:1`** canvas / **`7.02:1`** surface |
| `--border-subtle` | `#242D38` | Decorative card borders, section rules, tile hairlines | Subtle tonal separation (non-control) |
| `--border-strong` | `#374556` | Decorative card hover border, dot-grid dots | `1.82:1` on surface (non-control) |
| `--border-control` | `#5E7187` | Outline buttons, Hero/Project pills, `ThemeToggle`, dashed fallback frame | **`3.86:1`** canvas / **`3.56:1`** surface / **`3.24:1`** subtle |
| `--status-completed-fg` / `-bg` | `#2DD4BF` / `#102B2A` | `Completed` status badge | **`8.05:1`** |
| `--status-ongoing-fg` / `-bg` | `#FBBF24` / `#282012` | `Ongoing` status badge | **`9.64:1`** |
| `--status-experimental-fg` / `-bg` | `#A78BFA` / `#211B33` | `Experimental` status badge | **`6.08:1`** |
| `--status-error` | `#F87171` | Error / broken-state indicator (if needed) | **`7.00:1`** canvas / **`6.45:1`** surface |
| `--shadow-card` | `inset 0 1px 0 rgba(255, 255, 255, 0.05), 0 8px 24px -8px rgba(0, 0, 0, 0.45)` | Resting card elevation | Top-edge highlight + subtle depth |
| `--shadow-card-hover` | `inset 0 1px 0 rgba(255, 255, 255, 0.09), 0 18px 40px -15px rgba(0, 0, 0, 0.65)` | Hovered card elevation | Depth without neon glow |
| `--hero-glow` | `radial-gradient(circle at 65% 25%, rgba(45, 212, 191, 0.09) 0%, transparent 58%)` | Hero atmospheric backdrop (`aria-hidden="true"`) | Restrained depth |

---

## 4. Tailwind CSS v4 Token Integration Pattern (`src/styles/index.css`)

Per `tailwind-design-system` and `TECHNICAL_ARCHITECTURE.md`:
- Configure `@custom-variant dark (&:where(.dark, .dark *));` so class-based `.dark` switching works seamlessly with the zero-FOUC `<head>` inline script.
- Declare semantic CSS variables on `:root` (`color-scheme: light`) and `.dark` (`color-scheme: dark`).
- Expose utilities via `@theme inline` (e.g., `--color-canvas: var(--bg-canvas); --color-surface: var(--bg-surface); --color-accent: var(--accent-primary); --color-control: var(--border-control);`) so Tailwind classes stay semantic and free of hardcoded hex duplicates.
- Set `<meta name="theme-color">` for both color schemes (`#F8F7F4` light, `#0B0E11` dark) and sync on manual theme toggle.

---

## 5. Focus Ring & Interactive State Rules

- **Keyboard Focus (`:focus-visible`):** `outline: 2px solid var(--accent-primary); outline-offset: 2px;` on every interactive control (`<a>`, `<button>`). Never use `outline: none` without a visible replacement.
- **Hover vs. Active:**
  - Filled Primary CTA: shifts `--accent-primary` -> `--accent-primary-hover` on `:hover`; applies `transform: scale(0.97)` on `:active`.
  - Outline / Pill Links: border shifts `--border-control` -> `--accent-primary` and background shifts toward `--bg-surface-subtle` / `--accent-primary-tint`.
- **Disabled Controls:** Background `--bg-surface-subtle`, text `--text-disabled`, `border-color: var(--border-subtle)`, `cursor: not-allowed`, `opacity: 0.72` (never applied to active navigation or external links).
