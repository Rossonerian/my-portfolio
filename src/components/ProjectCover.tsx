import { CREATURES } from "@/art/creatures";
import { PixelSprite } from "@/components/PixelSprite";
import type { Project } from "@/data/types";

interface ProjectCoverProps {
  project: Project;
  size?: "card" | "detail";
}

export function ProjectCover({ project, size = "card" }: ProjectCoverProps) {
  if (project.image && project.visibility === "public") {
    const isMobilePortrait = project.slug === "glassmail";

    if (isMobilePortrait) {
      return (
        <div className="flex h-full w-full items-center justify-center bg-surface-subtle p-3 sm:p-4">
          <img
            src={project.image}
            alt={project.imageAlt ?? project.title}
            loading={size === "card" ? "lazy" : "eager"}
            className="h-full w-auto max-w-full border-2 border-[var(--pixel-line)] object-contain"
          />
        </div>
      );
    }

    return (
      <img
        src={project.image}
        alt={project.imageAlt ?? project.title}
        loading={size === "card" ? "lazy" : "eager"}
        className="h-full w-full object-cover"
      />
    );
  }

  const creature = Object.hasOwn(CREATURES, project.slug)
    ? CREATURES[project.slug as keyof typeof CREATURES]
    : undefined;

  return (
    <div
      className="flex aspect-[16/10] h-full w-full flex-col justify-end overflow-hidden creature-scene select-none"
      aria-hidden="true"
    >
      <div className="flex flex-1 items-end justify-center px-4 pb-5">
        {creature && (
          <PixelSprite
            sprite={creature}
            scale={6}
            solid={
              project.visibility === "proprietary"
                ? "#181425"
                : undefined
            }
          />
        )}
      </div>
    </div>
  );
}
