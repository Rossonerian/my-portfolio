import type { SiteConfig } from "./types";

export const siteConfig = {
  title: "Hardhik Bhatia — Software Engineer & AI Systems Builder",
  description:
    "Portfolio of Hardhik Bhatia (Rossonerian) — Software Engineer & AI Systems Builder building AI-native web and mobile products, multi-agent workflows, and fast full-stack systems.",
  url: null, // TODO(ADD): [ADD_DOMAIN]
  quote: {
    text: "Simplicity is prerequisite for reliability.",
    author: "Edsger W. Dijkstra",
  },
  features: {
    clickSpark: false,
    grain: true,
  },
} as const satisfies SiteConfig;
