import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { EASE_OUT, useReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

const CHAPTERS = [
  { id: "work", label: "Work" },
  { id: "stack", label: "Stack" },
  { id: "experience", label: "Notes" },
  { id: "metrics", label: "Stats" },
] as const;

export function SectionJumpNav() {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [activeId, setActiveId] = useState<string>("work");

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const elements = CHAPTERS.map((c) => document.getElementById(c.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const best = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (best[0]?.target.id) {
          setActiveId(best[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35] },
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  };

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
  };

  const navContent = (
    <nav
      aria-label="Quick section jump"
      className="flex max-w-[calc(100vw-2rem)] items-center gap-0.5 rounded-full border border-border/80 bg-surface/90 px-1.5 py-1 shadow-sm backdrop-blur-md"
    >
      {CHAPTERS.map((chapter) => {
        const active = activeId === chapter.id;
        return (
          <button
            key={chapter.id}
            type="button"
            onClick={() => jumpTo(chapter.id)}
            className={cn(
              "relative rounded-full px-2.5 py-1.5 font-mono text-[11px] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer",
              active
                ? "text-background"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {active &&
              (reducedMotion ? (
                <span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-foreground"
                />
              ) : (
                <motion.span
                  layoutId="jump-pill"
                  aria-hidden="true"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-foreground"
                />
              ))}
            <span className="relative z-10">{chapter.label}</span>
          </button>
        );
      })}

      <span className="mx-0.5 h-3.5 w-px bg-border" aria-hidden="true" />

      <button
        type="button"
        onClick={scrollTop}
        aria-label="Back to top"
        title="Back to top"
        className="inline-flex size-7 items-center justify-center rounded-full text-muted-foreground transition-colors duration-150 hover:bg-surface-subtle hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
      >
        <ArrowUp className="size-3.5" aria-hidden="true" />
      </button>
    </nav>
  );

  if (!visible) return null;

  if (reducedMotion) {
    return (
      <div className="fixed bottom-4 left-1/2 z-40 -translate-x-1/2">
        {navContent}
      </div>
    );
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 12 }}
        transition={{ duration: 0.2, ease: EASE_OUT }}
        className="fixed bottom-4 left-1/2 z-40 -translate-x-1/2"
      >
        {navContent}
      </motion.div>
    </AnimatePresence>
  );
}
