import type { Highlight } from "./types";

export const highlights = [
  {
    id: "startup-dev-media",
    org: "Early-Stage Startup", // TODO(ADD): [ADD_STARTUP_NAME_OR_KEEP_CONFIDENTIAL]
    role: "Software Developer & Media Manager",
    category: "Experience",
    summary:
      "Full-stack feature development paired with product storytelling, video/photo editing, and content strategy.",
    tags: ["Full-Stack", "Media", "Content Strategy"],
    url: null,
  },
  {
    id: "team-kaalkrit",
    org: "Team KAALKRIT (Sir MVIT)",
    role: "Former Website Developer & Media Lead — Drone & Robotics Innovation Team",
    category: "Leadership",
    summary:
      "Served as website developer (deployed on Vercel), media manager, scriptwriter, and visual lead for Sir MVIT's drone and robotics innovation team.",
    tags: ["Former Lead", "Vercel", "Robotics"],
    url: null,
  },
  {
    id: "debsoc-tech",
    org: "DEBSOC Tech (Sir MVIT Debate Society)",
    role: "Technical Builder",
    category: "Campus",
    summary:
      "Built browser-based debater utility tools and speaker pairing/tabulation tooling for the Sir MVIT Debate Society.",
    tags: ["Web Tooling", "Tabulation", "Campus"],
    url: null,
  },
  {
    id: "cse-workshop-speaker",
    org: "Sir MVIT — CSE Department",
    role: "CSE Workshop Speaker",
    date: "Nov 2026",
    category: "Workshop",
    summary:
      "Delivered a live peer classroom session covering LLMs, agent harnesses (Claude Code, Codex, OpenCode), and context engineering.",
    tags: ["Speaker", "LLMs", "Context Engineering"],
    url: null,
  },
  {
    id: "offline-hackathon-scrape-buster",
    org: "Offline Hackathon",
    role: "Top 6 Finalist — Scrape Buster",
    category: "Hackathon",
    summary:
      "Built and pitched Scrape Buster, a web-scraping defense and analysis prototype, placing Top 6 at an offline hackathon.",
    tags: ["Top 6", "Hackathon", "Prototype"],
    url: null,
  },
  {
    id: "sjbit-hydropulse",
    org: "SJBIT Hackathon",
    role: "Builder — Hydropulse",
    category: "Hackathon",
    summary:
      "Built and deployed Hydropulse during the SJBIT hackathon.",
    tags: ["Hackathon", "JavaScript", "Vercel"],
    url: "https://hydropulse-iota.vercel.app",
  },
  {
    id: "decodex-26",
    org: "IEEE SPS BMSIT&M — DecodeX '26",
    role: "Team Lead (Round 1)",
    date: "2026",
    category: "CTF",
    summary:
      "Led the team in Round 1 of the Signal Processing CTF at BMSIT&M, building a Streamlit signal triage dashboard.",
    tags: ["Team Lead", "Streamlit", "Signal Processing"],
    url: null,
  },
  {
    id: "sih-2026",
    org: "Smart India Hackathon 2026",
    role: "Participant — Mahabharata: Karma Conquest",
    date: "2026",
    category: "Hackathon",
    summary:
      "Developed the Mahabharata: Karma Conquest submission for Smart India Hackathon 2026.",
    tags: ["SIH 2026", "Hackathon"],
    url: null,
  },
  {
    id: "ibm-z-datathon",
    org: "IBM Z Datathon",
    role: "Proposal Author",
    category: "Datathon",
    summary:
      "Authored a technical proposal on real-time financial crime interception on LinuxONE for the IBM Z Datathon.",
    tags: ["IBM Z", "LinuxONE", "Datathon"],
    url: null,
  },
] as const satisfies readonly Highlight[];
