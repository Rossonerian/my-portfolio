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
        "relative min-h-11 sm:min-h-0 border-2 px-3 py-1.5 font-pixel text-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer",
        active
          ? "border-[var(--pixel-line)] text-background"
          : "border-border bg-surface-subtle text-muted-foreground hover:border-[var(--pixel-line)] hover:text-foreground",
      )}
    >
      {active &&
        (reducedMotion ? (
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-foreground"
          />
        ) : (
          <motion.span
            layoutId={layoutId}
            aria-hidden="true"
            transition={{ type: "spring", stiffness: 380, damping: 32 }}
            className="absolute inset-0 bg-foreground"
          />
        ))}
      <span className="relative z-10">{label}</span>
    </button>
  );
}
