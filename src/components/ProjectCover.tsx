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

function getMonogram(title: string): string {
  const words = title
    .replace(/[^a-zA-Z0-9\s]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length >= 2) {
    return `${words[0][0] ?? ""}${words[1][0] ?? ""}`.toUpperCase();
  }
  return (words[0]?.slice(0, 2) ?? "PR").toUpperCase();
}

const STATUS_DOT: Record<Project["status"], string> = {
  active: "bg-accent-status",
  shipped: "bg-accent-indigo",
  prototype: "bg-accent-amber",
};

const STATUS_LABEL: Record<Project["status"], string> = {
  active: "Active",
  shipped: "Shipped",
  prototype: "Prototype",
};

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
  const cardIcons = project.stack
    .map((tech) => ({
      tech,
      icon: getTechIconByName(tech, size === "detail" ? 15 : 20),
    }))
    .filter((entry) => entry.icon !== null)
    .slice(0, 3);

  if (size === "card") {
    return (
      <div
        className="relative flex h-full w-full flex-col justify-between bg-surface-subtle p-4 select-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, color-mix(in srgb, var(--border) 65%, transparent) 1px, transparent 1px)",
          backgroundSize: "16px 16px",
          backgroundPosition: `${offsetX}px ${offsetY}px`,
        }}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            {project.slug}
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-muted-foreground">
            <span
              className={cn("size-1.5 rounded-full", STATUS_DOT[project.status])}
              aria-hidden="true"
            />
            {STATUS_LABEL[project.status]}
          </span>
        </div>

        {/* Center architectural emblem — no duplicate title or stack text */}
        <div className="flex flex-1 items-center justify-center">
          <div className="relative flex items-center gap-3 rounded-xl border border-border/80 bg-surface/90 px-4 py-3 shadow-xs">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-px -left-px size-2 border-t border-l border-foreground/30 rounded-tl-sm"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-px -right-px size-2 border-b border-r border-foreground/30 rounded-br-sm"
            />
            {cardIcons.length > 0 ? (
              cardIcons.map((entry) => (
                <span
                  key={entry.tech}
                  className="inline-flex items-center text-foreground/85"
                >
                  {entry.icon}
                </span>
              ))
            ) : (
              <span className="font-mono text-sm font-semibold tracking-tight text-foreground/85">
                {getMonogram(project.title)}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between font-mono text-[10px] text-muted-foreground">
          <span>{project.role ?? "Build"}</span>
          <span>
            {project.visibility === "public"
              ? project.license ?? "Open Source"
              : project.visibility === "proprietary"
                ? "Proprietary"
                : "Private"}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      className="relative flex h-full w-full flex-col justify-between bg-surface-subtle p-6 sm:p-8 select-none"
      style={{
        backgroundImage:
          "radial-gradient(circle, color-mix(in srgb, var(--border) 65%, transparent) 1px, transparent 1px)",
        backgroundSize: "16px 16px",
        backgroundPosition: `${offsetX}px ${offsetY}px`,
      }}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
          {project.slug}
        </span>

        {cardIcons.length > 0 && (
          <div
            className="flex items-center gap-2 text-muted-foreground"
            aria-hidden="true"
          >
            {cardIcons.map((entry) => (
              <span key={entry.tech} className="inline-flex items-center">
                {entry.icon}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="space-y-1.5">
        <p className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
          {project.title}
        </p>

        {visibleStack.length > 0 && (
          <p className="font-mono text-xs text-muted-foreground truncate">
            {visibleStack.join(" · ")}
          </p>
        )}
      </div>
    </div>
  );
}
