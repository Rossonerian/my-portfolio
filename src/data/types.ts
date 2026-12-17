export interface Profile {
  readonly name: string;
  readonly githubHandle: string;
  readonly githubUrl: string;
  readonly avatarUrl?: string | null;
  readonly role: string;
  readonly location: string;
  readonly hometown: string;
  readonly timezone: "Asia/Kolkata";
  readonly education: string;
  readonly bio: string;
  readonly about: readonly string[];
  readonly availability?: string | null;
  readonly contactNote?: string | null;
  readonly email: string | null;
  readonly linkedin: string | null;
  readonly x: string | null;
  readonly resumeUrl: string | null;
}

export interface TechnologyItem {
  readonly name: string;
  readonly iconKey?: string;
}

export interface TechnologyRow {
  readonly label: string;
  readonly items: readonly TechnologyItem[];
}

export type ProjectVisibility = "public" | "proprietary" | "private";
export type ProjectStatus = "active" | "shipped" | "prototype";

export interface ProjectScreenshot {
  readonly src: string;
  readonly alt: string;
  readonly caption?: string;
}

export interface ProjectDocs {
  readonly architectureSteps?: readonly {
    readonly title: string;
    readonly detail: string;
  }[];
  readonly decisions?: readonly {
    readonly title: string;
    readonly rationale: string;
  }[];
  readonly quickstart?: readonly string[];
  readonly roadmap?: readonly string[];
}

export interface Project {
  readonly slug: string;
  readonly title: string;
  readonly tagline: string;
  readonly description: string;
  readonly stack: readonly string[];
  readonly links: {
    readonly live: string | null;
    readonly github: string | null;
  };
  readonly visibility: ProjectVisibility;
  readonly status: ProjectStatus;
  readonly license?: string;
  readonly redactionNote?: string;
  readonly role: string;
  readonly contribution: string;
  readonly timeline?: string;
  readonly image?: string | null;
  readonly imageAlt?: string;
  readonly screenshots?: readonly ProjectScreenshot[];
  readonly featured: boolean;
  readonly featuredRank?: number;
  readonly currentlyBuilding?: boolean;
  readonly repoFullName?: string | null;
  readonly highlights: readonly string[];
  readonly overview?: string;
  readonly problem?: string;
  readonly approach?: string;
  readonly docs?: ProjectDocs;
}

export interface Highlight {
  readonly id: string;
  readonly org: string;
  readonly role: string;
  readonly summary: string;
  readonly date?: string;
  readonly category?: string;
  readonly tags: readonly string[];
  readonly url?: string | null;
}

export interface BlogMeta {
  readonly slug: string;
  readonly title: string;
  readonly date: string;
  readonly excerpt: string;
  readonly tags: readonly string[];
  readonly draft: boolean;
}

export interface UsesItem {
  readonly name: string;
  readonly detail: string;
}

export interface UsesCategory {
  readonly title: string;
  readonly items: readonly UsesItem[];
}

export interface SiteQuote {
  readonly text: string;
  readonly author: string;
}

export interface SiteConfig {
  readonly title: string;
  readonly description: string;
  readonly url: string | null;
  readonly quotes: readonly SiteQuote[];
}
