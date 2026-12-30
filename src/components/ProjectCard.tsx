import { Link } from "react-router";
import { ArrowRight, Globe, Lock } from "lucide-react";
import { SiGithub } from "@icons-pack/react-simple-icons";
import { CREATURES } from "@/art/creatures";
import { ExternalLink } from "@/components/ExternalLink";
import { PixelSprite } from "@/components/PixelSprite";
import { ProjectCover } from "@/components/ProjectCover";
import { Badge } from "@/components/ui/badge";
import type { Project } from "@/data/types";
import { typeBadges } from "@/lib/type-badges";

interface ProjectCardProps {
  project: Project;
  variant?: "featured" | "compact";
}

function StatusTag({ status }: { status: Project["status"] }) {
  if (status === "active") {
    return (
      <span className="inline-flex items-center gap-1.5 border border-[var(--accent-status)] bg-surface-subtle px-2 py-0.5 font-pixel text-sm text-[var(--accent-status)]">
        <span
          className="inline-block size-2 bg-[var(--accent-status)]"
          aria-hidden="true"
        />
        In play
      </span>
    );
  }

  return (
    <Badge variant="outline" className="font-pixel text-sm">
      {status === "shipped" ? "Shipped" : "Prototype"}
    </Badge>
  );
}

export function ProjectCard({
  project,
  variant = "featured",
}: ProjectCardProps) {
  const visibleStack = project.stack.slice(0, 4);
  const badges = typeBadges(project.stack);
  const isProprietary = project.visibility === "proprietary";
  const githubLink =
    project.visibility === "public" ? project.links.github : null;
  const creature = Object.hasOwn(CREATURES, project.slug)
    ? CREATURES[project.slug as keyof typeof CREATURES]
    : undefined;

  if (variant === "compact") {
    return (
      <article
        data-project-card=""
        className="pixel-panel pixel-link-panel group flex h-full flex-col justify-between gap-4 p-5"
      >
        <div className="space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 items-start gap-3">
              {creature && (
                <div className="shrink-0 pt-0.5">
                  <PixelSprite
                    sprite={creature}
                    scale={3}
                    solid={isProprietary ? "var(--pixel-line)" : undefined}
                  />
                </div>
              )}

              <div className="min-w-0 space-y-1.5">
                <h3 className="font-pixel text-xl tracking-normal text-foreground">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="transition-colors duration-150 hover:text-accent-primary focus-visible:outline-none focus-visible:underline"
                  >
                    {project.title}
                  </Link>
                </h3>
                <div className="flex flex-wrap items-center gap-1.5">
                  <StatusTag status={project.status} />
                  {isProprietary && (
                    <Badge
                      variant="secondary"
                      className="gap-1 font-pixel text-sm"
                    >
                      <Lock className="size-2.5" aria-hidden="true" />
                      Sealed
                    </Badge>
                  )}
                  {badges.map((badge) => (
                    <span
                      key={badge.type}
                      style={{
                        backgroundColor: badge.background,
                        color: badge.color,
                      }}
                      className="border border-[var(--pixel-line)] px-2 py-0.5 font-pixel text-sm leading-tight"
                    >
                      {badge.type}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {(project.links.live || githubLink) && (
              <div className="flex shrink-0 items-center gap-1">
                {project.links.live && (
                  <ExternalLink
                    href={project.links.live}
                    aria-label={`${project.title} live deployment`}
                    className="inline-flex size-11 sm:size-9 items-center justify-center border border-border bg-background text-muted-foreground transition-colors duration-150 hover:border-[var(--pixel-line)] hover:text-foreground"
                  >
                    <Globe className="size-4" aria-hidden="true" />
                  </ExternalLink>
                )}
                {githubLink && (
                  <ExternalLink
                    href={githubLink}
                    aria-label={`${project.title} GitHub repository`}
                    className="inline-flex size-11 sm:size-9 items-center justify-center border border-border bg-background text-muted-foreground transition-colors duration-150 hover:border-[var(--pixel-line)] hover:text-foreground"
                  >
                    <SiGithub size={15} color="currentColor" aria-hidden="true" />
                  </ExternalLink>
                )}
              </div>
            )}
          </div>

          <p className="text-sm leading-relaxed text-muted-foreground">
            {project.tagline}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-3">
          <div className="flex flex-wrap gap-1.5">
            {visibleStack.map((tech) => (
              <span
                key={tech}
                className="border border-border bg-surface-subtle px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
              >
                {tech}
              </span>
            ))}
          </div>

          <Link
            to={`/projects/${project.slug}`}
            className="group/link inline-flex min-h-11 sm:min-h-0 shrink-0 items-center gap-1 font-mono text-xs text-foreground transition-colors duration-150 hover:text-accent-primary"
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
      className="pixel-panel pixel-link-panel group flex flex-col gap-5 p-5 sm:p-6"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-12 sm:items-start">
        <Link
          to={`/projects/${project.slug}`}
          tabIndex={-1}
          aria-hidden="true"
          className="aspect-[16/10] w-full overflow-hidden border-2 border-[var(--pixel-line)] bg-surface-subtle sm:col-span-5"
        >
          <ProjectCover project={project} size="card" />
        </Link>

        <div className="flex min-w-0 flex-col justify-between gap-4 sm:col-span-7">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0 space-y-2">
                <div className="flex items-center gap-3">
                  {creature && project.image && !isProprietary && (
                    <div className="shrink-0">
                      <PixelSprite
                        sprite={creature}
                        scale={3}
                      />
                    </div>
                  )}
                  <h3 className="font-pixel text-2xl tracking-normal text-foreground">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="transition-colors duration-150 hover:text-accent-primary focus-visible:outline-none focus-visible:underline"
                    >
                      {project.title}
                    </Link>
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <StatusTag status={project.status} />
                  {isProprietary ? (
                    <Badge
                      variant="secondary"
                      className="gap-1 font-pixel text-sm"
                    >
                      <Lock className="size-2.5" aria-hidden="true" />
                      Sealed
                    </Badge>
                  ) : (
                    project.license && (
                      <Badge
                        variant="secondary"
                        className="font-pixel text-sm"
                      >
                        {project.license}
                      </Badge>
                    )
                  )}
                  {badges.map((badge) => (
                    <span
                      key={badge.type}
                      style={{
                        backgroundColor: badge.background,
                        color: badge.color,
                      }}
                      className="border border-[var(--pixel-line)] px-2 py-0.5 font-pixel text-sm leading-tight"
                    >
                      {badge.type}
                    </span>
                  ))}
                </div>
              </div>

              {(project.links.live || githubLink) && (
                <div className="flex shrink-0 items-center gap-1">
                  {project.links.live && (
                    <ExternalLink
                      href={project.links.live}
                      aria-label={`${project.title} live deployment`}
                      className="inline-flex size-11 sm:size-9 items-center justify-center border border-border bg-background text-muted-foreground transition-colors duration-150 hover:border-[var(--pixel-line)] hover:text-foreground"
                    >
                      <Globe className="size-4" aria-hidden="true" />
                    </ExternalLink>
                  )}
                  {githubLink && (
                    <ExternalLink
                      href={githubLink}
                      aria-label={`${project.title} GitHub repository`}
                      className="inline-flex size-11 sm:size-9 items-center justify-center border border-border bg-background text-muted-foreground transition-colors duration-150 hover:border-[var(--pixel-line)] hover:text-foreground"
                    >
                      <SiGithub size={15} color="currentColor" aria-hidden="true" />
                    </ExternalLink>
                  )}
                </div>
              )}
            </div>

            <p className="text-sm leading-relaxed text-muted-foreground">
              {project.tagline}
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
                  className="border border-border bg-surface-subtle px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                >
                  {tech}
                </span>
              ))}
            </div>

            <Link
              to={`/projects/${project.slug}`}
              className="group/link inline-flex min-h-11 sm:min-h-0 shrink-0 items-center gap-1.5 font-mono text-xs font-medium text-accent-primary transition-colors duration-150 hover:text-accent-primary-hover"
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
