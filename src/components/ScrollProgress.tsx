import { motion, useScroll, useSpring } from "motion/react";
import { useReducedMotion } from "@/lib/motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const reducedMotion = useReducedMotion();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 32,
    restDelta: 0.001,
  });

  if (reducedMotion) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-14 left-0 right-0 z-40 h-px origin-left bg-foreground/40 pointer-events-none"
      style={{ scaleX: smoothProgress }}
    />
  );
}
