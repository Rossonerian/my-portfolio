import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import {
  BrowserRouter,
  Navigate,
  Outlet,
  Route,
  Routes,
  useLocation,
} from "react-router";
import { ThemeProvider, useTheme } from "next-themes";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { InteractiveBackground } from "@/components/InteractiveBackground";
import { PageSkeleton } from "@/components/PageSkeleton";
import { PageTransition } from "@/components/PageTransition";
import { TooltipProvider } from "@/components/ui/tooltip";
import { siteConfig } from "@/data/site";
import { useGlobalShortcuts } from "@/lib/shortcuts";
import { SmoothScrollProvider } from "@/lib/smooth-scroll";

const ClickSpark = lazy(() => import("@/components/bits/ClickSpark"));
const CommandPalette = lazy(() =>
  import("@/components/CommandPalette").then((m) => ({
    default: m.CommandPalette,
  })),
);
const ShortcutsDialog = lazy(() =>
  import("@/components/ShortcutsDialog").then((m) => ({
    default: m.ShortcutsDialog,
  })),
);

const Home = lazy(() => import("@/pages/Home"));
const Projects = lazy(() => import("@/pages/Projects"));
const ProjectDetail = lazy(() => import("@/pages/ProjectDetail"));
const Highlights = lazy(() => import("@/pages/Highlights"));
const Blogs = lazy(() => import("@/pages/Blogs"));
const BlogPost = lazy(() => import("@/pages/BlogPost"));
const Uses = lazy(() => import("@/pages/Uses"));
const Contact = lazy(() => import("@/pages/Contact"));
const NotFound = lazy(() => import("@/pages/NotFound"));

function RootShell() {
  const { pathname, hash } = useLocation();
  const { resolvedTheme, setTheme } = useTheme();
  const [commandOpen, setCommandOpen] = useState(false);
  const [hasOpenedCommand, setHasOpenedCommand] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [hasOpenedHelp, setHasOpenedHelp] = useState(false);

  const openCommand = useCallback(() => {
    setHasOpenedCommand(true);
    setCommandOpen(true);
  }, []);

  const toggleCommand = useCallback(() => {
    setHasOpenedCommand(true);
    setCommandOpen((prev) => !prev);
  }, []);

  const toggleHelp = useCallback(() => {
    setHasOpenedHelp(true);
    setHelpOpen((prev) => !prev);
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  }, [resolvedTheme, setTheme]);

  useGlobalShortcuts({
    onOpenCommand: toggleCommand,
    onOpenHelp: toggleHelp,
    onToggleTheme: handleToggleTheme,
  });

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.body.classList.toggle("grain-enabled", siteConfig.features.grain);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  const shell = (
    <div className="relative flex min-h-screen flex-col bg-transparent text-foreground">
      <InteractiveBackground />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:border focus:border-border focus:bg-surface focus:px-3 focus:py-1.5 focus:font-mono focus:text-xs focus:text-foreground"
      >
        Skip to content
      </a>

      <Navbar onOpenCommand={openCommand} />

      <main id="main-content" className="flex-1">
        <Suspense fallback={<PageSkeleton />}>
          <PageTransition key={pathname}>
            <Outlet />
          </PageTransition>
        </Suspense>
      </main>

      <Footer />

      {hasOpenedCommand && (
        <Suspense fallback={null}>
          <CommandPalette open={commandOpen} onOpenChange={setCommandOpen} />
        </Suspense>
      )}
      {hasOpenedHelp && (
        <Suspense fallback={null}>
          <ShortcutsDialog open={helpOpen} onOpenChange={setHelpOpen} />
        </Suspense>
      )}
    </div>
  );

  if (siteConfig.features.clickSpark) {
    return (
      <Suspense fallback={shell}>
        <ClickSpark sparkSize={10} sparkRadius={18} sparkCount={6} duration={380}>
          {shell}
        </ClickSpark>
      </Suspense>
    );
  }

  return shell;
}

export function AppRouter() {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <TooltipProvider>
        <SmoothScrollProvider>
          <BrowserRouter>
            <Routes>
              <Route element={<RootShell />}>
                <Route path="/" element={<Home />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/projects/:slug" element={<ProjectDetail />} />
                <Route path="/opensource" element={<Navigate to="/highlights" replace />} />
                <Route path="/highlights" element={<Highlights />} />
                <Route path="/blogs" element={<Blogs />} />
                <Route path="/blogs/:slug" element={<BlogPost />} />
                <Route path="/uses" element={<Uses />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </SmoothScrollProvider>
      </TooltipProvider>
    </ThemeProvider>
  );
}
