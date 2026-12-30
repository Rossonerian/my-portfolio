import type { Project } from "./types";

export const projects = [
  {
    slug: "agent-office",
    title: "Agent Office (office_mode)",
    tagline:
      "Pixel-art native desktop studio and terminal TUI for monitoring and steering AI coding agents.",
    description:
      "Live office floorplan for Claude Code, Antigravity, OpenCode, Codex, and Ollama sessions with permission approvals, swarm desks, and zero telemetry.",
    stack: ["Rust", "egui / eframe", "Terminal Graphics", "Homebrew"],
    links: {
      live: "https://github.com/Rossonerian/agent-office/releases/latest",
      github: "https://github.com/Rossonerian/agent-office",
    },
    visibility: "public",
    status: "active",
    license: "MIT",
    role: "Author & Maintainer",
    contribution:
      "Designed and implemented the pure-Rust session observer, state engine, native egui desktop studio, multi-protocol terminal renderer, and Homebrew distribution.",
    image: "/screenshots/agent-office-modern.webp",
    imageAlt:
      "Agent Office desktop floorplan showing coding agents at desk pods with live status bubbles",
    screenshots: [
      {
        src: "/screenshots/agent-office-modern.webp",
        alt: "Agent Office desktop studio running the Modern theme",
        caption: "Native egui desktop studio (Modern theme)",
      },
      {
        src: "/screenshots/agent-office-cyberpunk.webp",
        alt: "Agent Office desktop studio running the Cyberpunk theme",
        caption: "Themeable office floorplan (Cyberpunk theme)",
      },
    ],
    featured: true,
    featuredRank: 1,
    currentlyBuilding: true,
    repoFullName: "Rossonerian/agent-office",
    highlights: [
      "Latest release v2.1.3 (26 Dec 2026), packaged for macOS, Linux and Windows",
      "Dual interface: native desktop GUI (office-desktop via eframe/egui) and terminal TUI (Kitty Graphics, Sixel/iTerm2, 24-bit half-blocks, and --text)",
      "Real-time desk pod and intern-desk mapping for Claude Code sessions, agy/agy-route calls, Antigravity Swarm Teams, OpenCode, and Codex",
      "Interactive Boss Inbox, permission approve/deny triage, persisted whiteboard checklist, and local Unix socket IPC with zero telemetry",
      "Distributed cross-platform via Homebrew tap (brew install Rossonerian/tap/office_mode), Scoop, and Cargo",
    ],
    overview:
      "Agent Office turns concurrent AI coding agent sessions into a readable spatial floorplan so engineers can inspect typing, reading, waiting, and blocked states at a glance without juggling raw terminal tabs.",
    problem:
      "Running multiple coding agents and subagent swarms in parallel makes it difficult to tell which worker is blocked on a permission prompt, stalled, or finished.",
    approach:
      "Built a local-first, pure-Rust observer and dual-target renderer watching session hook events over a local socket and rendering both a native egui desktop window and an adaptive terminal TUI.",
    docs: {
      architectureSteps: [
        {
          title: "Hook & Socket Ingestion",
          detail:
            "Lightweight office-hook binary captures Claude Code, Antigravity, and OpenCode lifecycle events and streams them locally over a Unix domain socket.",
        },
        {
          title: "Session & Floorplan State Engine",
          detail:
            "Maps active sessions and swarm workers onto desk pods, derives pose/queue states, and persists whiteboard tasks and Boss Inbox reports.",
        },
        {
          title: "Dual Renderer (egui / Terminal)",
          detail:
            "Renders the native office-desktop canvas or terminal frames using Kitty Graphics, Sixel, 24-bit half-blocks, or accessible --text fallback.",
        },
        {
          title: "Interactive Triage & Customization",
          detail:
            "Supports in-app permission approvals, ⌘K command palette, theme packs, custom sprite imports, and reduced-motion/ASCII modes.",
        },
      ],
      decisions: [
        {
          title: "Native Rust (eframe/egui) over Electron",
          rationale:
            "Keeps memory and CPU footprint minimal when running persistently alongside heavy IDEs and multiple language servers.",
        },
        {
          title: "Graceful terminal capability fallback",
          rationale:
            "Detects Kitty Graphics and Sixel for crisp pixel sprites while falling back cleanly to 24-bit half-blocks or plain text.",
        },
        {
          title: "Strictly local IPC with zero network telemetry",
          rationale:
            "Agent transcripts and tool invocations stay on the developer's machine using local socket transport and atomic config writes.",
        },
      ],
      quickstart: [
        "brew install Rossonerian/tap/office_mode",
        "office setup",
        "office desktop --demo",
      ],
      roadmap: [
        "Continued theme pack refinements and additional agent adapter coverage",
        "Cross-platform packaging polish across macOS, Linux, and Windows",
      ],
    },
  },
  {
    slug: "pearl",
    title: "Pearl",
    tagline:
      "Local-first native macOS personal AI assistant built in compiled Swift for Apple Silicon.",
    description:
      "Floating notch pill HUD with push-to-talk voice, local personal memory, reversible file operations, and MCP tool integration—without Electron or telemetry.",
    stack: ["Swift", "AppKit", "SQLite", "MCP"],
    links: {
      live: null,
      github: null,
    },
    visibility: "proprietary",
    status: "active",
    redactionNote:
      "Pearl's source repository, internal routing policies, and provider implementations are currently private and intentionally withheld.",
    role: "Author & Systems Engineer",
    contribution:
      "Engineered the native Swift AppKit notch HUD, push-to-talk audio pipeline, deterministic command router, local SQLite memory store, and MCP stdio integration.",
    image: null,
    featured: true,
    featuredRank: 2,
    currentlyBuilding: true,
    repoFullName: null,
    highlights: [
      "Compiled Swift talking directly to AppKit, CoreAudio, EventKit, and SQLite rather than wrapping a browser runtime",
      "Floating HUD positioned beneath the macOS display notch with push-to-talk voice and multi-turn anaphora resolution",
      "Permissioned filesystem operations backed by security-scoped bookmarks and reversible Finder Trash moves",
      "Zero background LLM daemons, zero TCP listeners, and zero outbound telemetry",
    ],
    overview:
      "Pearl is a local-first native macOS assistant designed for Apple Silicon, focused on low idle resource usage, inspectable on-disk state, and direct OS integration.",
    problem:
      "Desktop AI assistants commonly ship as memory-heavy Electron wrappers with persistent background daemons and opaque cloud telemetry.",
    approach:
      "Built directly in compiled Swift with a deterministic tier for local system controls, on-device parameter extraction where available, and explicit user confirmation before sensitive actions. Internal implementation details are withheld.",
    docs: {
      roadmap: [
        "Continued hardening of local sandboxing and MCP tool ergonomics",
        "Refining voice latency and notch HUD interaction polish",
      ],
    },
  },
  {
    slug: "karmi",
    title: "Karmi",
    tagline: "Privacy-scoped AI assistant for mobile and web, in beta.",
    description:
      "An AI assistant with clear daily limits, built with a small team as an Android and iOS app with a web companion.",
    stack: ["Python", "FastAPI", "Flutter", "Dart"],
    links: {
      live: null,
      github: null,
    },
    visibility: "proprietary",
    status: "active",
    redactionNote:
      "Karmi is team work in progress. Its architecture, data handling and model setup are intentionally withheld.",
    role: "Co-Builder & Release/UI Contributor",
    contribution:
      "Built the app's visual theme across mobile and web, checked releases on real devices, and worked on privacy scrubbing.",
    image: null,
    featured: true,
    featuredRank: 3,
    currentlyBuilding: true,
    repoFullName: null,
    highlights: [
      "Android and iOS beta with a matching web companion",
      "Clear daily usage limits, enforced on the server",
      "Personal details scrubbed as a design requirement, not an afterthought",
    ],
    overview:
      "Karmi is a beta AI assistant built around bounded daily use and careful handling of personal data.",
    problem:
      "Many consumer AI assistants give people little say over usage limits or how their data is handled.",
    approach:
      "The team keeps sensitive work on the server and the apps thin. Internal implementation details are withheld.",
  },
  {
    slug: "paisaproof",
    title: "PaisaProof",
    tagline:
      "Indian retail investor literacy and deterministic financial claim verification platform.",
    description:
      "Separates verbatim-grounded LLM claim extraction from deterministic NSE/BSE market scoring, pairing Brier-calibrated learning levels (L1–L4) with EN/Hinglish guardrails.",
    stack: ["Next.js", "TypeScript", "Python", "FastAPI", "PostgreSQL"],
    links: {
      live: "https://paisaproof.vercel.app",
      github: "https://github.com/Rossonerian/AADHA_PS",
    },
    visibility: "public",
    status: "shipped",
    role: "Full-Stack & AI Engineer",
    contribution:
      "Architected the Next.js frontend, FastAPI verification endpoints, verbatim-grounding extraction boundary, deterministic red-flag engine, and EN/Hinglish output guardrails.",
    image: null,
    featured: true,
    featuredRank: 4,
    currentlyBuilding: false,
    repoFullName: "Rossonerian/AADHA_PS",
    highlights: [
      "Strict separation of concerns: LLM performs verbatim-grounded claim extraction only and never generates verdicts or numerical ratings",
      "Server-enforced L1–L4 literacy progression built on confidence-calibrated quizzes and historical market scenarios",
      "Deterministic red-flag and source track-record scoring against split-adjusted NSE/BSE market data",
      "Output guardrail layer blocking buy/sell/hold advice across both English and Hinglish responses",
    ],
    overview:
      "PaisaProof is an educational retail investor literacy and financial claim verification platform built to help learners evaluate social-media stock tips without exposing them to hallucinated AI advice.",
    problem:
      "Retail investors routinely encounter unverified stock tips online, while naive LLM wrappers risk fabricating financial ratings or issuing restricted investment advice.",
    approach:
      "Restricted the language model strictly to structured claim extraction grounded in verbatim source excerpts, while running all red-flag checks and historical outcome scoring deterministically against market data.",
    docs: {
      architectureSteps: [
        {
          title: "Next.js App Router Frontend",
          detail:
            "Delivers onboarding calibration quizzes, L1–L4 learning modules, and claim inspection views backed by Recharts visualizations.",
        },
        {
          title: "Verbatim Claim Extraction",
          detail:
            "FastAPI extraction layer parses pasted tips into structured symbols, direction, targets, and deadlines—sending ungrounded claims to manual review.",
        },
        {
          title: "Deterministic Scoring & Cron",
          detail:
            "Evaluates logged claims deterministically against split-adjusted NSE/BSE prices, surveillance lists, and fixed red-flag rules.",
        },
        {
          title: "EN / Hinglish Guardrail Layer",
          detail:
            "Validates every generated explanation through core.guardrails.check_output() so educational framing is always preserved.",
        },
      ],
      decisions: [
        {
          title: "LLM for extraction only, never verdicts",
          rationale:
            "Eliminates hallucinated numerical ratings and ensures every verification score is reproducible from market data and fixed rules.",
        },
        {
          title: "Explicit real vs. synthetic data origin tagging",
          rationale:
            "Every record carries a data_origin flag surfaced in the UI so learners always know when they are inspecting historical vs. synthetic drills.",
        },
      ],
    },
  },
  {
    slug: "glassmail",
    title: "GlassMail",
    tagline:
      "Local-first Android Gmail client with IMAP IDLE, Android Keystore, and tracker-blocking reader.",
    description:
      "Privacy-first mobile email client caching threads locally in Room, isolating credentials in Android Keystore, and sanitizing HTML emails without analytics or remote proxies.",
    stack: ["Kotlin", "Android", "Room / SQLite", "IMAP / SMTP"],
    links: {
      live: null,
      github: "https://github.com/Rossonerian/GlassMail",
    },
    visibility: "public",
    status: "active",
    license: "Apache-2.0",
    role: "Author",
    contribution:
      "Built the Kotlin Android app, TLS IMAP/IDLE and SMTP transport layer, Android Keystore credential vault, Room offline cache, and hardened HTML WebView reader.",
    image: "/screenshots/glassmail-primary.webp",
    imageAlt:
      "GlassMail Android inbox showing threaded messages on a translucent dark surface",
    screenshots: [
      {
        src: "/screenshots/glassmail-primary.webp",
        alt: "GlassMail primary inbox view on Android",
        caption: "Primary threaded inbox (Android Kotlin app)",
      },
      {
        src: "/screenshots/glassmail-reader.webp",
        alt: "GlassMail promotions category list on Android",
        caption: "Category filtering and message list ergonomics",
      },
    ],
    featured: true,
    featuredRank: 5,
    currentlyBuilding: true,
    repoFullName: "Rossonerian/GlassMail",
    highlights: [
      "Direct IMAP over TLS + IDLE push notifications with WorkManager 15-minute sync fallback and SMTP STARTTLS",
      "Android Keystore credential isolation with zeroing of sensitive byte/char arrays and zero remote mail proxying",
      "Restricted HTML WebView disabling JavaScript, remote images, and file/content access while stripping tracking pixels",
      "Offline full-text search via Room cache, configurable swipe actions, and undo-send window",
    ],
    overview:
      "GlassMail is a local-first Android email client for Gmail engineered around direct provider transport, strict on-device credential protection, and zero third-party telemetry.",
    problem:
      "Modern mobile email clients frequently route mail through intermediary servers, embed analytics SDKs, or render unsafe HTML with tracking pixels.",
    approach:
      "Connects directly to Gmail over TLS 1.2/1.3 with RFC 2818 hostname verification, persists mailbox state locally in Room, and locks down HTML rendering inside a hardened WebView.",
    docs: {
      architectureSteps: [
        {
          title: "Android Keystore Credential Vault",
          detail:
            "Encrypts and holds account secrets on-device using Android Keystore with concurrency locking and explicit array zeroing.",
        },
        {
          title: "IMAP IDLE & WorkManager Sync",
          detail:
            "Maintains push mailbox updates over TLS with UIDVALIDITY guards and a resilient 15-minute WorkManager fallback.",
        },
        {
          title: "Room Local Cache & Hardened WebView",
          detail:
            "Supports offline search and attachment caching while rendering sanitized HTML with JS, network loads, and tracking pixels blocked.",
        },
      ],
      decisions: [
        {
          title: "Direct IMAP/SMTP over a cloud sync proxy",
          rationale:
            "Removes intermediary server infrastructure so mail and credentials never leave the device except directly to the mail provider.",
        },
        {
          title: "Restricted WebView with strict CSP",
          rationale:
            "Blocks remote image beacons, subframes, and zero-click redirects while allowing explicit user-tapped links to open externally.",
        },
      ],
      quickstart: ["./gradlew :app:assembleDebug"],
    },
  },
  {
    slug: "pebble",
    title: "Pebble",
    tagline:
      "Offline-first Markdown daily and card notes for web, desktop and mobile (working title).",
    description:
      "A notes app that keeps working without a connection or an account, built from one shared codebase. Currently an unsigned v0 build.",
    stack: ["TypeScript", "React", "Yjs", "Tauri", "Capacitor", "Rust"],
    links: {
      live: null,
      github: "https://github.com/Rossonerian/cross_platform_notesapp",
    },
    visibility: "public",
    status: "active",
    license: "MIT",
    role: "Author",
    contribution:
      "Designed and built the shared notes core, the interface, the desktop and mobile shells, and optional device sync.",
    image: null,
    featured: false,
    currentlyBuilding: true,
    repoFullName: "Rossonerian/cross_platform_notesapp",
    highlights: [
      "Notes stay on the device and work offline, with no account needed",
      "One shared app for web, Tauri desktop and Capacitor mobile",
      "Optional encrypted sync, still being hardened before a first release",
    ],
    overview:
      "Pebble is an offline-first notes app for daily pages and loose cards. It is an unsigned v0 under a working title.",
    problem:
      "Many notes apps need an account or a connection before they are useful, and behave differently on each device.",
    approach:
      "Notes live on the device first and merge through Yjs when sync is turned on. Thin desktop and mobile shells wrap the same React app.",
    docs: {
      architectureSteps: [
        {
          title: "Shared core and interface",
          detail:
            "TypeScript packages hold the note model, themes and React interface used on every platform.",
        },
        {
          title: "On-device storage",
          detail:
            "IndexedDB on web and desktop, SQLite on mobile.",
        },
        {
          title: "Desktop and mobile shells",
          detail:
            "Tauri v2 for desktop and Capacitor for Android and iOS, including widgets and share targets.",
        },
        {
          title: "Optional sync",
          detail:
            "Yjs updates merge between devices through a small sync API. Notes work fully without it.",
        },
      ],
      decisions: [
        {
          title: "Offline first, sync optional",
          rationale:
            "The app must be useful with no server, so sync is an addition and never a requirement.",
        },
        {
          title: "One interface, thin shells",
          rationale:
            "Sharing the interface keeps behaviour the same across platforms and keeps native code small.",
        },
      ],
    },
  },
  {
    slug: "munshiji",
    title: "Munshiji",
    tagline:
      "Local-first Rust GitHub workstation combining a TUI, native desktop GUI, and scriptable CLI.",
    description:
      "Local-first repository and GitHub control plane in Rust with offline caching, non-blocking workspace scans, risk-gated operations, and native gh/git auth.",
    stack: ["Rust", "Ratatui", "egui / eframe", "SQLite", "Clap"],
    links: {
      live: null,
      github: null,
    },
    visibility: "proprietary",
    status: "active",
    redactionNote:
      "Munshiji's source repository, internal data schema, and operation-engine implementation are private and intentionally withheld.",
    role: "Author",
    contribution:
      "Designed and built the Rust application end to end: local inventory cache, terminal UI, native desktop GUI, CLI, and the risk-gated git/gh execution flow.",
    image: null,
    featured: false,
    currentlyBuilding: true,
    repoFullName: null,
    highlights: [
      "Three interfaces over one core: Ratatui terminal UI, native egui desktop GUI, and a scriptable Clap CLI",
      "Models remote repositories separately from local checkouts and worktrees",
      "Passive tiered scanning tuned for low-RAM machines",
      "Risk-tiered confirmations for state-changing actions with zero stored credentials",
    ],
    overview:
      "Munshiji is a local-first Rust workstation for developers managing many local clones, worktrees, and GitHub remotes from one place.",
    problem:
      "Developers juggling many local clones, worktrees, and GitHub remotes lack fast offline inventory visibility and safe, auditable bulk git/gh actions.",
    approach:
      "Delegates authentication to the native git and gh CLIs, caches repository state locally for instant offline startup, and gates state-changing commands behind previews and audit logs. Internal implementation details are withheld.",
  },
  {
    slug: "parakh",
    title: "Parakh (ModelLab)",
    tagline:
      "Offline-first Python model evaluation laboratory and signed policy-bundle verifier.",
    description:
      "Reproducible LLM evaluation CLI and Textual TUI with a 60-case synthetic seed bank, reward/router optimization loop, and Ed25519-signed shadow bundles.",
    stack: ["Python", "SQLite", "Textual", "Pytest", "Ruff"],
    links: {
      live: null,
      github: "https://github.com/Ruud-en-Blauw/Parakh",
    },
    visibility: "public",
    status: "active",
    role: "Lead Author",
    contribution:
      "Built the model_lab evaluation pipeline, benchmark seed bank, optimization lane, and specification architecture.",
    image: null,
    featured: false,
    currentlyBuilding: true,
    repoFullName: "Ruud-en-Blauw/Parakh",
    highlights: [
      "Frozen 60-case seed bank split 36 train / 12 calibration / 12 sealed holdout",
      "Fail-closed verify gate checking regressions, dirty Git state, and explicit cost/latency ceilings",
      "Ed25519-signed read-only shadow bundle export for a companion app",
      "Interactive Textual TUI alongside an argparse CLI",
    ],
    overview:
      "Parakh is an offline-first evaluation lab for comparing LLM routing policies against reproducible baselines before anything reaches production.",
    problem:
      "Comparing LLM routing policies without reproducible baselines or fail-closed verification risks promoting unmeasured regressions to production.",
    approach:
      "An offline SQLite evaluation lab with a frozen seed bank, deterministic fake-provider simulation, and Ed25519-signed candidate artifacts verified before promotion.",
    docs: {
      architectureSteps: [
        {
          title: "Seed Bank & Telemetry Ingestion",
          detail:
            "Loads the frozen synthetic seed bank and run telemetry into a local SQLite store.",
        },
        {
          title: "Reward & Router Offline Training",
          detail:
            "Optimizes reward and routing candidates against train and calibration splits only.",
        },
        {
          title: "Fail-Closed Verification Gate",
          detail:
            "Rejects candidates on holdout regressions, dirty Git state, or cost/latency ceiling breaches.",
        },
        {
          title: "Ed25519-Signed Shadow Bundle Export",
          detail:
            "Publishes verified policies as signed, read-only bundles for shadow evaluation downstream.",
        },
      ],
      decisions: [
        {
          title: "Fail-closed offline verification over live auto-promotion",
          rationale:
            "A candidate must pass explicit gates before it can influence any downstream system.",
        },
        {
          title: "Simulated baselines kept separate from paid runs",
          rationale:
            "Synthetic runs are labelled SIMULATED and paid pilot runs require an explicit --allow-paid flag.",
        },
      ],
    },
  },
  {
    slug: "pandav-1",
    title: "BriefReady (Pandav-1)",
    tagline:
      "Turns raw client requests into evidence-backed project briefs with quote verification.",
    description:
      "Next.js workspace extracting requirements against verbatim source quotes, running one-question-at-a-time interviews, and exporting team lanes and agent hand-offs.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Zod", "Vercel"],
    links: {
      live: "https://briefready-eta-cyan.vercel.app",
      github: "https://github.com/Ruud-en-Blauw/Pandav-1",
    },
    visibility: "public",
    status: "shipped",
    role: "Product & Full-Stack Lead",
    contribution:
      "Top contributor on a team of four: authored the v2 source-of-truth spec, rules-only Advisor Buddy, Buddy chat API and UI, token estimator, team capacity scheduler, and pre-launch break-test fixes.",
    image: null,
    featured: false,
    currentlyBuilding: false,
    repoFullName: "Ruud-en-Blauw/Pandav-1",
    highlights: [
      "Every Confirmed requirement must match a verbatim substring of the source request",
      "One-question-at-a-time clarification interview with a client question queue",
      "Team capacity scheduler with PLAN.md, BRIEF.md, and CONTEXT.md exports",
      "Offline mock-provider mode and local-only browser persistence",
    ],
    overview:
      "BriefReady is a hackathon-built workspace that converts messy client requests into project briefs where every confirmed point is traceable to the original text.",
    problem:
      "Raw client requests contain ambiguities that AI brief generators often mask by inventing unverified requirements.",
    approach:
      "AI extracts candidate points while pure TypeScript code verifies citations against the source, computes clarity scores, and gates exports, with Zod schemas at every boundary.",
    docs: {
      architectureSteps: [
        {
          title: "Workspace UI & Reducer Store",
          detail:
            "React workspace holds request, interview, and brief state in a single reducer persisted to localStorage.",
        },
        {
          title: "Verification & Ranking Engine",
          detail:
            "Pure TypeScript checks quote provenance and computes clarity scores independently of the model.",
        },
        {
          title: "Versioned AI Provider Routes",
          detail:
            "Next.js routes call the configured provider or an offline mock fixture through Zod-validated contracts.",
        },
        {
          title: "Export & Handoff Generator",
          detail:
            "Produces brief, plan, and context documents plus team lanes and agent hand-offs.",
        },
      ],
      decisions: [
        {
          title: "Code owns verification, AI only extracts",
          rationale:
            "Quote checks and scoring are deterministic so a model cannot promote an invented requirement to Confirmed.",
        },
        {
          title: "Local-only persistence",
          rationale:
            "Workspace state stays in browser localStorage with no server-side logging of request text.",
        },
      ],
    },
  },
  {
    slug: "field-yield",
    title: "FieldYield",
    tagline:
      "Full-stack football-asset trading platform with FastAPI, PostgreSQL, Supabase Auth, and React.",
    description:
      "React/Vite SPA and FastAPI trading backend supporting authenticated wallets, idempotent SQL market orders, Active/Reserve squad management, and strict price-freshness checks.",
    stack: ["React", "TypeScript", "Vite", "Python", "FastAPI", "PostgreSQL", "Supabase"],
    links: {
      live: null,
      github: "https://github.com/Ruud-en-Blauw/FieldYield",
    },
    visibility: "public",
    status: "shipped",
    role: "Lead Full-Stack Engineer",
    contribution:
      "Built the React/Vite frontend, V1 production integration, Alembic migration authority, CORS/auth fixes, and production architecture docs.",
    image: null,
    featured: false,
    currentlyBuilding: false,
    repoFullName: "Ruud-en-Blauw/FieldYield",
    highlights: [
      "Payload-bound idempotency keys return HTTP 409 on payload mismatch, with ordered PostgreSQL account locks",
      "Server-derived Active (25) / Reserve (15) squad state and price-freshness enforcement",
      "External market-engine credentials stay server-only behind a strict browser-to-API boundary",
    ],
    overview:
      "FieldYield is a full-stack trading platform for football assets, built so balances, holdings, and orders stay consistent under concurrent requests.",
    problem:
      "Trading prototypes often rely on seeded demo state or non-atomic order writes that break balance, holding, and idempotency invariants under concurrent requests.",
    approach:
      "An empty-state-clean React/Vite SPA over a FastAPI backend with Alembic-managed PostgreSQL, Supabase Auth verification, Redis rate limits, and payload-bound idempotency keys.",
    docs: {
      architectureSteps: [
        {
          title: "React/Vite SPA & Supabase Session",
          detail:
            "Browser client signs in with Supabase and calls only the FastAPI backend.",
        },
        {
          title: "FastAPI API & Token Verification",
          detail:
            "Verifies Supabase tokens and validates order payloads before touching the ledger.",
        },
        {
          title: "PostgreSQL Ledger & Alembic Migrations",
          detail:
            "Applies orders atomically with ordered account locks; Alembic is the only schema authority.",
        },
        {
          title: "Redis Rate Limits & Optional Market Engine",
          detail:
            "Throttles requests and keeps the external market-engine adapter disabled by default.",
        },
      ],
      decisions: [
        {
          title: "Local SQL ledger as source of truth",
          rationale:
            "The external market-engine contract stays disabled so balances never depend on a third-party service.",
        },
        {
          title: "Alembic over runtime auto-create",
          rationale:
            "Schema changes are explicit, reviewable migrations rather than implicit table creation at startup.",
        },
      ],
    },
  },
  {
    slug: "lclock",
    title: "Expressive Clock (Lclock)",
    tagline: "Liquid Glass and Material You fusion clock application for Android.",
    description:
      "Native Kotlin and Jetpack Compose clock app blending expressive translucent surface depth with Material You dynamic color.",
    stack: ["Kotlin", "Jetpack Compose", "Material 3"],
    links: {
      live: null,
      github: "https://github.com/Rossonerian/Lclock",
    },
    visibility: "public",
    status: "active",
    role: "Author",
    contribution:
      "Implemented native Jetpack Compose surface components, Material You dynamic color integration, and Gradle Android build configuration.",
    image: null,
    featured: false,
    currentlyBuilding: true,
    repoFullName: "Rossonerian/Lclock",
    highlights: [
      "Built natively in Kotlin with Jetpack Compose and Material You",
      "Explores layered translucent surface rendering paired with Android dynamic theming",
    ],
    overview:
      "Expressive Clock (Lclock) is an Android clock application built with Kotlin and Jetpack Compose pairing Material You color adaptation with custom translucent surface craft.",
    problem:
      "Default utility clock apps rarely explore expressive surface depth alongside Material You dynamic palettes.",
    approach:
      "Built a clean Gradle/Compose architecture extending open-source Material Clock foundations with custom surface shaders and layering.",
    docs: {
      architectureSteps: [
        {
          title: "Jetpack Compose Surface System",
          detail:
            "Combines Material You dynamic color tokens with layered translucent surface rendering.",
        },
        {
          title: "Gradle Native Android Build",
          detail:
            "Standard Android Studio / Gradle wrapper build targeting modern Android devices.",
        },
      ],
    },
  },
  {
    slug: "hydropulse",
    title: "DHARA (HydroPulse)",
    tagline:
      "Municipal hydraulic digital twin for subterranean water leak localization.",
    description:
      "Built for Lakshya 2026 @ SJBIT: models a 130-node Kengeri ward EPANET network using US EPA WNTR and 5 sentinel sensors with zero new field grids.",
    stack: ["Python", "JavaScript", "Vercel"],
    links: {
      live: "https://hydropulse-iota.vercel.app",
      github: "https://github.com/Rossonerian/hydropulse",
    },
    visibility: "public",
    status: "shipped",
    role: "Builder",
    contribution:
      "Built the EPANET/WNTR network modeling pipeline, sensor placement selection, two-stage leak triangulation flow, and web dashboard.",
    image: null,
    featured: false,
    currentlyBuilding: false,
    repoFullName: "Rossonerian/hydropulse",
    highlights: [
      "Models Kengeri ward's 130-node EPANET hydraulic network from OSM street topology",
      "Selects 5 sentinel sensors via betweenness centrality and hop separation",
      "Two-stage triangulation (cosine screening -> EPA WNTR physics re-simulation) + valve isolation cut-set",
    ],
    overview:
      "DHARA (HydroPulse) is a municipal hydraulic digital twin created for Lakshya 2026 at SJBIT to pinpoint subterranean water leaks using 5 sentinel pressure sensors.",
    problem:
      "Buried water mains lose significant Non-Revenue Water unseen beneath streets before surface symptoms appear.",
    approach:
      "Paired pressure-driven demand and Torricelli orifice burst simulation in US EPA WNTR with two-stage candidate screening and graph-theoretic valve isolation.",
    docs: {
      architectureSteps: [
        {
          title: "OSM Topology -> EPANET Network",
          detail: "Builds a 130-node hydraulic model for Bengaluru's Kengeri ward.",
        },
        {
          title: "Sentinel Placement",
          detail:
            "Selects 5 high-signal junction sensors via betweenness centrality and hop separation.",
        },
        {
          title: "Two-Stage Triangulation",
          detail:
            "Scale-invariant cosine screening narrows to top candidates, verified by EPA WNTR re-simulation.",
        },
        {
          title: "Valve Isolation Cut-Set",
          detail:
            "Computes minimal supply-disruption valve closures and estimates loss in L/min.",
        },
      ],
    },
  },
  {
    slug: "verity",
    title: "VERITY (BET_Catcher)",
    tagline:
      "Merchant behavioural intelligence and drift detection with counterfactual explanations.",
    description:
      "Prepared for IBM Z Datathon 2026: detects merchant payment drift against own-baseline and peer context with human-in-the-loop review on synthetic data.",
    stack: ["Python", "FastAPI", "React", "TypeScript", "SQLite", "Vercel"],
    links: {
      live: "https://bet-catcher.vercel.app",
      github: "https://github.com/Rossonerian/BET_Catcher",
    },
    visibility: "public",
    status: "shipped",
    role: "Builder",
    contribution:
      "Implemented the synthetic SQLite seeder, FastAPI drift-scoring and counterfactual explanation endpoints, and React analyst review console.",
    image: null,
    featured: false,
    currentlyBuilding: false,
    repoFullName: "Rossonerian/BET_Catcher",
    highlights: [
      "Own-baseline drift and peer-context scoring designed to avoid penalizing legitimate businesses",
      "Evidence-grounded counterfactual explanations and merchant change declarations",
      "Full-stack FastAPI + React + SQLite deployment on Vercel with synthetic data reset",
    ],
    overview:
      "VERITY is a merchant behavioural intelligence prototype prepared for the IBM Z Datathon 2026, surfacing interpretable payment-activity drift without black-box penalties.",
    problem:
      "Static fraud thresholds frequently flag legitimate seasonal or expanding merchants without explaining why.",
    approach:
      "Combined own-baseline behavioural models with peer context, counterfactual explanations, and a graduated human-in-the-loop review queue.",
    docs: {
      architectureSteps: [
        {
          title: "Synthetic SQLite Seeder",
          detail:
            "Initializes reproducible merchant baselines and transaction histories with one-click demo reset.",
        },
        {
          title: "FastAPI Scoring & Counterfactuals",
          detail:
            "Computes drift signals, peer comparisons, and evidence-grounded explanations.",
        },
        {
          title: "React Review Console",
          detail:
            "Enables analysts to inspect merchant declarations and graduated review actions.",
        },
      ],
      quickstart: ["scripts/run_demo.sh"],
    },
  },
  {
    slug: "axiom",
    title: "Axiom",
    tagline:
      "Full-stack web platform with custom auth infrastructure and animated UI.",
    description:
      "Production web platform configured with custom DNS, Google OAuth, and responsive React interface states.",
    stack: ["Next.js", "React", "TypeScript", "Vercel"],
    links: {
      live: "https://axiom4.online",
      github: null,
    },
    visibility: "proprietary",
    status: "shipped",
    redactionNote:
      "Source repository and internal authentication/animation infrastructure for Axiom are private and withheld.",
    role: "Full-Stack Engineer",
    contribution:
      "Built the Next.js / TypeScript frontend, Clerk/OAuth onboarding flow, and production Vercel + DNS deployment.",
    image: null,
    featured: false,
    currentlyBuilding: false,
    repoFullName: null,
    highlights: [
      "Production deployment on Vercel configured with custom DNS (axiom4.online)",
      "Seamless Google OAuth onboarding and session continuity",
      "Responsive React interface with custom animated states",
    ],
    overview:
      "Axiom is a full-stack web platform deployed at axiom4.online, pairing production authentication UX with custom animated interface states.",
    problem:
      "Web platforms often bolt on generic auth screens and static layouts that break visual continuity on sign-in and onboarding.",
    approach:
      "Built a cohesive Next.js / TypeScript web experience with custom DNS and integrated OAuth flows.",
  },
] as const satisfies readonly Project[];

/** Every entry here is visible. Hidden work is never written to this file. */
export const publicProjects: readonly Project[] = projects;

export const selectedWorkProjects: readonly Project[] = [...publicProjects]
  .filter((project) => project.featuredRank !== undefined)
  .sort((a, b) => (a.featuredRank ?? 99) - (b.featuredRank ?? 99));

export const secondaryProjects: readonly Project[] = publicProjects.filter(
  (project) => project.featuredRank === undefined,
);

export function getPublicProjectBySlug(slug: string | undefined): Project | undefined {
  if (!slug) return undefined;
  return publicProjects.find((project) => project.slug === slug);
}
