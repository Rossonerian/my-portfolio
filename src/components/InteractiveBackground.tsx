import { useEffect, useRef } from "react";
import { useIsTouch, useReducedMotion } from "@/lib/motion";

export function InteractiveBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const isTouch = useIsTouch();

  useEffect(() => {
    const el = containerRef.current;
    if (!el || reducedMotion || isTouch) return;

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.25;
    let currentX = targetX;
    let currentY = targetY;
    let rafId = 0;

    const updateVars = () => {
      currentX += (targetX - currentX) * 0.14;
      currentY += (targetY - currentY) * 0.14;
      el.style.setProperty("--pointer-x", `${currentX.toFixed(1)}px`);
      el.style.setProperty("--pointer-y", `${currentY.toFixed(1)}px`);

      if (
        Math.abs(targetX - currentX) > 0.5 ||
        Math.abs(targetY - currentY) > 0.5
      ) {
        rafId = window.requestAnimationFrame(updateVars);
      } else {
        rafId = 0;
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateVars);
      }
    };

    el.style.setProperty("--pointer-x", `${currentX.toFixed(1)}px`);
    el.style.setProperty("--pointer-y", `${currentY.toFixed(1)}px`);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isTouch, reducedMotion]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={
        {
          "--pointer-x": "50vw",
          "--pointer-y": "25vh",
        } as React.CSSProperties
      }
    >
      {/* Subtle architectural dot-grid with soft edge vignette */}
      <div
        className="absolute inset-0 opacity-45 dark:opacity-35"
        style={{
          backgroundImage:
            "radial-gradient(circle, color-mix(in srgb, var(--border) 90%, transparent) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          maskImage:
            "radial-gradient(ellipse 85% 75% at 50% 25%, #000 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 75% at 50% 25%, #000 35%, transparent 100%)",
        }}
      />

      {/* Ambient corner washes */}
      <div
        className="absolute -top-32 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full opacity-60 dark:opacity-45 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--accent-indigo) 10%, transparent) 0%, color-mix(in srgb, var(--accent-emerald) 6%, transparent) 45%, transparent 75%)",
        }}
      />

      {/* Pointer-following radial glow (desktop pointer + motion enabled) */}
      {!reducedMotion && !isTouch && (
        <div
          className="absolute inset-0 transition-opacity duration-300"
          style={{
            background:
              "radial-gradient(560px circle at var(--pointer-x) var(--pointer-y), color-mix(in srgb, var(--accent-indigo) 8%, transparent), color-mix(in srgb, var(--accent-sky) 4%, transparent) 40%, transparent 72%)",
          }}
        />
      )}
    </div>
  );
}
