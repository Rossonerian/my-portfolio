import { Link } from "react-router";
import { ArrowRight, Globe, Lock } from "lucide-react";
import { SiGithub } from "@icons-pack/react-simple-icons";
import { ExternalLink } from "@/components/ExternalLink";
import { ProjectCover } from "@/components/ProjectCover";
import { Badge } from "@/components/ui/badge";
import type { Project } from "@/data/types";

const STATUS_LABEL: Record<Project["status"], string> = {
  active: "Active",
  shipped: "Shipped",
  prototype: "Prototype",
};

interface ProjectCardProps {
  project: Project;
  variant?: "featured" | "compact";
}

export function ProjectCard({
  project,
  variant = "featured",
}: ProjectCardProps) {
  const visibleStack = project.stack.slice(0, 4);

  if (variant === "compact") {
    return (
      <article
        data-project-card=""
        className="hover-border-lift group flex h-full flex-col justify-between gap-4 rounded-xl border border-border bg-surface p-5"
      >
        <div className="space-y-2.5">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1 min-w-0">
              <h3 className="text-base font-medium tracking-tight text-foreground">
                <Link
                  to={`/projects/${project.slug}`}
                  className="hover:text-accent-primary transition-colors duration-150 focus-visible:outline-none focus-visible:underline"
                >
                  {project.title}
                </Link>
              </h3>
              <div className="flex flex-wrap items-center gap-1.5">
                <Badge variant="outline" className="font-mono text-[11px]">
                  {STATUS_LABEL[project.status]}
                </Badge>
                {project.visibility === "proprietary" && (
                  <Badge variant="secondary" className="gap-1 font-mono text-[11px]">
                    <Lock className="size-2.5" aria-hidden="true" />
                    Proprietary
                  </Badge>
                )}
              </div>
            </div>

            {(project.links.live || project.links.github) && (
              <div className="flex shrink-0 items-center gap-1">
                {project.links.live && (
                  <ExternalLink
                    href={project.links.live}
                    aria-label={`${project.title} live deployment`}
                    className="inline-flex size-11 sm:size-9 items-center justify-center rounded-md text-muted-foreground transition-colors duration-150 hover:bg-surface-subtle hover:text-foreground"
                  >
                    <Globe className="size-4" aria-hidden="true" />
                  </ExternalLink>
                )}
                {project.links.github && (
                  <ExternalLink
                    href={project.links.github}
                    aria-label={`${project.title} GitHub repository`}
                    className="inline-flex size-11 sm:size-9 items-center justify-center rounded-md text-muted-foreground transition-colors duration-150 hover:bg-surface-subtle hover:text-foreground"
                  >
                    <SiGithub size={15} color="currentColor" aria-hidden="true" />
                  </ExternalLink>
                )}
              </div>
            )}
          </div>

          <p className="text-sm leading-relaxed text-muted-foreground">
            {project.description}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-3">
          <div className="flex flex-wrap gap-1.5">
            {visibleStack.map((tech) => (
              <span
                key={tech}
                className="rounded border border-border bg-surface-subtle px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
              >
                {tech}
              </span>
            ))}
          </div>

          <Link
            to={`/projects/${project.slug}`}
            className="group/link inline-flex shrink-0 items-center gap-1 font-mono text-xs text-foreground transition-colors duration-150 hover:text-accent-primary"
          >
            <span>Details</span>
            <ArrowRight
              className="size-3.5 transition-transform duration-150 group-hover/link:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </article>
    );
  }

  return (
    <article
      data-project-card=""
      className="hover-border-lift group flex flex-col gap-5 rounded-xl border border-border bg-surface p-5 sm:p-6"
    >
      <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:items-start">
        <Link
          to={`/projects/${project.slug}`}
          tabIndex={-1}
          aria-hidden="true"
          className="aspect-[16/10] w-full overflow-hidden rounded-lg border border-border bg-surface-subtle md:col-span-5"
        >
          <ProjectCover project={project} size="card" />
        </Link>

        <div className="flex min-w-0 flex-col justify-between gap-4 md:col-span-7">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1 min-w-0">
                <h3 className="text-lg font-semibold tracking-tight text-foreground">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="transition-colors duration-150 hover:text-accent-primary focus-visible:outline-none focus-visible:underline"
                  >
                    {project.title}
                  </Link>
                </h3>
                <div className="flex flex-wrap items-center gap-1.5">
                  <Badge variant="outline" className="font-mono text-[11px]">
                    {STATUS_LABEL[project.status]}
                  </Badge>
                  {project.visibility === "proprietary" ? (
                    <Badge variant="secondary" className="gap-1 font-mono text-[11px]">
                      <Lock className="size-2.5" aria-hidden="true" />
                      Proprietary
                    </Badge>
                  ) : (
                    project.license && (
                      <Badge variant="secondary" className="font-mono text-[11px]">
                        {project.license}
                      </Badge>
                    )
                  )}
                </div>
              </div>

              {(project.links.live || project.links.github) && (
                <div className="flex shrink-0 items-center gap-1">
                  {project.links.live && (
                    <ExternalLink
                      href={project.links.live}
                      aria-label={`${project.title} live deployment`}
                      className="inline-flex size-11 sm:size-9 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-colors duration-150 hover:border-border-strong hover:text-foreground"
                    >
                      <Globe className="size-4" aria-hidden="true" />
                    </ExternalLink>
                  )}
                  {project.links.github && (
                    <ExternalLink
                      href={project.links.github}
                      aria-label={`${project.title} GitHub repository`}
                      className="inline-flex size-11 sm:size-9 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-colors duration-150 hover:border-border-strong hover:text-foreground"
                    >
                      <SiGithub size={15} color="currentColor" aria-hidden="true" />
                    </ExternalLink>
                  )}
                </div>
              )}
            </div>

            <p className="text-sm leading-relaxed text-muted-foreground">
              {project.description}
            </p>

            <p className="text-xs leading-relaxed text-foreground/85">
              <span className="font-medium text-foreground">Contribution:</span>{" "}
              {project.contribution}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-3">
            <div className="flex flex-wrap gap-1.5">
              {visibleStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-border bg-surface-subtle px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                >
                  {tech}
                </span>
              ))}
            </div>

            <Link
              to={`/projects/${project.slug}`}
              className="group/link inline-flex shrink-0 items-center gap-1.5 font-mono text-xs font-medium text-accent-primary transition-colors duration-150 hover:text-accent-primary-hover"
            >
              <span>Read case study</span>
              <ArrowRight
                className="size-3.5 transition-transform duration-150 group-hover/link:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
