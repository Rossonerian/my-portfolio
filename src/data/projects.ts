import type { Project } from "./types";

export const projects = [
  {
    slug: "karmi",
    title: "Karmi",
    tagline: "Daily AI assistant and multi-model orchestration platform.",
    description:
      "Built around unified cross-platform delivery (PWA + mobile) with multi-model routing, Clerk auth, Supabase persistence, and a modular inference and adaptation architecture.",
    stack: [
      "React Native (Expo)",
      "TypeScript",
      "Clerk",
      "Supabase",
      "vLLM",
      "PWA",
    ],
    links: {
      live: "https://ai.karmi.app",
      github: null, // TODO(VERIFY): [VERIFY_PUBLIC_VISIBILITY] Ruud-en-Blauw/Karmi
    },
    role: "Builder & Systems Engineer",
    featured: true,
    highlights: [
      "Unified cross-platform delivery across PWA and mobile",
      "Multi-model routing paired with a modular inference and adaptation layer",
      "Authentication with Clerk and persistent state backed by Supabase",
    ],
    overview:
      "Karmi is a daily AI assistant and multi-model orchestration platform live at ai.karmi.app, designed for unified cross-platform use across web (PWA) and mobile.",
    problem:
      "Relying on a single hosted model or fragmented chat clients creates vendor lock-in and inconsistent mobile-to-desktop workflows.",
    approach:
      "Combined React Native (Expo) and PWA delivery with Clerk authentication, Supabase persistence, and vLLM-backed modular inference routing.",
  },
  {
    slug: "axiom",
    title: "Axiom",
    tagline:
      "Full-stack web platform with custom auth infrastructure and animated UI.",
    description:
      "Production web platform configured with custom DNS, Google OAuth via Clerk, and bespoke animated avatar interactions.",
    stack: ["Next.js", "React", "TypeScript", "Clerk", "Google OAuth", "Vercel"],
    links: {
      live: "https://axiom4.online",
      github: null, // TODO(ADD): [ADD_REPO_OR_PRIVATE]
    },
    role: "Full-Stack Engineer",
    featured: true,
    highlights: [
      "Production deployment on Vercel configured with custom DNS (axiom4.online)",
      "Google OAuth and session management powered by Clerk",
      "Bespoke animated avatar interactions in a responsive React UI",
    ],
    overview:
      "Axiom is a full-stack web platform deployed at axiom4.online, pairing production authentication infrastructure with custom animated interface interactions.",
    problem:
      "Web platforms often bolt on generic auth screens and static layouts that break visual continuity on sign-in and onboarding.",
    approach:
      "Integrated Clerk with Google OAuth on Next.js/React and TypeScript, hosted on Vercel with custom DNS and bespoke animated avatar states.",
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
  },
  {
    slug: "footwear-catalog",
    title: "Offline Android Footwear Catalog App",
    tagline:
      "Native offline Android catalog builder with on-device background removal and WhatsApp export.",
    description:
      "Runs on-device ML segmentation entirely offline so catalog operators can clean product photos and export shareable cards directly to WhatsApp.",
    stack: [
      "Kotlin",
      "Jetpack Compose",
      "Material 3",
      "MediaPipe Selfie Segmentation (TFLite)",
    ],
    links: {
      live: null, // TODO(ADD): [ADD_APK_OR_DEMO_OR_OMIT]
      github: null, // TODO(ADD): [ADD_REPO_URL]
    },
    role: "Android Developer",
    featured: true,
    highlights: [
      "100% offline on-device background removal using MediaPipe Selfie Segmentation (TFLite)",
      "Native Kotlin and Jetpack Compose UI built with Material 3",
      "Direct export of cleaned catalog cards to WhatsApp for merchant workflows",
    ],
    overview:
      "An offline-first native Android application built with Kotlin and Jetpack Compose that turns raw product photos into clean, WhatsApp-ready footwear catalog cards.",
    problem:
      "Small footwear merchants and catalog operators often work in low-connectivity environments and lack fast tools to remove cluttered backgrounds before sharing photos.",
    approach:
      "Embedded MediaPipe Selfie Segmentation (TFLite) directly on-device inside a Material 3 Jetpack Compose app with one-tap WhatsApp export.",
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
    slug: "paisaproof",
    title: "PaisaProof (AADHA_PS)",
    tagline:
      "Indian retail investor literacy and financial claim verification platform.",
    description:
      "A web platform built in TypeScript for Indian retail investor literacy and verifying financial claims.",
    stack: ["TypeScript", "Vercel"],
    links: {
      live: "https://aadha-ps.vercel.app",
      github: "https://github.com/Rossonerian/AADHA_PS",
    },
    role: "Author",
    featured: false,
    highlights: [
      "Live web deployment hosted on Vercel at aadha-ps.vercel.app",
      "Open-source TypeScript repository on GitHub",
      "Focused on Indian retail investor literacy and financial claim verification",
    ],
  },
  {
    slug: "agent-office",
    title: "Agent Office",
    tagline: "Rust-based multi-agent workspace and coordination tool.",
    description:
      "A Rust-based workspace and coordination tool designed for multi-agent workflows.",
    stack: ["Rust"],
    links: {
      live: null,
      github: "https://github.com/Rossonerian/agent-office",
    },
    role: "Author",
    featured: false,
    highlights: [
      "Implemented in Rust for fast, lightweight multi-agent coordination",
      "Published on GitHub at Rossonerian/agent-office",
    ],
  },
  {
    slug: "lclock",
    title: "Lclock",
    tagline: "Liquid Glass and Material You fusion clock app for Android.",
    description:
      "An Android clock application in Kotlin blending Liquid Glass aesthetics with Material You design.",
    stack: ["Kotlin"],
    links: {
      live: null,
      github: "https://github.com/Rossonerian/Lclock",
    },
    role: "Author",
    featured: false,
    highlights: [
      "Native Kotlin Android implementation",
      "Explores a Liquid Glass and Material You visual fusion",
    ],
  },
  {
    slug: "glassmail",
    title: "GlassMail",
    tagline: "Liquid Glass concept Android email client focused on smooth UI.",
    description:
      "A Dart-based Android email client concept exploring Liquid Glass surfaces and smooth interface motion.",
    stack: ["Dart"],
    links: {
      live: null,
      github: "https://github.com/Rossonerian/GlassMail",
    },
    role: "Author",
    featured: false,
    highlights: [
      "Built in Dart as a UI-focused Android email client concept",
      "Explores Liquid Glass visual styling and smooth interaction",
    ],
  },
  {
    slug: "hydropulse",
    title: "Hydropulse",
    tagline: "SJBIT hackathon project web application.",
    description:
      "Web application built and deployed on Vercel during the SJBIT hackathon.",
    stack: ["JavaScript", "Vercel"],
    links: {
      live: "https://hydropulse-iota.vercel.app",
      github: "https://github.com/Rossonerian/hydropulse",
    },
    role: "Hackathon Builder",
    featured: false,
    highlights: [
      "Built during the SJBIT hackathon",
      "Deployed live on Vercel at hydropulse-iota.vercel.app",
    ],
  },
  {
    slug: "pearl",
    title: "Pearl",
    tagline: "Swift native application.",
    description: "A native application built with Swift.",
    stack: ["Swift"],
    links: {
      live: null,
      github: "https://github.com/Rossonerian/Pearl",
    },
    role: "Author",
    featured: false,
    highlights: [
      "Written in Swift and published on GitHub at Rossonerian/Pearl",
    ],
  },
] as const satisfies readonly Project[];
