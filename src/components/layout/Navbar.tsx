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
  { label: "Work", to: "/projects", sectionId: "work" },
  { label: "About", to: "/#about", sectionId: "about" },
  { label: "Writing", to: "/blogs", sectionId: "writing" },
  { label: "Contact", to: "/contact", sectionId: "contact" },
] as const;

interface NavbarProps {
  onOpenCommand: () => void;
}

export function Navbar({ onOpenCommand }: NavbarProps) {
  const { pathname, hash } = useLocation();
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
    <header className="sticky top-0 z-40 h-14 border-b border-border/70 bg-background/90 backdrop-blur-sm">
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
                ? activeSection === link.sectionId ||
                  (link.to.startsWith("/#") && hash === link.to.slice(1))
                : pathname.startsWith(link.to);

              return (
                <Link
                  key={link.to}
                  to={link.to}
                  onMouseEnter={() => {
                    if (!link.to.startsWith("/#")) prefetchRoute(link.to);
                  }}
                  onFocus={() => {
                    if (!link.to.startsWith("/#")) prefetchRoute(link.to);
                  }}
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
                      className="absolute inset-x-2.5 -bottom-px h-0.5 rounded-full bg-accent-primary"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={onOpenCommand}
            className="pressable hidden sm:inline-flex items-center gap-1 rounded-md border border-border bg-surface px-2 py-1 font-mono text-[11px] text-muted-foreground hover:border-border-strong hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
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
