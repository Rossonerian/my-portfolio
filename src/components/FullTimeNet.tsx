import { useEffect, useRef, useState } from "react";
import { SCENE_SPRITES } from "@/art/scene-sprites";
import { PixelSprite } from "@/components/PixelSprite";
import { useReducedMotion } from "@/lib/motion";

type KickPhase = "idle" | "kicking" | "hit";

export function FullTimeNet() {
  const reducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [phase, setPhase] = useState<KickPhase>("idle");

  useEffect(() => {
    if (reducedMotion || phase !== "idle") {
      return undefined;
    }

    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting) {
          setPhase("kicking");
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [reducedMotion, phase]);

  useEffect(() => {
    if (phase !== "kicking") {
      return undefined;
    }
    const timerId = window.setTimeout(() => setPhase("hit"), 700);
    return () => window.clearTimeout(timerId);
  }, [phase]);

  const showHit = reducedMotion || phase === "hit";

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="relative h-[112px] w-[160px] shrink-0 select-none"
    >
      {showHit ? (
        <PixelSprite
          sprite={SCENE_SPRITES.netHit}
          scale={4}
          animate={false}
        />
      ) : (
        <>
          <PixelSprite
            sprite={SCENE_SPRITES.net}
            scale={4}
            animate={false}
          />
          <div
            className={
              phase === "kicking"
                ? "full-time-ball-kick absolute left-[84px] top-[32px]"
                : "absolute left-[84px] top-[32px] translate-x-[-72px] translate-y-[16px]"
            }
          >
            <PixelSprite
              sprite={SCENE_SPRITES.ball}
              scale={4}
              animate={false}
            />
          </div>
        </>
      )}
    </div>
  );
}
