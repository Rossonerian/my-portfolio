import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import { ThemeToggle } from "@/components/ThemeToggle";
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

export function Navbar() {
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
    <header className="sticky top-0 z-40 h-14 border-b-[3px] border-[var(--pixel-line)] bg-background">
      <Container className="flex h-full max-w-5xl items-center justify-between gap-4">
        <Link
          to="/"
          aria-label="HB — Hardhik Bhatia Home"
          className="font-pixel text-xl tracking-normal text-foreground transition-opacity duration-150 hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
                    "inline-flex items-center gap-1.5 px-2.5 py-1.5 font-pixel text-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    active
                      ? "text-foreground font-bold"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {active && (
                    <span
                      aria-hidden="true"
                      className="inline-block size-1.5 shrink-0 bg-accent-primary"
                    />
                  )}
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <ThemeToggle />
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
