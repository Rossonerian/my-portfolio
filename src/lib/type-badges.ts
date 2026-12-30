import { PALETTE } from "@/art/palette";

export type ProjectType =
  | "Rust"
  | "Swift"
  | "Kotlin"
  | "Python"
  | "Web"
  | "AI"
  | "Mobile"
  | "Data";

export interface TypeBadge {
  readonly type: ProjectType;
  readonly background: string;
  readonly color: string;
}

export const TYPE_BADGE_STYLES: Record<
  ProjectType,
  { readonly background: string; readonly color: string }
> = {
  Rust: { background: PALETTE.O, color: PALETTE.w },
  Swift: { background: PALETTE.o, color: PALETTE.k },
  Kotlin: { background: PALETTE.v, color: PALETTE.w },
  Python: { background: PALETTE.y, color: PALETTE.k },
  Web: { background: PALETTE.B, color: PALETTE.w },
  AI: { background: PALETTE.c, color: PALETTE.k },
  Mobile: { background: PALETTE.l, color: PALETTE.k },
  Data: { background: PALETTE.u, color: PALETTE.w },
};

const STACK_TO_TYPE: Record<string, ProjectType> = {
  Rust: "Rust",
  "egui / eframe": "Rust",
  Ratatui: "Rust",
  Clap: "Rust",
  Tauri: "Rust",
  Swift: "Swift",
  AppKit: "Swift",
  Kotlin: "Kotlin",
  "Jetpack Compose": "Kotlin",
  Python: "Python",
  FastAPI: "Python",
  Textual: "Python",
  Pytest: "Python",
  Ruff: "Python",
  TypeScript: "Web",
  JavaScript: "Web",
  React: "Web",
  "Next.js": "Web",
  "Tailwind CSS": "Web",
  Vite: "Web",
  Vercel: "Web",
  Zod: "Web",
  Yjs: "Web",
  MCP: "AI",
  Android: "Mobile",
  Flutter: "Mobile",
  Dart: "Mobile",
  Capacitor: "Mobile",
  "Material 3": "Mobile",
  SQLite: "Data",
  "Room / SQLite": "Data",
  PostgreSQL: "Data",
  Supabase: "Data",
};

const MAX_TYPE_BADGES = 3;

/** Maps a project's tech stack to up to 3 unique high-contrast type badges in stable order. */
export function typeBadges(stack: readonly string[]): TypeBadge[] {
  const seen = new Set<ProjectType>();
  const result: TypeBadge[] = [];

  for (const item of stack) {
    const type = STACK_TO_TYPE[item];
    if (!type || seen.has(type)) {
      continue;
    }
    seen.add(type);
    const style = TYPE_BADGE_STYLES[type];
    result.push({
      type,
      background: style.background,
      color: style.color,
    });
    if (result.length >= MAX_TYPE_BADGES) {
      break;
    }
  }

  return result;
}
