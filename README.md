# Personal Developer Portfolio SPA

Single-page developer portfolio built with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS v4**, **Motion (`motion/react`)**, and **Lucide React**, implementing the finalized **Direction B — Contemporary Digital Studio** design system ([docs/design/stitch/FINAL_DESIGN_REVIEW.md](./docs/design/stitch/FINAL_DESIGN_REVIEW.md)).

## Project Structure

```text
portfolio/
├── docs/
│   ├── design/stitch/          # Design system, tokens, guidelines, and Stitch screens
│   ├── requirements/           # Authoritative SRS, Product Decisions, Architecture
│   └── skills/                 # Project skill inventory & readiness audit
├── public/
│   ├── _headers                # Static hosting security headers
│   ├── favicon.svg             # Brand favicon
│   ├── robots.txt              # Crawler directives
│   └── sitemap.xml             # Canonical single-URL sitemap
├── index.html                  # Document shell, SEO/OG metadata, zero-FOUC theme script
├── src/
│   ├── config/theme.ts         # Centralized theme storage key & OQ-008 fallback config
│   ├── hooks/useTheme.ts       # Theme state, localStorage & prefers-color-scheme sync
│   ├── types/portfolio.ts      # Strict TypeScript data interfaces
│   ├── data/
│   │   ├── profile.ts          # Identity, narrative, HiLCoE & iCog Labs, contact, resume
│   │   ├── projects.ts         # 5 configurable projects rendered in natural array order
│   │   └── skills.ts           # 5 categorized skill groups (zero percentage bars)
│   ├── components/
│   │   ├── layout/             # Navbar, MobileDrawer, ThemeToggle, Footer
│   │   ├── motion/             # Reveal, StaggerItem (LazyMotion + reduced-motion safe)
│   │   └── ui/                 # SectionHeading, ProjectCard, StatusBadge, ProjectPreviewFallback, SkillBadge, SocialIcon
│   ├── sections/               # Hero, About, Projects, Skills, Contact
│   ├── styles/index.css        # Tailwind v4 @theme & Light/Dark semantic CSS variables
│   ├── test/                   # Vitest + React Testing Library setup & tests
│   ├── App.tsx                 # Single-page composition
│   └── main.tsx                # Root mount + @fontsource fonts + MotionConfig/LazyMotion
└── vite.config.ts
```

## Configuring Portfolio Content

All personal, academic, project, and skill data is isolated under `src/data/`:

1. **Profile, Bio, Education & Contact (`src/data/profile.ts`):**
   - Replace `[PLACEHOLDER: ...]` strings (`fullName`, `brandMark`, `heroIntro`, `availability`, `about`, `education`, `experienceHighlights`).
   - Set `email.address` and `email.verified = true` to activate the primary `mailto:` `"Send Email"` button.
   - Set `features.copyEmail = true` if you choose to enable the optional `"Copy Email"` button (`FR-CONTACT-006`, disabled by default).
   - Add verified `href` URLs inside `profile.socials` to activate external `GitHub` / `LinkedIn` links.
   - Place a PDF résumé under `public/resume/` and set `profile.resume.enabled = true` to expose résumé CTAs (`FR-RESUME-001`–`003`).
2. **Adding or Updating Projects (`src/data/projects.ts`):**
   - Projects render in natural array order.
   - Set `featured: true` on at most one entry to render the full-width horizontal split card above the `2 × 2` desktop/tablet grid.
   - Optional fields (`status?: 'completed' | 'ongoing' | 'experimental'`, `image?: { src, alt }`, `repoUrl`, `demoUrl`) degrade cleanly when omitted—cards without `image` render a `16:10` dashed architectural fallback frame.
3. **Updating Skills (`src/data/skills.ts`):**
   - Edit items under the five categories (`Programming Languages`, `Frameworks & Libraries`, `Databases`, `AI & Core Technologies`, `Tools & Platforms`).

## Theme System & `OQ-008` Fallback

- Two intentional themes are defined as CSS custom properties in `src/styles/index.css`: **Warm Studio Daylight** (`:root`) and **Obsidian Studio** (`.dark`).
- An inline script in `index.html` applies the active theme class before first paint to prevent FOUC, checking `localStorage.getItem('theme')` first and OS `prefers-color-scheme` second.
- **Temporary Default Fallback (`OQ-008`):** When neither storage nor OS preference specifies a mode, `DEFAULT_THEME_FALLBACK` in `src/config/theme.ts` (mirrored in `index.html`) defaults temporarily to `'dark'` pending final owner confirmation.

## Running Locally, Testing & Building

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Type-check, lint, and run tests
npm run typecheck
npm run lint
npm test

# Build production static bundle (dist/) and preview locally
npm run build
npm run preview
```

## Outstanding Owner Decisions

Before production launch (`NFR-SEO-005`), resolve `OQ-001` through `OQ-008` in [docs/requirements/PRODUCT_DECISIONS.md](./docs/requirements/PRODUCT_DECISIONS.md) (identity/headline, verified email & social URLs, iCog Labs details, HiLCoE degree/start year, final 5 seed project details & featured choice, résumé PDF availability, hosting/domain canonical URLs, and default theme fallback).
