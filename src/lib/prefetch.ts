const prefetched = new Set<string>();

export const routeLoaders = {
  home: () => import("@/pages/Home"),
  projects: () => import("@/pages/Projects"),
  projectDetail: () => import("@/pages/ProjectDetail"),
  highlights: () => import("@/pages/Highlights"),
  blogs: () => import("@/pages/Blogs"),
  blogPost: () => import("@/pages/BlogPost"),
  uses: () => import("@/pages/Uses"),
  contact: () => import("@/pages/Contact"),
  notFound: () => import("@/pages/NotFound"),
} as const;

const PATH_TO_LOADER: Record<string, () => Promise<unknown>> = {
  "/": routeLoaders.home,
  "/projects": routeLoaders.projects,
  "/highlights": routeLoaders.highlights,
  "/opensource": routeLoaders.highlights,
  "/blogs": routeLoaders.blogs,
  "/uses": routeLoaders.uses,
  "/contact": routeLoaders.contact,
};

export function prefetchRoute(path: string): void {
  const clean = path.split("?")[0]?.split("#")[0] ?? path;
  if (prefetched.has(clean)) return;

  const loader =
    PATH_TO_LOADER[clean] ??
    (clean.startsWith("/projects/")
      ? routeLoaders.projectDetail
      : clean.startsWith("/blogs/")
        ? routeLoaders.blogPost
        : undefined);

  if (!loader) return;
  prefetched.add(clean);
  void loader();
}
