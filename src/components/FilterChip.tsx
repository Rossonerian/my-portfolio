import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface FilterChipProps {
  label: string;
  active: boolean;
  reducedMotion: boolean;
  layoutId?: string;
  onClick: () => void;
}

export function FilterChip({
  label,
  active,
  reducedMotion,
  layoutId = "filter-chip-pill",
  onClick,
}: FilterChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "relative rounded-md border px-2.5 py-1 font-mono text-xs transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer",
        active
          ? "border-transparent text-background"
          : "border-border/70 bg-surface-subtle/60 text-muted-foreground hover:border-foreground/25 hover:text-foreground",
      )}
    >
      {active &&
        (reducedMotion ? (
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-md bg-foreground"
          />
        ) : (
          <motion.span
            layoutId={layoutId}
            aria-hidden="true"
            transition={{ type: "spring", stiffness: 380, damping: 32 }}
            className="absolute inset-0 rounded-md bg-foreground"
          />
        ))}
      <span className="relative z-10">{label}</span>
    </button>
  );
}
