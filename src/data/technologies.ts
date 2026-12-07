import type { TechnologyRow } from "./types";

export const technologyRows = [
  {
    label: "Frontend & Mobile",
    items: [
      { name: "React", iconKey: "SiReact" },
      { name: "Next.js", iconKey: "SiNextdotjs" },
      { name: "TypeScript", iconKey: "SiTypescript" },
      { name: "Tailwind CSS", iconKey: "SiTailwindcss" },
      { name: "shadcn/ui", iconKey: "SiShadcnui" },
      { name: "React Native (Expo)", iconKey: "SiExpo" },
      { name: "Vite", iconKey: "SiVite" },
      { name: "Kotlin", iconKey: "SiKotlin" },
      { name: "Jetpack Compose", iconKey: "SiJetpackcompose" },
      { name: "Swift", iconKey: "SiSwift" },
      { name: "Dart", iconKey: "SiDart" },
    ],
  },
  {
    label: "Backend, AI & Systems",
    items: [
      { name: "Python", iconKey: "SiPython" },
      { name: "FastAPI", iconKey: "SiFastapi" },
      { name: "Rust", iconKey: "SiRust" },
      { name: "Supabase", iconKey: "SiSupabase" },
      { name: "SQLite", iconKey: "SiSqlite" },
      { name: "Clerk", iconKey: "SiClerk" },
      { name: "vLLM" },
      { name: "AWS Bedrock" },
      { name: "Ollama", iconKey: "SiOllama" },
      { name: "OpenRouter" },
      { name: "MCP" },
    ],
  },
  {
    label: "Infra, Linux & Tooling",
    items: [
      { name: "Arch Linux", iconKey: "SiArchlinux" },
      { name: "Git", iconKey: "SiGit" },
      { name: "GitHub", iconKey: "SiGithub" },
      { name: "Vercel", iconKey: "SiVercel" },
      { name: "Bun", iconKey: "SiBun" },
      { name: "Node.js", iconKey: "SiNodedotjs" },
      { name: "Zed", iconKey: "SiZedindustries" },
      { name: "Ghostty", iconKey: "SiGhostty" },
      { name: "Figma", iconKey: "SiFigma" },
      { name: "Premiere Pro" },
    ],
  },
] as const satisfies readonly TechnologyRow[];
