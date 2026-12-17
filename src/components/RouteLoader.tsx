import { useReducedMotion } from "@/lib/motion";

export function RouteLoader() {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 right-0 z-50 h-[2px] overflow-hidden bg-border/30"
    >
      <div className="h-full w-1/3 animate-[pulse_1.2s_ease-in-out_infinite] rounded-r-full bg-accent-primary" />
    </div>
  );
}
