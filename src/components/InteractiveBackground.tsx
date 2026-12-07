import { useEffect, useRef } from "react";
import { useIsTouch, useReducedMotion } from "@/lib/motion";

type RgbTuple = readonly [number, number, number];

interface Ripple {
  x: number;
  y: number;
  startTime: number;
}

const GRID_SPACING = 28;
const BASE_RADIUS = 1.05;
const POINTER_RADIUS = 140;
const RIPPLE_DURATION_MS = 750;
const RIPPLE_MAX_RADIUS = 240;
const RIPPLE_BAND = 34;
const MAX_RIPPLES = 4;

function parseCssColor(value: string, fallback: RgbTuple): RgbTuple {
  const trimmed = value.trim();
  if (trimmed.startsWith("#")) {
    const hex = trimmed.slice(1);
    if (hex.length === 6) {
      const r = Number.parseInt(hex.slice(0, 2), 16);
      const g = Number.parseInt(hex.slice(2, 4), 16);
      const b = Number.parseInt(hex.slice(4, 6), 16);
      if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) {
        return [r, g, b];
      }
    }
  }
  const rgbMatch = trimmed.match(/rgba?\((\d+)[,\s]+(\d+)[,\s]+(\d+)/i);
  if (rgbMatch) {
    return [
      Number(rgbMatch[1]),
      Number(rgbMatch[2]),
      Number(rgbMatch[3]),
    ];
  }
  return fallback;
}

function lerpChannel(a: number, b: number, t: number): number {
  return Math.round(a + (b - a) * t);
}

export function InteractiveBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();
  const isTouch = useIsTouch();
  const interactive = !reducedMotion && !isTouch;

  useEffect(() => {
    if (!interactive) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    let isDark = document.documentElement.classList.contains("dark");
    let baseColor: RgbTuple = isDark ? [63, 63, 70] : [180, 180, 188];
    let pointerColor: RgbTuple = isDark ? [129, 140, 248] : [55, 48, 163];
    let rippleColor: RgbTuple = isDark ? [52, 211, 153] : [6, 95, 70];

    const syncThemeColors = () => {
      const styles = getComputedStyle(document.documentElement);
      isDark = document.documentElement.classList.contains("dark");
      baseColor = parseCssColor(
        styles.getPropertyValue("--border"),
        isDark ? [63, 63, 70] : [180, 180, 188],
      );
      pointerColor = parseCssColor(
        styles.getPropertyValue("--accent-indigo"),
        isDark ? [129, 140, 248] : [55, 48, 163],
      );
      rippleColor = parseCssColor(
        styles.getPropertyValue("--accent-emerald"),
        isDark ? [52, 211, 153] : [6, 95, 70],
      );
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    let targetX = -9999;
    let targetY = -9999;
    let currentX = -9999;
    let currentY = -9999;
    let pointerActive = false;
    let pointerStrength = 0;
    let targetStrength = 0;
    const ripples: Ripple[] = [];
    let rafId = 0;

    const draw = (now: number) => {
      ctx.clearRect(0, 0, width, height);

      // Clean up expired ripples
      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        if (now - ripples[i].startTime >= RIPPLE_DURATION_MS) {
          ripples.splice(i, 1);
        }
      }

      if (pointerActive) {
        currentX += (targetX - currentX) * 0.14;
        currentY += (targetY - currentY) * 0.14;
      }
      pointerStrength += (targetStrength - pointerStrength) * 0.14;

      const baseAlpha = isDark ? 0.42 : 0.52;
      const cols = Math.ceil(width / GRID_SPACING) + 1;
      const rows = Math.ceil(height / GRID_SPACING) + 1;
      const offsetX = ((width % GRID_SPACING) * 0.5) || GRID_SPACING * 0.5;
      const offsetY = ((height % GRID_SPACING) * 0.5) || GRID_SPACING * 0.5;

      for (let row = 0; row < rows; row += 1) {
        const py = offsetY + row * GRID_SPACING;
        for (let col = 0; col < cols; col += 1) {
          const px = offsetX + col * GRID_SPACING;

          let dx = 0;
          let dy = 0;
          let radius = BASE_RADIUS;
          let r = baseColor[0];
          let g = baseColor[1];
          let b = baseColor[2];
          let alpha = baseAlpha;

          // Mouse proximity reaction
          if (pointerStrength > 0.01) {
            const vx = px - currentX;
            const vy = py - currentY;
            const distSq = vx * vx + vy * vy;
            if (distSq < POINTER_RADIUS * POINTER_RADIUS && distSq > 0.001) {
              const dist = Math.sqrt(distSq);
              const t = (1 - dist / POINTER_RADIUS) * pointerStrength;
              const smooth = 0.5 - 0.5 * Math.cos(t * Math.PI);
              const push = smooth * 4;
              dx += (vx / dist) * push;
              dy += (vy / dist) * push;
              radius += smooth * 1.05;
              r = lerpChannel(r, pointerColor[0], smooth * 0.65);
              g = lerpChannel(g, pointerColor[1], smooth * 0.65);
              b = lerpChannel(b, pointerColor[2], smooth * 0.65);
              alpha = Math.min(0.85, alpha + smooth * 0.28);
            }
          }

          // Click ripple reaction
          for (let i = 0; i < ripples.length; i += 1) {
            const ripple = ripples[i];
            const progress = (now - ripple.startTime) / RIPPLE_DURATION_MS;
            const eased = 1 - (1 - progress) * (1 - progress);
            const ringRadius = eased * RIPPLE_MAX_RADIUS;
            const vx = px - ripple.x;
            const vy = py - ripple.y;
            const dist = Math.sqrt(vx * vx + vy * vy);
            const bandDist = Math.abs(dist - ringRadius);

            if (bandDist < RIPPLE_BAND && dist > 0.001) {
              const bandWeight = 1 - bandDist / RIPPLE_BAND;
              const fade = 1 - progress;
              const wave = bandWeight * fade;
              dx += (vx / dist) * (wave * 3.5);
              dy += (vy / dist) * (wave * 3.5);
              radius += wave * 1.3;
              r = lerpChannel(r, rippleColor[0], wave * 0.75);
              g = lerpChannel(g, rippleColor[1], wave * 0.75);
              b = lerpChannel(b, rippleColor[2], wave * 0.75);
              alpha = Math.min(0.9, alpha + wave * 0.35);
            }
          }

          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(px + dx, py + dy, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      const stillEasingPointer =
        pointerActive &&
        (Math.abs(targetX - currentX) > 0.4 ||
          Math.abs(targetY - currentY) > 0.4 ||
          Math.abs(targetStrength - pointerStrength) > 0.01);
      const stillFadingOut =
        !pointerActive && Math.abs(targetStrength - pointerStrength) > 0.01;

      if (stillEasingPointer || stillFadingOut || ripples.length > 0) {
        rafId = window.requestAnimationFrame(draw);
      } else {
        rafId = 0;
      }
    };

    const scheduleDraw = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!pointerActive) {
        currentX = event.clientX;
        currentY = event.clientY;
      }
      targetX = event.clientX;
      targetY = event.clientY;
      pointerActive = true;
      targetStrength = 1;
      scheduleDraw();
    };

    const onPointerLeave = () => {
      pointerActive = false;
      targetStrength = 0;
      scheduleDraw();
    };

    const onPointerDown = (event: PointerEvent) => {
      if (ripples.length >= MAX_RIPPLES) {
        ripples.shift();
      }
      ripples.push({
        x: event.clientX,
        y: event.clientY,
        startTime: performance.now(),
      });
      scheduleDraw();
    };

    const onResize = () => {
      resize();
      scheduleDraw();
    };

    syncThemeColors();
    resize();
    draw(performance.now());

    const themeObserver = new MutationObserver(() => {
      syncThemeColors();
      scheduleDraw();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      themeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("mouseleave", onPointerLeave);
      window.removeEventListener("resize", onResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [interactive]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Ambient corner wash */}
      <div
        className="absolute -top-32 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full opacity-55 dark:opacity-40 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--accent-indigo) 10%, transparent) 0%, color-mix(in srgb, var(--accent-emerald) 6%, transparent) 45%, transparent 75%)",
        }}
      />

      {interactive ? (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full"
          style={{
            maskImage:
              "radial-gradient(ellipse 90% 80% at 50% 35%, #000 45%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 90% 80% at 50% 35%, #000 45%, transparent 100%)",
          }}
        />
      ) : (
        <div
          className="absolute inset-0 opacity-45 dark:opacity-35"
          style={{
            backgroundImage:
              "radial-gradient(circle, color-mix(in srgb, var(--border) 90%, transparent) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
            maskImage:
              "radial-gradient(ellipse 85% 75% at 50% 25%, #000 35%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 85% 75% at 50% 25%, #000 35%, transparent 100%)",
          }}
        />
      )}
    </div>
  );
}
