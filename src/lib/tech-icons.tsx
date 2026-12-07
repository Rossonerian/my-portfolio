import type { ReactNode } from "react";
import {
  SiArchlinux,
  SiBun,
  SiClerk,
  SiDart,
  SiExpo,
  SiFastapi,
  SiFigma,
  SiGhostty,
  SiGit,
  SiGithub,
  SiJavascript,
  SiJetpackcompose,
  SiKotlin,
  SiNextdotjs,
  SiNodedotjs,
  SiOllama,
  SiPython,
  SiReact,
  SiRust,
  SiShadcnui,
  SiSqlite,
  SiSupabase,
  SiSwift,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiVite,
  SiZedindustries,
} from "@icons-pack/react-simple-icons";

type IconComponent = typeof SiReact;

const ICON_BY_KEY: Record<string, IconComponent> = {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiShadcnui,
  SiExpo,
  SiVite,
  SiKotlin,
  SiJetpackcompose,
  SiSwift,
  SiDart,
  SiPython,
  SiFastapi,
  SiRust,
  SiSupabase,
  SiSqlite,
  SiClerk,
  SiOllama,
  SiArchlinux,
  SiGit,
  SiGithub,
  SiVercel,
  SiBun,
  SiNodedotjs,
  SiZedindustries,
  SiGhostty,
  SiFigma,
};

const KEY_BY_NAME: Record<string, string> = {
  react: "SiReact",
  "next.js": "SiNextdotjs",
  typescript: "SiTypescript",
  javascript: "SiJavascript",
  "tailwind css": "SiTailwindcss",
  "shadcn/ui": "SiShadcnui",
  "react native (expo)": "SiExpo",
  vite: "SiVite",
  kotlin: "SiKotlin",
  "jetpack compose": "SiJetpackcompose",
  swift: "SiSwift",
  dart: "SiDart",
  python: "SiPython",
  fastapi: "SiFastapi",
  rust: "SiRust",
  supabase: "SiSupabase",
  sqlite: "SiSqlite",
  clerk: "SiClerk",
  ollama: "SiOllama",
  "arch linux": "SiArchlinux",
  git: "SiGit",
  github: "SiGithub",
  vercel: "SiVercel",
  bun: "SiBun",
  "node.js": "SiNodedotjs",
  zed: "SiZedindustries",
  ghostty: "SiGhostty",
  figma: "SiFigma",
};

export function getTechIconByKey(
  iconKey: string | undefined,
  size = 13,
): ReactNode {
  if (!iconKey) return null;
  const Icon = ICON_BY_KEY[iconKey];
  if (!Icon) return null;
  return <Icon size={size} color="currentColor" aria-hidden="true" />;
}

export function getTechIconByName(name: string, size = 13): ReactNode {
  const key = KEY_BY_NAME[name.toLowerCase()];
  return getTechIconByKey(key, size);
}

export function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className ?? "size-4"}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}
