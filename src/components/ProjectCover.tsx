import type { Project } from "@/data/types";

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
    const isMobilePortrait = project.slug === "glassmail";

    if (isMobilePortrait) {
      return (
        <div className="flex h-full w-full items-center justify-center bg-surface-subtle p-3 sm:p-4">
          <img
            src={project.image}
            alt={project.imageAlt ?? project.title}
            loading={size === "card" ? "lazy" : "eager"}
            className="h-full w-auto max-w-full rounded-md border border-border object-contain shadow-xs"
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

  return (
    <div
      className={
        size === "detail"
          ? "flex h-full w-full flex-col justify-between bg-surface-subtle p-6 sm:p-8 select-none"
          : "flex h-full w-full flex-col justify-between bg-surface-subtle p-4 select-none"
      }
    >
      <div
        className={`flex items-center gap-2 font-mono text-[11px] text-muted-foreground ${
          size === "detail" ? "justify-between" : "justify-end"
        }`}
      >
        {size === "detail" && <span>{project.role}</span>}
        <span className="shrink-0">
          {project.visibility === "public"
            ? project.license ?? (size === "detail" ? STATUS_LABEL[project.status] : "")
            : "Proprietary"}
        </span>
      </div>

      <div className="min-w-0 space-y-1">
        <p
          className={
            size === "detail"
              ? "text-2xl sm:text-3xl font-semibold tracking-tight text-foreground"
              : "text-lg font-semibold tracking-tight text-foreground truncate"
          }
        >
          {project.title}
        </p>
        {project.stack.length > 0 && (
          <p className="font-mono text-[11px] text-muted-foreground truncate">
            {project.stack.slice(0, 3).join(" / ")}
          </p>
        )}
      </div>

      <div className="flex items-center justify-between border-t border-border pt-2.5 font-mono text-[11px] text-muted-foreground">
        <span>{STATUS_LABEL[project.status]}</span>
        <span>
          {project.visibility === "proprietary"
            ? "Source withheld"
            : project.license
              ? "Open source"
              : "Public"}
        </span>
      </div>
    </div>
  );
}
