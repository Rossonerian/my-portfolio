import type { Highlight } from "./types";

export const highlights = [
  {
    id: "startup-dev-media",
    org: "Early-Stage Startup",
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
    role: "Website Developer & Media Lead — Drone & Robotics Team",
    category: "Leadership",
    summary:
      "Built the team website (deployed on Vercel) and led media production, scripting, and visual direction for Sir MVIT's drone and robotics innovation team.",
    tags: ["Vercel", "Robotics", "Leadership"],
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
    org: "SJBIT Hackathon (Lakshya 2026)",
    role: "Builder — DHARA (HydroPulse)",
    category: "Hackathon",
    summary:
      "Built and deployed DHARA (HydroPulse), a 130-node hydraulic digital twin for water leak localization using US EPA WNTR.",
    tags: ["Hackathon", "Python", "Vercel"],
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
    org: "IBM Z Datathon 2026",
    role: "Builder — VERITY (BET_Catcher)",
    date: "2026",
    category: "Datathon",
    summary:
      "Built VERITY, a merchant behavioural drift detection prototype with counterfactual explanations, alongside a LinuxONE financial crime interception proposal.",
    tags: ["IBM Z", "FastAPI", "Datathon"],
    url: "https://bet-catcher.vercel.app",
  },
] as const satisfies readonly Highlight[];
