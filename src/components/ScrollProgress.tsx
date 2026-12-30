import { useMemo, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { frameToPaths } from "@/art/render-svg";
import { SCENE_SPRITES } from "@/art/scene-sprites";
import { useReducedMotion } from "@/lib/motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const reducedMotion = useReducedMotion();
  const [frame, setFrame] = useState(0);

  const ballFrames = useMemo(
    () => SCENE_SPRITES.ball.frames.map((f) => frameToPaths(f)),
    [],
  );

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (reducedMotion) return;
    const next = Math.floor(latest * 48) % 4;
    setFrame((prev) => (prev === next ? prev : next));
  });

  // Each ball sits at the start of a box as long as its track, and the box
  // moves by its own length. Percentages interpolate; calc() values jump.
  const travel = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  if (reducedMotion) {
    return (
      <div
        aria-hidden="true"
        className="fixed top-14 left-0 right-0 z-40 h-0.5 bg-border pointer-events-none"
      />
    );
  }

  const activePaths = ballFrames[frame] ?? ballFrames[0];

  const renderBallSvg = (sizePx: number) => (
    <svg
      aria-hidden="true"
      focusable="false"
      width={sizePx}
      height={sizePx}
      viewBox="0 0 12 12"
      shapeRendering="crispEdges"
      style={{ maxWidth: "none" }}
    >
      {activePaths.map(({ fill, d }, idx) => (
        <path key={idx} fill={fill} d={d} />
      ))}
    </svg>
  );

  return (
    <>
      {/* Below xl: 4px progress line directly under header with 12px ball */}
      <div
        aria-hidden="true"
        className="fixed top-14 left-0 right-0 z-40 h-1 bg-surface-subtle border-b border-[var(--pixel-line)] pointer-events-none xl:hidden"
      >
        <motion.div
          className="h-full origin-left bg-accent-primary"
          style={{ scaleX: scrollYProgress }}
        />
        <motion.div
          className="absolute -top-1 left-0 right-3"
          style={{ x: travel }}
        >
          {renderBallSvg(12)}
        </motion.div>
      </div>

      {/* Desktop xl+: fixed vertical dashed touchline in right margin */}
      <div
        aria-hidden="true"
        className="fixed top-20 bottom-8 right-6 z-30 hidden xl:flex flex-col items-center pointer-events-none select-none"
      >
        <div className="relative flex-1 w-6 flex justify-center">
          <div className="h-full w-0 border-l-2 border-dashed border-[var(--pixel-line)]/50" />
          <motion.div
            className="absolute inset-0"
            style={{ y: travel }}
          >
            {renderBallSvg(24)}
          </motion.div>
        </div>

        {/* Goal mouth at the bottom made of simple bordered boxes */}
        <div className="relative mt-1 h-4 w-7 border-x-2 border-b-2 border-[var(--pixel-line)] bg-surface/70">
          <div className="absolute inset-x-1 top-0 bottom-1 border-x border-b border-dashed border-[var(--pixel-line)]/40" />
        </div>
      </div>
    </>
  );
}
