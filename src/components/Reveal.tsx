import type { ReactNode } from "react";
import { motion } from "motion/react";
import { useReducedMotion } from "@/lib/motion";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

const STEP_EASE = (t: number) => Math.floor(t * 4) / 4;

export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ y: 10 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.3, delay, ease: STEP_EASE }}
    >
      {children}
    </motion.div>
  );
}
