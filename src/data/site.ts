import type { SiteConfig } from "./types";

export const siteConfig = {
  title: "Hardhik Bhatia — Software Engineer",
  description:
    "Portfolio of Hardhik Bhatia (Rossonerian) — Software Engineer in Bengaluru building AI systems, developer tools, full-stack backends, and native macOS and Android apps.",
  url: "https://my-portfolio-navy-nu-27.vercel.app",
  quote: {
    text: "Simplicity is prerequisite for reliability.",
    author: "Edsger W. Dijkstra",
  },
} as const satisfies SiteConfig;
