import type { Project } from "./types";

export const projects = [
  {
    slug: "karmi",
    title: "Karmi",
    tagline: "Daily AI assistant and multi-model orchestration platform.",
    description:
      "Unified cross-platform AI assistant across web (PWA) and mobile with multi-model capabilities and persistent user workflows.",
    stack: ["React Native (Expo)", "TypeScript", "PWA"],
    links: {
      live: "https://ai.karmi.app",
      github: null, // TODO(VERIFY): [VERIFY_PUBLIC_VISIBILITY] Ruud-en-Blauw/Karmi
    },
    visibility: "proprietary",
    status: "active",
    redactionNote:
      "Architecture internals, model-routing heuristics, prompt orchestration, and backend endpoints for Karmi are proprietary and intentionally redacted.",
    role: "Builder & Systems Engineer",
    featured: true,
    highlights: [
      "Unified cross-platform delivery across PWA and mobile",
      "Consistent daily assistant experience designed for low-friction workflows",
      "Active production deployment at ai.karmi.app",
    ],
    overview:
      "Karmi is an active daily AI assistant platform live at ai.karmi.app, focused on delivering a unified, responsive experience across web (PWA) and mobile.",
    problem:
      "Fragmented chat clients and inconsistent mobile-to-desktop experiences slow down everyday AI-assisted work.",
    approach:
      "Designed a unified cross-platform client architecture pairing mobile and web delivery under a consistent interaction model. Internal orchestration details are withheld.",
    docs: {
      roadmap: [
        "Continued polish across mobile and PWA responsiveness",
        "Expanded daily assistant workflows while keeping latency low",
      ],
    },
  },
  {
    slug: "axiom",
    title: "Axiom",
    tagline:
      "Full-stack web platform with custom auth infrastructure and animated UI.",
    description:
      "Production web platform configured with custom DNS, Google OAuth, and bespoke animated avatar interactions.",
    stack: ["Next.js", "React", "TypeScript", "Vercel"],
    links: {
      live: "https://axiom4.online",
      github: null, // TODO(ADD): [ADD_REPO_OR_PRIVATE]
    },
    visibility: "proprietary",
    status: "shipped",
    redactionNote:
      "Source repository and internal authentication/animation infrastructure for Axiom are private and withheld.",
    role: "Full-Stack Engineer",
    featured: true,
    highlights: [
      "Production deployment on Vercel configured with custom DNS (axiom4.online)",
      "Seamless Google OAuth onboarding and session continuity",
      "Bespoke animated avatar interactions in a responsive React UI",
    ],
    overview:
      "Axiom is a full-stack web platform deployed at axiom4.online, pairing production authentication UX with custom animated interface states.",
    problem:
      "Web platforms often bolt on generic auth screens and static layouts that break visual continuity on sign-in and onboarding.",
    approach:
      "Built a cohesive Next.js / TypeScript web experience with custom DNS and integrated OAuth flows.",
  },
  {
    slug: "college-scraper",
    title: "Smart College Content Aggregator",
    tagline:
      "Automated campus notice scraping and categorization dashboard for Sir MVIT.",
    description:
      "Periodically scrapes, parses, and categorizes university announcements from sirmvit.edu into a clean, searchable student interface.",
    stack: [
      "Python",
      "FastAPI",
      "BeautifulSoup4",
      "SQLite",
      "APScheduler",
      "React",
      "Tailwind CSS",
    ],
    links: {
      live: null, // TODO(ADD): [ADD_DEMO_OR_OMIT]
      github: "https://github.com/Rossonerian/college-scraper",
    },
    visibility: "public",
    status: "shipped",
    role: "Author",
    featured: true,
    highlights: [
      "Scheduled scraping and parsing of announcements from sirmvit.edu via APScheduler and BeautifulSoup4",
      "FastAPI backend with SQLite persistence for structured storage",
      "Searchable React and Tailwind CSS dashboard for quick student lookup",
    ],
    overview:
      "Smart College Content Aggregator automates collecting, parsing, and categorizing university announcements from sirmvit.edu into a searchable student dashboard.",
    problem:
      "Official campus notices are scattered across HTML pages and PDFs, making it easy for students to miss time-sensitive updates.",
    approach:
      "Paired an APScheduler + BeautifulSoup4 extraction pipeline in Python/FastAPI and SQLite with a fast, searchable React and Tailwind CSS frontend.",
    docs: {
      architectureSteps: [
        {
          title: "Scheduled Ingestion",
          detail:
            "APScheduler triggers periodic fetches of official notice pages from sirmvit.edu.",
        },
        {
          title: "HTML Parsing & Categorization",
          detail:
            "BeautifulSoup4 extracts titles, dates, links, and categorizes announcements.",
        },
        {
          title: "SQLite Storage & FastAPI",
          detail:
            "Normalized notices persist in SQLite and are served through FastAPI endpoints.",
        },
        {
          title: "Searchable Student UI",
          detail:
            "React + Tailwind CSS frontend provides instant filtering by category and keyword.",
        },
      ],
      decisions: [
        {
          title: "SQLite over a managed Postgres cluster",
          rationale:
            "Campus notice volume is modest and read-heavy, so SQLite keeps deployment single-file and zero-cost.",
        },
        {
          title: "APScheduler in-process polling",
          rationale:
            "Avoids external cron infrastructure while keeping refresh intervals configurable.",
        },
      ],
    },
  },
  {
    slug: "footwear-catalog",
    title: "Offline Android Footwear Catalog App",
    tagline:
      "Native offline Android catalog builder with on-device background removal and WhatsApp export.",
    description:
      "Runs on-device ML segmentation entirely offline so catalog operators can clean product photos and export shareable cards directly to WhatsApp.",
    stack: ["Kotlin", "Jetpack Compose", "Material 3"],
    links: {
      live: null, // TODO(ADD): [ADD_APK_OR_DEMO_OR_OMIT]
      github: null, // TODO(ADD): [ADD_REPO_URL]
    },
    visibility: "proprietary",
    status: "shipped",
    redactionNote:
      "Client catalog workflows, packaging pipelines, and distribution APKs are withheld for commercial privacy.",
    role: "Android Developer",
    featured: true,
    highlights: [
      "100% offline on-device background removal with zero cloud dependency",
      "Native Kotlin and Jetpack Compose UI built with Material 3",
      "Direct export of cleaned catalog cards to WhatsApp for merchant workflows",
    ],
    overview:
      "An offline-first native Android application built with Kotlin and Jetpack Compose that turns raw product photos into clean, WhatsApp-ready footwear catalog cards.",
    problem:
      "Small footwear merchants and catalog operators often work in low-connectivity environments and lack fast tools to remove cluttered backgrounds before sharing photos.",
    approach:
      "Built an offline-capable Material 3 Jetpack Compose experience with one-tap WhatsApp card export.",
  },
  {
    slug: "scrape-buster",
    title: "Scrape Buster",
    tagline: "Hackathon web-scraping defense and analysis tool (Top 6 finish).",
    description:
      "Placed Top 6 at an offline hackathon with a working end-to-end prototype built under time pressure.",
    stack: [], // TODO(VERIFY): [VERIFY_EXACT_STACK] Python, TypeScript
    links: {
      live: null, // TODO(ADD): [ADD_URL_OR_OMIT]
      github: null, // TODO(ADD): [ADD_REPO_URL]
    },
    visibility: "public",
    status: "prototype",
    role: "Hackathon Builder",
    featured: true,
    highlights: [
      "Placed Top 6 at an offline hackathon",
      "Built a working end-to-end web-scraping defense and analysis prototype",
      "Designed, implemented, and demonstrated under strict hackathon time pressure",
    ],
    overview:
      "Scrape Buster is a web-scraping defense and traffic analysis prototype that placed Top 6 at an offline hackathon.",
    problem:
      "Automated scrapers extract site data and strain endpoints without permission, requiring accessible detection and analysis tooling.",
    approach:
      "Built an end-to-end detection and inspection prototype under offline hackathon constraints.",
  },
  {
    slug: "dementia-care-ai",
    title: "AI Cognitive Care Platform",
    tagline:
      "Dual-channel cognitive gaming and scheduled conversational phone call system for elderly care in North-East India.",
    description:
      "Combines accessible mobile cognitive exercises with scheduled voice check-ins designed for low-friction accessibility.",
    stack: ["React Native (Expo)", "FastAPI", "Python"],
    links: {
      live: null, // TODO(ADD): [ADD_URL_OR_OMIT]
      github: null, // TODO(ADD): [ADD_REPO_URL]
    },
    visibility: "public",
    status: "prototype",
    role: "Full-Stack & Mobile Engineer",
    featured: true,
    highlights: [
      "Dual-channel design pairing mobile cognitive games with scheduled voice check-ins",
      "Built for elderly dementia care accessibility in North-East India",
      "Cross-platform React Native (Expo) client backed by Python and FastAPI",
    ],
    overview:
      "A dual-channel cognitive care platform combining React Native (Expo) exercises with scheduled conversational phone check-ins for elderly dementia care in North-East India.",
    problem:
      "Elderly patients and families often struggle with complex app-only interfaces, creating barriers to consistent cognitive engagement.",
    approach:
      "Paired low-friction mobile cognitive exercises in React Native (Expo) with a FastAPI/Python backend coordinating scheduled conversational voice calls.",
  },
  {
    slug: "agent-office",
    title: "office_mode (agent-office)",
    tagline:
      "Pixel-art native desktop app and terminal TUI for monitoring and steering AI coding agents.",
    description:
      "Live floorplan for Claude Code and Antigravity sessions with Boss Inbox reports, permission approvals, swarm intern desks, and whiteboard sync.",
    stack: ["Rust", "egui / eframe", "Homebrew"],
    links: {
      live: "https://github.com/Rossonerian/agent-office/releases/latest",
      github: "https://github.com/Rossonerian/agent-office",
    },
    visibility: "public",
    status: "active",
    license: "MIT",
    role: "Author",
    featured: false,
    highlights: [
      "Dual interface: native desktop GUI (office-desktop via eframe/egui) and terminal TUI (Kitty Graphics, Sixel/iTerm2, 24-bit half-blocks)",
      "Real-time agent floorplan tracking Claude Code sessions, subagents, and Antigravity swarm members",
      "Interactive Boss Inbox, live PermissionRequest approvals, AskUserQuestion replies, and persisted whiteboard checklist",
      "Distributed via Homebrew tap (brew install Rossonerian/tap/office_mode) across macOS, Linux, and Windows",
    ],
    overview:
      "office_mode turns active AI coding agent sessions into an interactive pixel-art office—letting developers inspect typing/reading/waiting states, approve permissions, read hand-off reports, and track progress without juggling raw terminal tabs.",
    problem:
      "Running multiple coding agents and swarm workers in parallel makes it hard to tell who is blocked, waiting for permission, or finished.",
    approach:
      "Built a pure-Rust observer and renderer that watches session/swarm state directories and renders either a native egui desktop window or a high-color terminal TUI.",
    docs: {
      architectureSteps: [
        {
          title: "Session & Swarm Discovery",
          detail:
            "Polls local Claude Code, agy-route, and Antigravity swarm state files to map active agents into desk pods and intern desks.",
        },
        {
          title: "State & Floorplan Engine",
          detail:
            "Derives pose states (typing, reading, running, thinking, done, waiting) and routes Boss Inbox messages and whiteboard updates.",
        },
        {
          title: "Dual Renderer (egui / Terminal)",
          detail:
            "Outputs either the native office-desktop window or terminal frames via Kitty Graphics, Sixel/iTerm2, or 24-bit half-block fallback.",
        },
        {
          title: "Interactive Control Loop",
          detail:
            "Handles in-office permission approvals, AskUserQuestion replies, custom sprite/theme drag-and-drop imports, and rate-limited audio chimes.",
        },
      ],
      decisions: [
        {
          title: "Native Rust (eframe/egui) instead of Electron",
          rationale:
            "Keeps memory footprint minimal when running persistently alongside heavy IDE and agent workloads.",
        },
        {
          title: "Layered terminal graphics fallback",
          rationale:
            "Supports Kitty Graphics and Sixel for crisp sprites while degrading cleanly to 24-bit half-blocks in standard terminals.",
        },
      ],
      quickstart: [
        "brew install Rossonerian/tap/office_mode",
        "office desktop",
      ],
      roadmap: [
        "Continued theme pack refinements and agent state adapters",
        "Expanded cross-platform desktop polish",
      ],
    },
  },
  {
    slug: "pearl",
    title: "Pearl (v3.3.0)",
    tagline:
      "Private, local-first native macOS personal AI assistant built in compiled Swift for Apple Silicon.",
    description:
      "Floating notch pill HUD with push-to-talk voice, 6-class personal memory, Finder-safe filesystem tools, and MCP compliance with zero telemetry.",
    stack: ["Swift", "AppKit", "SQLite", "MCP"],
    links: {
      live: null,
      github: "https://github.com/Rossonerian/Pearl",
    },
    visibility: "public",
    status: "active",
    license: "MIT / Apache-2.0",
    role: "Author",
    featured: false,
    highlights: [
      "Compiled Swift using direct AppKit, CoreAudio, EventKit, SQLite, and IOKit system calls",
      "Floating pill HUD beneath the macOS notch with push-to-talk voice and anaphoric reference resolution",
      "Zero telemetry, zero background LLM daemons, zero TCP listeners, and 240/240 automated tests passing",
      "MCP 2024-11-05 compliant unified tool registration across Native HUD, CLI, and MCP",
    ],
    overview:
      "Pearl V3.3 is a local-first, native macOS personal AI assistant engineered for Apple Silicon (MacBook Neo, A18 Pro, and M-Series Macs), replacing heavyweight Electron shells with direct macOS system APIs.",
    problem:
      "Desktop AI assistants often ship as memory-hungry Electron wrappers with background daemons and opaque telemetry.",
    approach:
      "Engineered directly in compiled Swift with security-scoped folder bookmarks, reversible Finder Trash file operations, and a single authoritative tool registry.",
    docs: {
      architectureSteps: [
        {
          title: "Notch Pill HUD & CoreAudio Input",
          detail:
            "Lightweight AppKit overlay beneath the display notch paired with push-to-talk audio capture.",
        },
        {
          title: "Deterministic Router & Model Executor",
          detail:
            "Resolves anaphoric references and injects unified tool schemas into AppleFMProvider or FrontierProvider.",
        },
        {
          title: "Permissioned System & MCP Layer",
          detail:
            "Enforces path-traversal checks, security-scoped bookmarks, and Finder Trash rollback across native and MCP tools.",
        },
      ],
      decisions: [
        {
          title: "Zero TCP listeners & zero background LLM daemons",
          rationale:
            "Reduces attack surface and idle battery drain on unified-memory Apple Silicon laptops.",
        },
        {
          title: "Unified tool registration path",
          rationale:
            "Eliminates schema drift between the Native HUD, CLI, and MCP 2024-11-05 server.",
        },
      ],
      quickstart: ["pearl tools list"],
    },
  },
  {
    slug: "paisaproof",
    title: "PaisaProof (AADHA_PS)",
    tagline:
      "Indian retail investor literacy and deterministic financial claim verification platform.",
    description:
      "Pairs confidence-calibrated investor learning (L1–L4) with a verbatim-grounded claim verifier backed by NSE/BSE market data and EN/Hinglish guardrails.",
    stack: ["Next.js", "TypeScript", "FastAPI", "Python", "Vercel"],
    links: {
      live: "https://paisaproof.vercel.app",
      github: "https://github.com/Rossonerian/AADHA_PS",
    },
    visibility: "public",
    status: "shipped",
    role: "Full-Stack & AI Engineer",
    featured: false,
    highlights: [
      "Deterministic verification: LLM is restricted strictly to verbatim-grounded claim extraction",
      "Server-enforced L1–L4 literacy progression using Brier calibration and historical scenarios",
      "English and Hinglish output guardrails ensuring zero buy/sell/hold advice",
    ],
    overview:
      "PaisaProof is an educational retail investor literacy and claim verification platform built around strict separation between LLM extraction and deterministic financial scoring.",
    problem:
      "Retail investors face unverified social media stock tips, while naive AI wrappers risk hallucinating financial verdicts or giving restricted investment advice.",
    approach:
      "Restricted the language model to structured claim extraction grounded in verbatim source excerpts, while running all red-flag checks and source track-record scoring deterministically against split-adjusted NSE/BSE data.",
    docs: {
      architectureSteps: [
        {
          title: "Next.js App Router Frontend",
          detail:
            "Delivers onboarding calibration quizzes, L1–L4 learning modules, and claim inspection views with Recharts.",
        },
        {
          title: "Verbatim Claim Extraction",
          detail:
            "FastAPI extraction layer parses pasted tips into symbol, direction, entry/target/stop, and deadline—rejecting ungrounded claims.",
        },
        {
          title: "Deterministic Red-Flag & Scoring Engine",
          detail:
            "Evaluates claims against NSE/BSE market prices, surveillance lists, and fixed rules without LLM involvement.",
        },
        {
          title: "EN / Hinglish Guardrails",
          detail:
            "Every generated response passes core.guardrails.check_output() to guarantee educational-only framing.",
        },
      ],
      decisions: [
        {
          title: "LLM for extraction only, never verdicts",
          rationale:
            "Prevents hallucinated numerical ratings and keeps every score reproducible against market data.",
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
      "Privacy-first mobile email client storing mail metadata locally in Room, securing credentials in Android Keystore, and stripping tracking pixels.",
    stack: ["Kotlin", "Dart", "SQLite"],
    links: {
      live: null,
      github: "https://github.com/Rossonerian/GlassMail",
    },
    visibility: "public",
    status: "active",
    role: "Author",
    featured: false,
    highlights: [
      "IMAP over TLS + IDLE push notifications with WorkManager 15-minute sync fallback and SMTP STARTTLS",
      "Local Room database caching and credential isolation via Android Keystore",
      "Restricted HTML WebView disabling JS and remote images while removing detectable tracking pixels",
      "Includes a parallel Flutter migration host (Flutter 3.47.5 / Dart 3.13.4)",
    ],
    overview:
      "GlassMail is a local-first Android email client engineered for smooth mailbox ergonomics and strict privacy—operating with zero analytics or third-party telemetry.",
    problem:
      "Modern mobile email clients often proxy user mail through remote servers, embed tracking telemetry, or render unsafe HTML.",
    approach:
      "Talks directly to the mail provider over TLS, caches threads locally in Room, and strips tracking pixels inside a locked-down WebView.",
    docs: {
      architectureSteps: [
        {
          title: "Android Keystore Credential Vault",
          detail:
            "Holds account secrets on-device without transmitting credentials to intermediate servers.",
        },
        {
          title: "IMAP IDLE & WorkManager Sync",
          detail:
            "Maintains real-time mailbox updates over TLS with a resilient 15-minute WorkManager fallback.",
        },
        {
          title: "Room Local Cache & Restricted WebView",
          detail:
            "Enables offline full-text search while rendering sanitized HTML with JavaScript and tracking pixels blocked.",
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
      "Native Kotlin and Jetpack Compose clock app blending expressive Liquid Glass surfaces with Material You dynamic color.",
    stack: ["Kotlin", "Jetpack Compose", "Material 3"],
    links: {
      live: null,
      github: "https://github.com/Rossonerian/Lclock",
    },
    visibility: "public",
    status: "active",
    role: "Author",
    featured: false,
    highlights: [
      "Built natively in Kotlin with Jetpack Compose and Material You",
      "Explores tactile Liquid Glass layering paired with Android dynamic theming",
    ],
    overview:
      "Expressive Clock (Lclock) is an Android clock application built with Kotlin and Jetpack Compose that pairs Material You color adaptation with Liquid Glass surface craft.",
    problem:
      "Default utility clock apps rarely explore expressive surface depth alongside Material You dynamic palettes.",
    approach:
      "Built a clean Gradle/Compose architecture extending open-source Material Clock foundations with custom Liquid Glass surfaces.",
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
      roadmap: [
        "Iterative surface motion and alarm/timer UX polish",
      ],
    },
  },
  {
    slug: "hydropulse",
    title: "DHARA (HydroPulse)",
    tagline:
      "AI-enhanced municipal hydraulic digital twin for underground water leak localization.",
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
    featured: false,
    highlights: [
      "Models Kengeri ward's 130-node EPANET hydraulic network from OSM street topology",
      "Selects 5 sentinel sensors via betweenness centrality and hop separation",
      "Two-stage triangulation (cosine screening -> EPA WNTR physics re-simulation) + valve isolation cut-set",
    ],
    overview:
      "DHARA (powered by HydroPulse) is a municipal hydraulic digital twin created for Lakshya 2026 at SJBIT to pinpoint subterranean water leaks using only 5 sentinel pressure sensors.",
    problem:
      "Buried water mains lose significant Non-Revenue Water unseen beneath streets before surface symptoms appear.",
    approach:
      "Paired pressure-driven demand and Torricelli orifice burst simulation in US EPA WNTR with two-stage candidate screening and graph-theoretic valve isolation.",
    docs: {
      architectureSteps: [
        {
          title: "OSM Topology -> EPANET Network",
          detail:
            "Builds a 130-node hydraulic model for Bengaluru's Kengeri ward.",
        },
        {
          title: "Sentinel Placement",
          detail:
            "Selects 5 high-signal junction sensors via betweenness centrality and hop separation.",
        },
        {
          title: "Two-Stage Triangulation",
          detail:
            "Scale-invariant cosine screening narrows to top 5 candidates, verified by EPA WNTR re-simulation.",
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
    featured: false,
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
    slug: "rosso-stack",
    title: "ROSSO Stack",
    tagline:
      "Private multi-agent developer workflow and task orchestration harness.",
    description:
      "Personal multi-agent routing, review-gate, and workspace-isolation harness powering day-to-day software engineering workflows.",
    stack: ["TypeScript", "Bun", "MCP"],
    links: {
      live: null,
      github: null,
    },
    visibility: "private",
    status: "active",
    redactionNote:
      "Routing policies, role prompts, guard hooks, and local CLI internals for ROSSO Stack are private and intentionally redacted.",
    role: "Architect & Maintainer",
    featured: false,
    highlights: [
      "Deterministic role routing across planning, implementation, review, and verification stages",
      "Isolated worktree execution with strict guardrails against accidental destructive git actions",
      "Integrated into daily terminal workflows alongside Claude Code, Codex, and Antigravity",
    ],
    overview:
      "ROSSO Stack is a private multi-agent orchestration system built to make terminal-first AI coding predictable, token-efficient, and verification-driven.",
    problem:
      "Unstructured single-agent loops burn context, skip verification, and risk colliding edits across multi-file tasks.",
    approach:
      "Separated planning, execution, review, and verification into explicit stages backed by deterministic local tooling. Internal configurations are kept private.",
  },
] as const satisfies readonly Project[];
