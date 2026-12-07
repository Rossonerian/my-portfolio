import { useReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface BorderBeamProps {
  className?: string;
}

export function BorderBeam({ className }: BorderBeamProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return (
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 rounded-[inherit] border border-accent-indigo/35",
          className,
        )}
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] p-px",
        className,
      )}
      style={{
        WebkitMask:
          "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
        WebkitMaskComposite: "xor",
        mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
        maskComposite: "exclude",
      }}
    >
      <span
        className="absolute -inset-[100%] animate-[spin_8s_linear_infinite] opacity-70"
        style={{
          background:
            "conic-gradient(from 0deg, transparent 0deg 260deg, var(--accent-indigo) 310deg, var(--accent-emerald) 345deg, transparent 360deg)",
        }}
      />
    </span>
  );
}
