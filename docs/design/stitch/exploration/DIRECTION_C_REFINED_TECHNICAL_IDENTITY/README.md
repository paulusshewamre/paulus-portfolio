# Direction C — Refined Technical Identity

**Stitch Project:** `Portfolio — Direction C: Refined Technical Identity` (`projects/3585945219480014091`)  
**Design System:** `Direction C — Refined Technical Identity (Modern Hybrid)` (`assets/16083076536979480118`)  
**Primary References:** Ref 2 (*EX8 Software Engineering Interface*) + Ref 1 (*Notion Portfolio Tile Discipline*)

---

## 1. Generated Artifacts

| Variant | Device | Theme | Stitch Screen ID | Screenshot | HTML Export |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Desktop Dark | Desktop (`2560px` @2x) | Carbon Technical Obsidian | `d923ff644b464895afad7e9775e079ec` | [desktop-dark.png](./screenshots/desktop-dark.png) | [desktop-dark.html](./exports/desktop-dark.html) |
| Desktop Light | Desktop (`2560px` @2x) | Blueprint Daylight | `76aff3990c524224b8ab74096981559c` | [desktop-light.png](./screenshots/desktop-light.png) | [desktop-light.html](./exports/desktop-light.html) |
| Mobile Dark | Mobile (`780px` @2x / `390px`) | Carbon Technical Obsidian | `a6b483ab2d344be08d44bca051a5b808` | [mobile-dark.png](./screenshots/mobile-dark.png) | [mobile-dark.html](./exports/mobile-dark.html) |
| Mobile Light | Mobile (`780px` @2x / `390px`) | Blueprint Daylight | `6a186efdeb7e424dab0aa71bdcaac216` | [mobile-light.png](./screenshots/mobile-light.png) | [mobile-light.html](./exports/mobile-light.html) |

---

## 2. Visual System & Reference Translation

- **Color Polarity:**
  - *Carbon Technical Obsidian (Dark):* `#090A0F` obsidian canvas, `#11131B` elevated surface, `#171A24` nested schematic frames, `#232634` / `#2F3447` dotted & hairline architectural rules, `#F4F5F8` / `#A1A7B8` ink, `#3B82F6` / `#60A5FA` precision cobalt, `#2DD4BF` technical teal.
  - *Blueprint Daylight (Light):* `#F8FAFC` blueprint paper canvas, `#FFFFFF` cards, `#F1F5F9` wireframe inset frames, `#E2E8F0` / `#CBD5E1` architectural rules, `#0B0D14` / `#475569` ink, `#1D4ED8` cobalt, `#0D9488` teal.
- **Typography:** `Plus Jakarta Sans` (`700/800`) sharp readable headings (avoiding Ref 2's literal 8-bit bitmap font), `Inter` body, and `JetBrains Mono` as a structural backbone (`01 // HERO` – `05 // CONTACT`, `PROFILE // SPEC`, `CREDENTIALS // TIMELINE`, `NO_PREVIEW_ASSET // WIREFRAME_FALLBACK`).
- **Reference Adoption:**
  - Ref 2's dotted/hairline architectural grid dividers, monospace index rails, structured key-value spec blocks (`INSTITUTION`, `GRADUATION`, `EXPERIENCE`), sharp `4px–8px` radii, `↗` directional cues, and balanced 3-zone Footer.
  - Ref 1's clean dark surface stepping and `2`-column Contact action tiles.

---

## 3. Observed Strengths, Weaknesses & Content Accuracy Note

- **Strengths:** Unmistakably engineering-native aesthetic; crisp monospace key-value `About Me` credentials card; distinctive wireframe schematic fallback frames (`BLUEPRINT // VECTOR_INDEX`, `BLUEPRINT // LEDGER_SYS`); sharpest 3-zone Footer.
- **Weaknesses & Content Accuracy Notes:**
  1. **5-Project Grid Asymmetry:** Like Direction A, the 5th project leaves an empty half-row on Desktop unless a featured span is adopted.
  2. **Cramped 5-Column Skills Row on Desktop:** Placing all 5 skill categories in 5 narrow columns creates tight wrapping (`[PLACEHOLDER: Verified Skills]` wraps across 2 lines).
  3. **Mobile Content & Image Drift (Inspection Finding):** Stitch's Mobile Light/Dark generations invented unverified details (`B.Sc. Computer Science - Class of 2027`, `AI & Software Engineering Intern`, `PRODUCTION` / `AI / ML` / `FINTECH` tags, `Node.js`, `FastAPI`, `Prisma`, `MongoDB`, `C++`, `GraphQL`, `Docker`, `CI/CD`) and omitted the preview screenshots on Projects 1, 3, and 5. All unverified fill must be disregarded.
  4. **Polarizing Aesthetic:** Very developer-centric; slightly colder than Direction B for non-technical recruiters (`P1`).
