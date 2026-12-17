# DESIGN.md — Editorial Engineering Portfolio (V2)

## 1. Design Philosophy & Principles

1. **Evidence Before Decoration:** Every project claim links to verifiable code, live deployments, or actual screenshots. Zero synthetic KPI counters, zero unverified metrics.
2. **Quiet Hierarchy Over Card Chrome:** Warm stone/paper surfaces, 1px hairline borders, generous whitespace, and crisp Geist / Geist Mono typography carry structure without glowing borders, spotlit cards, or blur reveals.
3. **One Authoritative Registry:** `src/data/projects.ts` is the single source of truth for Selected Work ordering, Currently Building flags, case-study copy, and visibility filtering.
4. **Strict Visibility Boundaries:** `public` renders full architecture and links; `proprietary` renders approved high-level problem/role/approach with an explicit redaction notice; `private` is excluded from all public listings, search, and sitemap by default.
5. **Tactile Restraint:** Interactive controls use custom ease-out curves (`--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`), subtle `:active` press scale (`0.97`), pointer-only hover gating (`@media (hover: hover) and (pointer: fine)`), and full `prefers-reduced-motion` support.

## 2. Layout & Spatial Architecture

- **Centered Editorial Column:** `max-w-3xl` (768px) with `px-5 sm:px-6 md:px-8` horizontal padding and generous vertical rhythm (`py-12 md:py-16`), separated by subtle 1px hairline dividers.
- **Minimal Sticky Header (`h-14`):** Left monogram (`HB` -> `/`); right links (`Work`, `About`, `Writing`, `Contact`) + `⌘K` Command Palette + `ThemeToggle` + compact mobile drawer (`< sm`).
- **Homepage Flow:** Hero -> Selected Work (5 curated flagship case studies) -> Currently Building -> About -> Technical Focus (grouped static grid) -> Experience & Achievements -> Writing (published articles only) -> Contact -> Footer.
- **Case Studies (`/projects/:slug`):** Continuous single-column editorial reading layout with metadata strip, 16:10 screenshot or architectural frame, Problem, Role & Contribution, Technical Approach, System Architecture (or Redaction Notice for `proprietary`), Key Engineering Decisions, Quickstart, and Prev/Next navigation.

## 3. 3-Tier Color & Token System (`src/index.css`)

- **Light (`:root`):**
  - `--background`: `#FAF8F5` (warm paper neutral)
  - `--surface`: `#FFFFFF`
  - `--surface-subtle`: `#F2EFE9`
  - `--foreground`: `#18181B` (deep charcoal ink)
  - `--muted-foreground`: `#57534E`
  - `--border`: `#E5E0D8` / `--border-strong`: `#CFC8BC`
  - `--accent-primary`: `#9A3412` (restrained burnt copper, WCAG AA >= 7:1 on `#FAF8F5`)
  - `--accent-status`: `#15803D`
- **Dark (`.dark`):**
  - `--background`: `#111110` (deep warm charcoal)
  - `--surface`: `#181715`
  - `--surface-subtle`: `#22211E`
  - `--foreground`: `#F5F3EE`
  - `--muted-foreground`: `#A8A29E`
  - `--border`: `#2B2926` / `--border-strong`: `#3E3B36`
  - `--accent-primary`: `#FB923C` (warm copper, WCAG AA >= 8.5:1 on `#111110`)
  - `--accent-status`: `#4ADE80`

## 4. Typography

- **Primary Sans (`--font-sans`):** Geist Variable (`-0.02em` heading tracking, crisp 15px body reading scale, line length < 75 characters).
- **Monospace (`--font-mono`):** Geist Mono Variable (`tabular-nums` for dates, read times, quickstart commands, and stack tags).
- No tracked ALL-CAPS eyebrows above every heading, no middle-dot-joined meta strings, no single italic words inside roman headings.

## 5. Strict Anti-Slop Guardrails

- No glowing borders, spotlight cursor cards, particle canvases, blur-reveal text, rainbow text highlights, or glassmorphism blobs.
- No skill proficiency percentages or decorative KPI counters.
- No `transition: all`, no `overflow-x: hidden` (use `overflow-x: clip`), no invented numbers or testimonials.
