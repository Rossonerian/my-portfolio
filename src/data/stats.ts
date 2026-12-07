export interface LanguageStat {
  readonly name: string;
  readonly percent: number;
  readonly colorVar: string;
}

export const githubSnapshot = {
  contributions: 1298,
  activeDays: 91,
  publicRepos: 13,
  followers: 8,
} as const;

export const languageBreakdown = [
  { name: "Kotlin", percent: 22, colorVar: "var(--accent-indigo)" },
  { name: "Python", percent: 17, colorVar: "var(--accent-emerald)" },
  { name: "Swift", percent: 15, colorVar: "var(--accent-amber)" },
  { name: "Rust", percent: 14, colorVar: "var(--accent-rose)" },
  { name: "TypeScript", percent: 10, colorVar: "var(--accent-sky)" },
  { name: "Other", percent: 22, colorVar: "var(--muted-foreground)" },
] as const satisfies readonly LanguageStat[];
