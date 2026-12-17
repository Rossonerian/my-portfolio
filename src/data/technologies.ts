import type { TechnologyRow } from "./types";

export const technologyRows = [
  {
    label: "AI Systems & Orchestration",
    items: [
      { name: "MCP" },
      { name: "Multi-Agent Workflows" },
      { name: "OpenRouter" },
      { name: "Ollama", iconKey: "SiOllama" },
      { name: "AWS Bedrock" },
      { name: "Guardrail Pipelines" },
    ],
  },
  {
    label: "Backend & Infrastructure",
    items: [
      { name: "Python", iconKey: "SiPython" },
      { name: "FastAPI", iconKey: "SiFastapi" },
      { name: "Rust", iconKey: "SiRust" },
      { name: "PostgreSQL" },
      { name: "SQLite", iconKey: "SiSqlite" },
      { name: "Supabase", iconKey: "SiSupabase" },
      { name: "Git", iconKey: "SiGit" },
      { name: "Arch Linux", iconKey: "SiArchlinux" },
      { name: "Vercel", iconKey: "SiVercel" },
    ],
  },
  {
    label: "Frontend & Web",
    items: [
      { name: "TypeScript", iconKey: "SiTypescript" },
      { name: "React", iconKey: "SiReact" },
      { name: "Next.js", iconKey: "SiNextdotjs" },
      { name: "Tailwind CSS", iconKey: "SiTailwindcss" },
      { name: "Vite", iconKey: "SiVite" },
      { name: "Radix UI" },
    ],
  },
  {
    label: "Native Desktop & Mobile",
    items: [
      { name: "Swift", iconKey: "SiSwift" },
      { name: "AppKit" },
      { name: "Kotlin", iconKey: "SiKotlin" },
      { name: "Jetpack Compose", iconKey: "SiJetpackcompose" },
      { name: "egui / eframe" },
      { name: "React Native (Expo)", iconKey: "SiExpo" },
    ],
  },
] as const satisfies readonly TechnologyRow[];
