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
