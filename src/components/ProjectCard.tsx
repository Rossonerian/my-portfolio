import { Link } from "react-router";
import { ArrowRight, ArrowUpRight, Globe, Lock } from "lucide-react";
import { SiGithub } from "@icons-pack/react-simple-icons";
import GlareHover from "@/components/bits/GlareHover";
import SpotlightCard from "@/components/bits/SpotlightCard";
import { ExternalLink } from "@/components/ExternalLink";
import { ProjectCover } from "@/components/ProjectCover";
import { Badge } from "@/components/ui/badge";
import type { Project } from "@/data/types";
import { useIsTouch, useReducedMotion } from "@/lib/motion";

export function ProjectCard({ project }: { project: Project }) {
  const isTouch = useIsTouch();
  const reducedMotion = useReducedMotion();
  const visibleStack = project.stack.slice(0, 4);

  const previewContent = (
    <div className="relative h-full w-full overflow-hidden rounded-lg bg-surface-subtle">
      <div className="h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100">
        <ProjectCover project={project} size="card" />
      </div>
    </div>
  );

  return (
    <SpotlightCard
      data-project-card=""
      spotlightColor="var(--foreground)"
      intensity={isTouch || reducedMotion ? 0 : 0.16}
      borderGlow={isTouch || reducedMotion ? 0 : 0.25}
      spotlightSize={220}
      flare={false}
      className="group relative flex h-full w-full flex-col justify-between gap-4 rounded-xl! p-4! sm:p-5! transition-[border-color] duration-200 hover:border-foreground/25"
    >
      <div className="space-y-4">
        <div className="aspect-[16/10] w-full overflow-hidden rounded-lg border border-border/70 bg-surface-subtle">
          {isTouch || reducedMotion ? (
            previewContent
          ) : (
            <GlareHover
              width="100%"
              height="100%"
              borderRadius="0.5rem"
              borderColor="transparent"
              glareColor="var(--foreground)"
              glareOpacity={0.1}
              rimGlint={false}
              className="block! h-full w-full"
            >
              {previewContent}
            </GlareHover>
          )}
        </div>

        <div className="space-y-2">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-base font-medium tracking-tight text-foreground">
              <Link
                to={`/projects/${project.slug}`}
                className="inline-flex items-center gap-1 focus-visible:outline-none focus-visible:underline after:absolute after:inset-0 after:content-['']"
              >
                <span>{project.title}</span>
                <ArrowUpRight
                  className="size-3.5 shrink-0 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 group-focus-within:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </h3>

            {(project.links.live || project.links.github) && (
              <div className="relative z-10 flex shrink-0 items-center gap-1">
                {project.links.live && (
                  <ExternalLink
                    href={project.links.live}
                    aria-label={`${project.title} live site`}
                    className="inline-flex size-9 sm:size-7 items-center justify-center rounded-md text-muted-foreground transition-colors duration-150 hover:bg-surface-subtle hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
                  >
                    <Globe className="size-3.5" aria-hidden="true" />
                  </ExternalLink>
                )}
                {project.links.github && (
                  <ExternalLink
                    href={project.links.github}
                    aria-label={`${project.title} GitHub repository`}
                    className="inline-flex size-9 sm:size-7 items-center justify-center rounded-md text-muted-foreground transition-colors duration-150 hover:bg-surface-subtle hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
                  >
                    <SiGithub size={14} color="currentColor" aria-hidden="true" />
                  </ExternalLink>
                )}
              </div>
            )}
          </div>

          <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {project.description}
          </p>
        </div>
      </div>

      <div className="flex items-end justify-between gap-2 pt-1">
        <div className="flex flex-wrap gap-1.5">
          {project.visibility !== "public" && (
            <Badge variant="secondary" className="gap-1 font-mono text-[11px]">
              <Lock className="size-2.5" aria-hidden="true" />
              {project.visibility === "proprietary" ? "Proprietary" : "Private"}
            </Badge>
          )}
          {visibleStack.map((tech) => (
            <span
              key={tech}
              className="rounded border border-border/70 bg-surface-subtle/60 px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
            >
              {tech}
            </span>
          ))}
        </div>

        <span
          className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-muted-foreground transition-colors duration-150 group-hover:text-foreground"
          aria-hidden="true"
        >
          <span>Read docs</span>
          <ArrowRight className="size-3 transition-transform duration-150 group-hover:translate-x-0.5" />
        </span>
      </div>
    </SpotlightCard>
  );
}
