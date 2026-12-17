# Typography System & Scale

**Stage:** Stage 3 — Finalized  
**Direction:** Direction B — Contemporary Digital Studio (*Modern Hybrid*)  
**Font Stack:** `Plus Jakarta Sans` (Display/Headings) · `Inter` (Body/UI) · `JetBrains Mono` (Indices/Technical Labels)  
**Compliance:** `SRS NFR-PERF-004`, `NFR-UX-001`, `DESIGN_REQUIREMENTS.md §2.2`

---

## 1. Font Families & Roles

| Role | Family | Weights Loaded | Fallback Stack | Usage Rules |
| :--- | :--- | :--- | :--- | :--- |
| **Display & Headings** | `Plus Jakarta Sans` | `700` (Bold), `800` (ExtraBold) | `system-ui, -apple-system, sans-serif` | Brand wordmark, Hero `h1`, Section `h2`, Card/Block `h3`, Focus card headings. Never used for body paragraphs. |
| **Body & UI Sans** | `Inter` | `400` (Regular), `500` (Medium), `600` (SemiBold) | `system-ui, -apple-system, sans-serif` | Navigation links, Hero lead, About narrative, Project descriptions, button labels, skill tile labels. |
| **Technical Monospace** | `JetBrains Mono` | `400` (Regular), `500` (Medium) | `ui-monospace, SFMono-Regular, Menlo, monospace` | Section index tags (`01 / ABOUT ME`–`04 / CONTACT`), Hero eyebrow pill, status badges, fallback frame labels, email/metadata captions. |

### Loading & Performance Strategy (`NFR-PERF-004`, `NFR-COMPAT-003`)
- **Recommended Packaging:** Self-hosted via `@fontsource-variable/plus-jakarta-sans` (or `@fontsource/plus-jakarta-sans`), `@fontsource/inter`, and `@fontsource/jetbrains-mono` with `font-display: swap`—eliminating third-party font CDN latency and preventing invisible text (FOIT).
- **Offline / Blocked-Font Fallback:** System fallback stack (`system-ui`, `ui-monospace`) preserves clean hierarchy and layout stability (`CLS <= 0.1`) even when custom fonts fail to load.

---

## 2. Modular Typographic Scale

All heading/lead sizes use fluid `clamp()` scaling calibrated from `320px` mobile up to `1440px` desktop, paired with tightened display line-heights and `text-wrap: balance` / `text-pretty` on headings.

| Level / Token | Element / Role | Size (`320px` Mobile -> `1440px` Desktop) | Weight | Line Height | Letter Spacing | Wrapping & Measure |
| :--- | :--- | :--- | :---: | :---: | :---: | :--- |
| `--type-display` | Hero `<h1>` (Owner Full Name) | `clamp(2rem, 4.2vw + 0.65rem, 3.5rem)` (`32px -> 56px`) | `800` | `1.06` | `-0.03em` | `text-wrap: balance` (`32px` prevents `320px` clipping; `56px` keeps multi-word names compact above fold) |
| `--type-h2` | Section Heading (`<h2>`) | `clamp(1.625rem, 2.2vw + 0.75rem, 2.25rem)` (`26px -> 36px`) | `800` | `1.12` | `-0.025em` | `text-wrap: balance` |
| `--type-h3-featured` | Featured Project Title (`<h3>`) | `clamp(1.375rem, 1.4vw + 0.85rem, 1.75rem)` (`22px -> 28px`) | `700` | `1.20` | `-0.02em` | `text-wrap: balance` |
| `--type-h3` | Standard Card / Sub-block Heading (`<h3>`) | `1.125rem` – `1.25rem` (`18px -> 20px`) | `700` | `1.28` | `-0.015em` | `text-wrap: balance` |
| `--type-lead` | Hero Lead & Contact Lead | `clamp(1.0625rem, 0.7vw + 0.85rem, 1.1875rem)` (`17px -> 19px`) | `400` | `1.60` | `0em` | `max-width: 58ch` |
| `--type-body` | Body Prose, About Bio, Card Descriptions | `1rem` (`16px`) | `400` | `1.65` | `0em` | `max-width: 65ch` |
| `--type-body-sm` | Compact Secondary Details (Edu/Exp subline, Footer) | `0.875rem` (`14px`) | `400`–`500` | `1.50` | `0em` | `text-pretty` |
| `--type-ui` | Nav Links, Buttons, Skill Tile Labels | `0.875rem` (`14px`) | `500`–`600` | `1.35` | `0em` | `whitespace-nowrap` on short buttons; wraps gracefully on placeholder skill tiles |
| `--type-mono` | Section Index (`01 / ABOUT ME`), Eyebrow, Status Badge | `0.75rem` (`12px`) | `500` | `1.40` | `+0.03em` | Uppercase only on short mono section indices (`01 / ABOUT ME`–`04 / CONTACT`); sentence/title case on badges |
| `--type-mono-xs` | Tech Stack Badges, Fallback Frame Caption | `0.75rem` (`12px`) | `500` | `1.35` | `+0.01em` | `font-variant-numeric: tabular-nums` where numbers appear |

---

## 3. Canonical Section Headings & Monospace Restraint

1. **Consistent Canonical Section Headings (Locked Across All Viewports):**
   - `01 / ABOUT ME` -> `<h2>About Me</h2>`
   - `02 / SELECTED WORK` -> `<h2>Selected Projects</h2>`
   - `03 / CAPABILITIES` -> `<h2>Technical Skills</h2>`
   - `04 / CONTACT` -> `<h2>Get in Touch</h2>`
2. **Restrained Monospace Usage:** `JetBrains Mono` is strictly reserved for section indices (`01 / ABOUT ME`–`04 / CONTACT`), the Hero focus eyebrow (`Software Engineering · Backend · Full-Stack · AI`), status/stack badges, missing-image fallback captions (`NO PREVIEW · ...`), and `Current Focus` / email labels. Never set multi-line body prose or project descriptions in monospace.
3. **Readable Line Measure (`<= 65ch`):** Hero intro (`<= 58ch`), About Me narrative (`<= 65ch`), and Contact lead (`<= 55ch`) enforce explicit `max-w` bounds (`NFR-UX-001`).
4. **Typographic Hygiene (`web-design-guidelines`):**
   - Use proper ellipsis `…` (`&hellip;`) rather than `...` in UI copy.
   - Use `font-variant-numeric: tabular-nums` on `2027` and `01`–`04` indices.
   - Keep code/brand tokens (`HiLCoE`, `iCog Labs`, `C#`, `.NET`, `PostgreSQL`) intact with `whitespace-nowrap` so line breaks never split `C#` or `.NET` across lines.
