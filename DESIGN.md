DESIGN.md — Minimal Editorial Developer Portfolio

1. Design Philosophy & Visual Direction

• Reference Benchmark: Minimal, editorial full-stack developer portfolio modeled on charanmunur.in (CharanMunur/Portfolio, MIT-licensed architecture).
• Core Aesthetic: High-signal, typography-led editorial engineering site. Restraint over spectacle. Every visual element must earn its space by communicating craft, code quality, or shipped work.
• Visual Personality: Quiet confidence—monochrome neutral surfaces, sharp 1px structural borders, crisp sans + mono pairing, restrained micro-interactions, and generous whitespace.
• Theme Support: First-class Light and Dark modes via next-themes (default: system or dark with zero flash of unstyled theme).

2. Layout & Spatial Architecture

• Reading Column (Single Centered Editorial Container):
  • Max width: max-w-3xl (768px) for core narrative sections (Hero, Technologies, Projects, Open Source / Achievements, Blogs, Uses, GitHub Activity, Quote, Footer).
  • Horizontal padding: px-5 sm:px-6 md:px-8.
  • Section vertical cadence: py-14 md:py-20, separated by subtle 1px borders or generous negative space—never alternating full-bleed colored bands.
• Navigation Bar:
  • Sticky translucent top bar (backdrop-blur-md bg-background/80 border-b border-border/50).
  • Left: Minimal wordmark or monogram linking to /.
  • Right: 4 concise route links (Projects, Builds or Open Source, Blogs, Uses) + Theme Toggle button + compact mobile menu drawer on < sm.
  • Height: h-14 (56px). Zero search clutter or oversized logos.
• Grid Discipline:
  • Featured Projects on /: 1-column editorial stack or 2-column responsive grid (grid-cols-1 md:grid-cols-2 gap-4).
  • Project Case Study (/projects/:slug): Single editorial column (max-w-3xl) with wide media frame, metadata strip (Role, Stack, Timeline, Live/GitHub links), and Markdown-structured write-up.
  • Uses (/uses): Grouped 2-column or structured editorial list by category (Hardware, Editor & OS, AI & CLI Stack, Dev & Creative Tools).

3. Color System (Semantic Tokens — Tailwind CSS v4 + shadcn/ui Neutral)

Use neutral zinc/charcoal tokens. Accent color is reserved strictly for interactive states, live status dots, and GitHub heatmap intensity—never for decorative backgrounds.

Light Mode (:root)
• --background: #FAFAFA (warm off-white canvas)
• --surface: #FFFFFF (cards, elevated containers)
• --surface-subtle: #F4F4F5 (badges, pill tags, marquee tracks)
• --foreground: #09090B (primary headings & high-contrast text)
• --muted-foreground: #52525B (secondary copy, dates, metadata)
• --border: #E4E4E7 (1px hairline dividers & card borders)
• --accent-status: #16A34A (subtle emerald dot for availability / live indicator)

Dark Mode (.dark)
• --background: #09090B (deep charcoal-black, not harsh #000000 everywhere)
• --surface: #111113 (subtle card elevation)
• --surface-subtle: #18181B (chips, code pills, hover fills)
• --foreground: #FAFAFA (crisp off-white primary text)
• --muted-foreground: #A1A1AA (secondary copy, timestamps)
• --border: #27272A (1px structural hairlines)
• --accent-status: #22C55E (live/active indicator)

4. Typography System

• Primary Sans (UI & Headings): Inter or Geist (font-sans, crisp geometric-neo-grotesk with optical sizing and -0.02em heading tracking).
• Monospace (Labels, Metadata, Stack Tags, Counters, Dates): JetBrains Mono or Geist Mono (font-mono, tabular-nums for all numbers, PR counts, timestamps, and visitor rank).
• Optional Editorial Accent (Quotes / Subtle Italic Emphasis): Instrument Serif (italic, used sparingly—at most Hero accent phrase and closing Quote).
• Proportional Responsive Scale:
  • Hero Name / H1: text-2xl sm:text-3xl font-semibold tracking-tight
  • Hero Role / Animated Subtitle: text-sm sm:text-base font-mono text-muted-foreground
  • Section Heading (H2): text-lg sm:text-xl font-semibold tracking-tight
  • Card Title (H3): text-base font-medium tracking-tight
  • Body Copy: text-sm sm:text-[15px] leading-relaxed text-muted-foreground
  • Micro Labels / Badges: text-xs font-mono

5. Section-by-Section Blueprint (/)

• Hero:
  • Compact avatar/monogram (optional) + Name + subtle animated role label (e.g., cycling clean text fade without jarring typewriter cursor bounce).
  • 2–3 line crisp positioning statement highlighting what you build and your exact stack (inline subtle tech badges or muted icons allowed—keep readable).
  • Two action buttons: Primary solid Get in Touch (links to /contact or mailto) and Secondary outline Resume (opens PDF / viewer).
• Technologies (Marquee / Structured Rows):
  • 3 clean horizontal marquee rows (pause on hover, edge-fade mask with mask-image: linear-gradient) grouped by:
    • Row 1: Frontend & Mobile
    • Row 2: Backend, AI & Systems
    • Row 3: Infra, Linux & Tooling
  • Each item: compact monochrome/subtle icon + text pill (border border-border/60 bg-surface-subtle/50 rounded-md px-3 py-1.5 text-xs).
• Featured Projects:
  • Show top 4–6 shipped projects; link to /projects ("View all Projects ->").
  • Each card: Clean 16:10 preview visual (or clean typographic fallback frame if screenshot missing), Title, 2-line outcome-first description, max 4 tech tags, and crisp Live + GitHub icon links + click-through to /projects/:slug.
  • Zero fake star ratings or vague "passion project" fluff.
• Open Source / Engineering Highlights Timeline:
  • Editorial vertical list with repository/organization mark, 1-line summary, concise impact pills (e.g., Top 6 Hackathon, Live Production, PRs / Leadership), linking to /opensource or /highlights.
• Writing / Blogs Preview:
  • Clean list of 2–3 technical notes with date (font-mono), read time, title, 1-line excerpt, and topic pills; links to /blogs/:slug Markdown reader.
• Uses Preview:
  • Compact teaser card summarizing daily driver hardware, OS, editor, and AI workflow; links to full /uses page.
• GitHub Activity Graph:
  • Interactive contribution grid (api/github.ts or static build-time fallback if token absent) with month labels, Radix tooltip popovers showing date + commit count, and expandable top-repositories strip.
• Closing Quote & Footer:
  • Single understated quote block + minimal footer (Designed & Built by [Name], social icon links, optional privacy-preserving visitor counter via api/visitors.ts + Supabase or cleanly toggleable off if no DB env vars are configured).

6. Motion & Interaction Rules (Framer Motion + Lenis)

• Smooth Scroll: Lenis smooth scrolling on desktop; automatically disabled when prefers-reduced-motion: reduce is active.
• Reveal Discipline: Subtle upward fade (opacity: 0 -> 1, y: 10 -> 0, duration 0.35s, ease [0.22, 1, 0.36, 1]), triggered once: true.
• Hover Micro-Interactions: 150ms–200ms border brightening (hover:border-foreground/25) and subtle arrow nudge (translate-x-0.5). No exaggerated scale-105 card jumps or bouncy springs.
• Performance Guardrails: All animations strictly on transform and opacity. Zero full-screen preloaders, zero custom cursor hijacking, zero WebGL canvas overhead.

7. Strict Anti-Slop Constraints

• NO glowing purple/cyan/pink gradients, neon borders, or glassmorphism blobs.
• NO skill percentage bars, radial gauges, or "90% React" progress meters.
• NO "Hi, I'm a passionate full-stack developer!" cliché openers.
• NO hardcoded personal data inside JSX components—100% of content MUST live in strongly typed files under src/data/*.ts.
• NO layout shift on theme toggle or font load.
• NO broken mobile views: every card, marquee, and contribution graph must remain legible and horizontally safe at 375px width.
