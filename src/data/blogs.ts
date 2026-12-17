/// <reference types="vite/client" />
import type { BlogMeta } from "./types";

export const blogs = [
  {
    slug: "context-engineering-for-coding-agents",
    title:
      "Context Engineering & Multi-Agent Harnesses: How I Actually Ship Faster in the Terminal",
    date: "2026-11-15",
    excerpt:
      "Practical patterns across Claude Code, Codex, and OpenCode harnesses to keep agent context sharp, bounded, and verifiable.",
    tags: ["AI Agents", "Context Engineering", "Terminal"],
    draft: true,
  },
  {
    slug: "running-arch-linux-as-a-student-dev",
    title:
      "Minimal Arch Linux + Zed + Ghostty: A Fast, Distraction-Free Dev Setup",
    date: "2026-10-28",
    excerpt:
      "How an Arch Linux, Zed, and Ghostty setup stays fast, predictable, and clean across coursework, hackathons, and full-stack builds.",
    tags: ["Arch Linux", "Zed", "Ghostty", "Workflow"],
    draft: true,
  },
] as const satisfies readonly BlogMeta[];

export const publishedBlogs: readonly BlogMeta[] = blogs.filter(
  (post) => !post.draft,
);

export function getPublishedBlogBySlug(slug: string): BlogMeta | undefined {
  return publishedBlogs.find((post) => post.slug === slug);
}

const markdownModules = import.meta.glob<string>("../content/blogs/*.md", {
  eager: true,
  query: "?raw",
  import: "default",
});

export function getBlogMarkdown(slug: string): string {
  const match = Object.entries(markdownModules).find(([path]) =>
    path.endsWith(`/${slug}.md`),
  );
  return match?.[1] ?? "";
}
