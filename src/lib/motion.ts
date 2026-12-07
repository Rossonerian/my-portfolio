import { useSyncExternalStore } from "react";
import { useReducedMotion as useMotionReducedMotion } from "motion/react";

export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export const REVEAL_TRANSITION = {
  duration: 0.35,
  ease: EASE_OUT,
} as const;

function subscribeMediaQuery(query: string, callback: () => void): () => void {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return () => {};
  }
  const mql = window.matchMedia(query);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getMediaQuerySnapshot(query: string): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia(query).matches;
}

const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";
const TOUCH_QUERY = "(hover: none), (pointer: coarse)";

export function useReducedMotion(): boolean {
  const motionPref = useMotionReducedMotion();
  const mediaPref = useSyncExternalStore(
    (cb) => subscribeMediaQuery(REDUCED_QUERY, cb),
    () => getMediaQuerySnapshot(REDUCED_QUERY),
    () => false,
  );
  return Boolean(motionPref || mediaPref);
}

export function useIsTouch(): boolean {
  return useSyncExternalStore(
    (cb) => subscribeMediaQuery(TOUCH_QUERY, cb),
    () => getMediaQuerySnapshot(TOUCH_QUERY),
    () => false,
  );
}
