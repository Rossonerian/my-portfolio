import { useEffect, useMemo, useRef, useState } from "react";
import { frameToPaths, type Sprite } from "@/art/render-svg";

interface PixelSpriteProps {
  sprite: Sprite;
  scale?: number;
  solid?: string;
  className?: string;
  animate?: boolean;
}

export function PixelSprite({
  sprite,
  scale = 4,
  solid,
  className,
  animate = true,
}: PixelSpriteProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [visible, setVisible] = useState(false);

  const framePaths = useMemo(
    () =>
      sprite.frames
        .slice(0, 2)
        .map((frame) => frameToPaths(frame, solid ? { solid } : undefined)),
    [sprite, solid],
  );

  const shouldAnimate = animate && framePaths.length > 1;

  useEffect(() => {
    if (!shouldAnimate || typeof IntersectionObserver === "undefined") {
      return undefined;
    }

    const node = svgRef.current;
    if (!node) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setVisible(entry.isIntersecting);
        }
      },
      { threshold: 0.05 },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [shouldAnimate]);

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      focusable="false"
      width={sprite.width * scale}
      height={sprite.height * scale}
      viewBox={`0 0 ${sprite.width} ${sprite.height}`}
      shapeRendering="crispEdges"
      data-visible={shouldAnimate && visible ? "true" : "false"}
      className={className}
      style={{ maxWidth: "none" }}
    >
      {framePaths.map((paths, index) => {
        if (!shouldAnimate && index > 0) {
          return null;
        }

        const groupClass = shouldAnimate
          ? index === 0
            ? "sprite-frame-a"
            : "sprite-frame-b"
          : undefined;

        return (
          <g key={index} className={groupClass}>
            {paths.map(({ fill, d }, pathIndex) => (
              <path key={pathIndex} fill={fill} d={d} />
            ))}
          </g>
        );
      })}
    </svg>
  );
}
