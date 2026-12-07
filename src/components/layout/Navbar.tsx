import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Kbd } from "@/components/ui/kbd";
import { commandShortcutLabel } from "@/lib/platform";
import { prefetchRoute } from "@/lib/prefetch";
import { cn } from "@/lib/utils";
import { Container } from "./Container";
import { MobileNav } from "./MobileNav";

const NAV_LINKS = [
  { label: "Projects", to: "/projects", sectionId: "work" },
  { label: "Highlights", to: "/highlights", sectionId: "experience" },
  { label: "Blogs", to: "/blogs", sectionId: "experience" },
  { label: "Uses", to: "/uses", sectionId: "stack" },
] as const;

interface NavbarProps {
  onOpenCommand: () => void;
}

export function Navbar({ onOpenCommand }: NavbarProps) {
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const [activeSection, setActiveSection] = useState<string | null>(null);

  useEffect(() => {
    if (!isHome || typeof IntersectionObserver === "undefined") {
      return undefined;
    }

    const elements = NAV_LINKS.map((link) =>
      document.getElementById(link.sectionId),
    ).filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.4] },
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => {
      observer.disconnect();
      setActiveSection(null);
    };
  }, [isHome]);

  return (
    <header className="sticky top-0 z-40 h-14 border-b border-border/50 bg-background/80 backdrop-blur-md">
      <Container className="flex h-full items-center justify-between gap-4">
        <Link
          to="/"
          aria-label="HB — Hardhik Bhatia Home"
          className="font-mono text-sm font-semibold tracking-tight text-foreground transition-opacity duration-150 hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
        >
          HB
        </Link>

        <div className="flex items-center gap-1 sm:gap-2">
          <nav aria-label="Primary navigation" className="hidden sm:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const active = isHome
                ? activeSection === link.sectionId
                : pathname.startsWith(link.to);

              return (
                <Link
                  key={link.to}
                  to={link.to}
                  onMouseEnter={() => prefetchRoute(link.to)}
                  onFocus={() => prefetchRoute(link.to)}
                  className={cn(
                    "relative px-2.5 py-1.5 text-sm transition-colors duration-150 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    active
                      ? "text-foreground font-medium"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {link.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-2.5 -bottom-px h-px bg-foreground/70"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={onOpenCommand}
            className="hidden sm:inline-flex items-center gap-1 rounded-md border border-border/70 bg-surface-subtle/60 px-2 py-1 font-mono text-[11px] text-muted-foreground transition-colors duration-150 hover:border-foreground/25 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
          >
            <span className="sr-only">Open command palette </span>
            <Kbd className="h-4 min-w-0 bg-transparent px-0 font-mono text-[11px] text-inherit">
              {commandShortcutLabel}
            </Kbd>
          </button>

          <ThemeToggle />
          <MobileNav onOpenCommand={onOpenCommand} />
        </div>
      </Container>
    </header>
  );
}
