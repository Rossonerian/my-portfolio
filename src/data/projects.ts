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
    tagline:
      "Bounded personal AI assistant platform with web/PWA shell and mobile delivery.",
    description:
      "Cross-platform AI assistant combining a FastAPI/Python backend, PostgreSQL persistence, and multi-provider gateway routing with strict spend and safety boundaries.",
    stack: ["Python", "FastAPI", "PostgreSQL", "TypeScript", "Mobile / PWA"],
    links: {
      live: "https://ai.karmi.app",
      github: null,
    },
    visibility: "proprietary",
    status: "active",
    redactionNote:
      "Karmi's internal model-routing heuristics, evaluation datasets, and production infrastructure configurations are proprietary and withheld.",
    role: "Builder & Systems Engineer",
    contribution:
      "Contributed to backend service architecture, owned-channel web/PWA shell integration, model gateway guardrails, and cross-platform delivery.",
    image: null,
    featured: true,
    featuredRank: 3,
    currentlyBuilding: true,
    repoFullName: "Ruud-en-Blauw/Karmi",
    highlights: [
      "Hosted web/PWA deployment at ai.karmi.app paired with mobile beta client support",
      "Server-side provider gateway keeping API keys isolated with daily request caps and budget enforcement",
      "PostgreSQL persistence and offline evaluation harness separating candidate scoring from live traffic",
    ],
    overview:
      "Karmi is an active AI assistant product live at ai.karmi.app, built around bounded daily workflows, server-enforced safety checks, and unified web/mobile delivery.",
    problem:
      "Everyday AI assistants often leak provider complexity to clients or lack deterministic caps on model spend and permissions.",
    approach:
      "Structured a bounded FastAPI + PostgreSQL backend behind a unified web/PWA and mobile client surface, keeping provider routing and evaluation isolated server-side.",
    docs: {
      roadmap: [
        "Expanding offline evaluation coverage and mobile beta reliability",
        "Refining daily assistant latency across web and mobile shells",
      ],
    },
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
  {
    slug: "rosso-stack",
    title: "ROSSO Stack",
    tagline: "Private multi-agent developer workflow and orchestration harness.",
    description:
      "Personal multi-agent routing and verification harness kept private.",
    stack: ["TypeScript", "Bun", "MCP"],
    links: {
      live: null,
      github: null,
    },
    visibility: "private",
    status: "active",
    redactionNote:
      "ROSSO Stack is private and excluded from public listings.",
    role: "Architect & Maintainer",
    contribution: "Private internal tooling.",
    image: null,
    featured: false,
    currentlyBuilding: false,
    repoFullName: null,
    highlights: [],
  },
] as const satisfies readonly Project[];

export const publicProjects: readonly Project[] = projects.filter(
  (project) => project.visibility !== "private",
);

export const selectedWorkProjects: readonly Project[] = [...publicProjects]
  .filter((project) => project.featuredRank !== undefined)
  .sort((a, b) => (a.featuredRank ?? 99) - (b.featuredRank ?? 99));

export const currentlyBuildingProjects: readonly Project[] =
  publicProjects.filter((project) => Boolean(project.currentlyBuilding));

export const secondaryProjects: readonly Project[] = publicProjects.filter(
  (project) => project.featuredRank === undefined,
);

export function getPublicProjectBySlug(slug: string | undefined): Project | undefined {
  if (!slug) return undefined;
  return publicProjects.find((project) => project.slug === slug);
}
