import type { Project } from "@/data/types";
import { getTechIconByName } from "@/lib/tech-icons";
import { cn } from "@/lib/utils";

function hashSlug(slug: string): number {
  let hash = 0;
  for (let i = 0; i < slug.length; i += 1) {
    hash = (hash * 31 + slug.charCodeAt(i)) | 0;
  }
  return Math.abs(hash);
}

interface ProjectCoverProps {
  project: Project;
  size?: "card" | "detail";
}

export function ProjectCover({ project, size = "card" }: ProjectCoverProps) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={project.title}
        loading={size === "card" ? "lazy" : "eager"}
        className="h-full w-full object-cover"
      />
    );
  }

  const hash = hashSlug(project.slug);
  const offsetX = hash % 16;
  const offsetY = (hash >> 4) % 16;
  const visibleStack = project.stack.slice(0, 4);
  const stackIcons = visibleStack
    .map((tech) => ({ tech, icon: getTechIconByName(tech, size === "detail" ? 15 : 13) }))
    .filter((entry) => entry.icon !== null);

  return (
    <div
      className={cn(
        "relative flex h-full w-full flex-col justify-between bg-surface-subtle select-none",
        size === "detail" ? "p-6 sm:p-8" : "p-4",
      )}
      style={{
        backgroundImage:
          "radial-gradient(circle, color-mix(in srgb, var(--border) 65%, transparent) 1px, transparent 1px)",
        backgroundSize: "16px 16px",
        backgroundPosition: `${offsetX}px ${offsetY}px`,
      }}
    >
      <div className="flex items-center justify-between gap-3">
        <span
          className={cn(
            "font-mono uppercase tracking-wider text-muted-foreground",
            size === "detail" ? "text-xs" : "text-[11px]",
          )}
        >
          {project.slug}
        </span>

        {stackIcons.length > 0 && (
          <div
            className="flex items-center gap-2 text-muted-foreground"
            aria-hidden="true"
          >
            {stackIcons.map((entry) => (
              <span key={entry.tech} className="inline-flex items-center">
                {entry.icon}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="space-y-1.5">
        <p
          className={cn(
            "font-semibold tracking-tight text-foreground",
            size === "detail"
              ? "text-2xl sm:text-3xl"
              : "text-lg sm:text-xl leading-snug",
          )}
        >
          {project.title}
        </p>

        {visibleStack.length > 0 && (
          <p
            className={cn(
              "font-mono text-muted-foreground truncate",
              size === "detail" ? "text-xs" : "text-[11px]",
            )}
          >
            {visibleStack.join(" · ")}
          </p>
        )}
      </div>
    </div>
  );
}
