import type { UsesCategory } from "./types";

export const usesCategories = [
  {
    title: "Hardware",
    items: [
      {
        name: "Lenovo LOQ",
        detail: "Intel Core i5-13450HX, RTX 4050, 16GB RAM, 512GB SSD.",
      },
      {
        name: "macOS Laptop",
        detail: "Secondary portable machine for iOS/macOS workflows and media.",
      },
      {
        name: "Google Pixel 9a",
        detail: "Daily phone running a custom Lawnchair 15 + Obtainium setup.",
      },
      {
        name: "Apple USB-C EarPods",
        detail: "Reliable wired audio for calls, coding sessions, and editing.",
      },
    ],
  },
  {
    title: "OS, Editor & Terminal",
    items: [
      {
        name: "Arch Linux",
        detail: "Daily driver OS with custom zsh aliases/functions and an iGPU-optimized workflow.",
      },
      {
        name: "Zed Editor",
        detail: "Ayu Light / Catppuccin themes, VSCode keybindings, and Stitch MCP integration.",
      },
      {
        name: "Ghostty",
        detail: "GPU-accelerated terminal emulator for local builds, git, and agent harnesses.",
      },
      {
        name: "Brave Browser",
        detail: "Primary browser for web dev, debugging, and research.",
      },
      {
        name: "Bun, Node.js, Git & GitHub",
        detail: "Fast JS/TS runtimes and daily version control at github.com/Rossonerian.",
      },
    ],
  },
  {
    title: "AI & Agent Stack",
    items: [
      {
        name: "OpenCode CLI, Claude Code & Codex CLI",
        detail: "Terminal-first coding agent harnesses for scoped, verifiable builds.",
      },
      {
        name: "Ollama, OpenRouter & AWS Bedrock",
        detail: "Local open-weight inference paired with multi-provider frontier model routing.",
      },
      {
        name: "Kanban MCP",
        detail: "Structured task and context management inside agent workflows.",
      },
    ],
  },
  {
    title: "Creative & Audio",
    items: [
      {
        name: "Figma",
        detail: "Interface architecture, visual hierarchy exploration, and prototyping.",
      },
      {
        name: "Adobe Premiere Pro & After Effects",
        detail: "Video editing, motion graphics, and product storytelling.",
      },
      {
        name: "FL Studio + Shure Mic",
        detail: "Beat production and vocal recording (side interest in melodic rap).",
      },
    ],
  },
] as const satisfies readonly UsesCategory[];
