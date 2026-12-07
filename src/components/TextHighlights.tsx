import type { ReactNode } from "react";
import { motion } from "motion/react";
import { EASE_OUT, useReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

type HighlightTone = "indigo" | "amber" | "emerald" | "sky";

const MARKER_BG: Record<Exclude<HighlightTone, "sky">, string> = {
  indigo: "var(--highlight-bg)",
  amber: "var(--highlight-amber-bg)",
  emerald: "var(--highlight-emerald-bg)",
};

const ACCENT_TEXT_CLASS: Record<HighlightTone, string> = {
  indigo: "text-accent-indigo",
  emerald: "text-accent-emerald",
  amber: "text-accent-amber",
  sky: "text-accent-sky",
};

const UNDERLINE_CLASS: Record<Exclude<HighlightTone, "sky">, string> = {
  indigo: "decoration-accent-indigo/65",
  emerald: "decoration-accent-emerald/65",
  amber: "decoration-accent-amber/65",
};

const BADGE_CLASS: Record<HighlightTone, string> = {
  indigo:
    "border-accent-indigo/25 bg-[var(--highlight-bg)] text-accent-indigo",
  emerald:
    "border-accent-emerald/25 bg-[var(--highlight-emerald-bg)] text-accent-emerald",
  amber:
    "border-accent-amber/25 bg-[var(--highlight-amber-bg)] text-accent-amber",
  sky: "border-accent-sky/25 bg-accent-sky/10 text-accent-sky",
};

const CALLOUT_BORDER_CLASS: Record<Exclude<HighlightTone, "sky">, string> = {
  indigo: "border-l-accent-indigo bg-[var(--highlight-bg)]/50",
  emerald: "border-l-accent-emerald bg-[var(--highlight-emerald-bg)]/50",
  amber: "border-l-accent-amber bg-[var(--highlight-amber-bg)]/50",
};

export function MarkerHighlight({
  children,
  tone = "indigo",
  className,
}: {
  children: ReactNode;
  tone?: Exclude<HighlightTone, "sky">;
  className?: string;
}) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return (
      <span
        className={cn(
          "rounded-[4px] px-1 py-0.5 font-medium text-foreground",
          className,
        )}
        style={{ backgroundColor: MARKER_BG[tone] }}
      >
        {children}
      </span>
    );
  }

  return (
    <span className={cn("relative inline-block px-1 py-0.5 font-medium text-foreground", className)}>
      <motion.span
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.45, ease: EASE_OUT }}
        className="absolute inset-0 -z-10 origin-left rounded-[4px]"
        style={{ backgroundColor: MARKER_BG[tone] }}
      />
      {children}
    </span>
  );
}

export function AccentText({
  children,
  tone = "indigo",
  className,
}: {
  children: ReactNode;
  tone?: HighlightTone;
  className?: string;
}) {
  return (
    <span className={cn("font-medium", ACCENT_TEXT_CLASS[tone], className)}>
      {children}
    </span>
  );
}

export function UnderlineAccent({
  children,
  tone = "emerald",
  className,
}: {
  children: ReactNode;
  tone?: Exclude<HighlightTone, "sky">;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "font-medium text-foreground underline decoration-2 underline-offset-4",
        UNDERLINE_CLASS[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

export function InlineBadge({
  children,
  tone = "indigo",
  className,
}: {
  children: ReactNode;
  tone?: HighlightTone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium tabular-nums",
        BADGE_CLASS[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

export function CalloutNote({
  label,
  children,
  tone = "indigo",
  className,
}: {
  label?: string;
  children: ReactNode;
  tone?: Exclude<HighlightTone, "sky">;
  className?: string;
}) {
  return (
    <aside
      className={cn(
        "rounded-r-lg border border-border/70 border-l-2 px-4 py-3 text-sm leading-relaxed text-muted-foreground",
        CALLOUT_BORDER_CLASS[tone],
        className,
      )}
    >
      {label && (
        <p
          className={cn(
            "mb-1 font-mono text-[11px] font-medium uppercase tracking-wider",
            ACCENT_TEXT_CLASS[tone],
          )}
        >
          {label}
        </p>
      )}
      <div>{children}</div>
    </aside>
  );
}
