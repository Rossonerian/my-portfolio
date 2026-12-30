import { ArrowUpRight, Globe, Lock } from "lucide-react";
import { SiGithub } from "@icons-pack/react-simple-icons";
import { ExternalLink } from "@/components/ExternalLink";
import { Badge } from "@/components/ui/badge";
import type { Project } from "@/data/types";

const STATUS_LABELS = {
  active: "In play",
  shipped: "Shipped",
  prototype: "Prototype",
} as const;

export function ProjectMeta({ project }: { project: Project }) {
  const githubLink =
    project.visibility === "public" ? project.links.github : null;
  const hasLinks = Boolean(project.links.live || githubLink);
  const hasStack = project.stack.length > 0;

  if (!project.role && !project.timeline && !hasStack && !hasLinks) {
    return null;
  }

  return (
    <dl className="grid grid-cols-1 gap-4 border-y border-border py-5 sm:grid-cols-2">
      {project.role && (
        <div className="space-y-1">
          <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Role
          </dt>
          <dd className="text-sm text-foreground">{project.role}</dd>
        </div>
      )}

      {project.timeline && (
        <div className="space-y-1">
          <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Timeline
          </dt>
          <dd className="font-mono text-sm text-foreground">
            {project.timeline}
          </dd>
        </div>
      )}

      <div className="space-y-1">
        <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
          Status &amp; Visibility
        </dt>
        <dd className="flex flex-wrap items-center gap-2">
          <Badge variant="outline" className="font-pixel text-sm">
            {STATUS_LABELS[project.status]}
          </Badge>
          {project.visibility === "public" ? (
            <Badge variant="secondary" className="font-pixel text-sm">
              {project.license ? `${project.license} · Open Source` : "Public"}
            </Badge>
          ) : (
            <Badge
              variant="secondary"
              className="gap-1 font-pixel text-sm"
            >
              <Lock className="size-3" aria-hidden="true" />
              Sealed
            </Badge>
          )}
        </dd>
      </div>

      {hasStack && (
        <div className="space-y-1.5 sm:col-span-2">
          <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Stack
          </dt>
          <dd className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="border border-border/70 bg-surface-subtle/60 px-2 py-0.5 font-mono text-xs text-foreground/90"
              >
                {tech}
              </span>
            ))}
          </dd>
        </div>
      )}

      {hasLinks && (
        <div className="space-y-1.5 sm:col-span-2">
          <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Links
          </dt>
          <dd className="flex flex-wrap items-center gap-4">
            {project.links.live && (
              <ExternalLink
                href={project.links.live}
                className="group inline-flex min-h-11 sm:min-h-0 items-center gap-1.5 text-sm font-medium text-foreground hover:underline"
              >
                <Globe className="size-3.5 text-muted-foreground" aria-hidden="true" />
                <span>Live Deployment</span>
                <ArrowUpRight
                  className="size-3.5 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </ExternalLink>
            )}
            {githubLink && (
              <ExternalLink
                href={githubLink}
                className="group inline-flex min-h-11 sm:min-h-0 items-center gap-1.5 text-sm font-medium text-foreground hover:underline"
              >
                <SiGithub size={14} color="currentColor" aria-hidden="true" />
                <span>Source Repository</span>
                <ArrowUpRight
                  className="size-3.5 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </ExternalLink>
            )}
          </dd>
        </div>
      )}
    </dl>
  );
}
