import { Link } from "react-router";
import { ArrowRight, Globe, Lock } from "lucide-react";
import { SiGithub } from "@icons-pack/react-simple-icons";
import { ExternalLink } from "@/components/ExternalLink";
import { Badge } from "@/components/ui/badge";
import { currentlyBuildingProjects } from "@/data/projects";

export function CurrentlyBuilding() {
  if (currentlyBuildingProjects.length === 0) {
    return null;
  }

  return (
    <div className="divide-y divide-border border-y border-border">
      {currentlyBuildingProjects.map((project) => (
        <div
          key={project.slug}
          className="flex flex-col gap-3 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
        >
          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <Link
                to={`/projects/${project.slug}`}
                className="text-sm sm:text-base font-medium tracking-tight text-foreground transition-colors duration-150 hover:text-accent-primary"
              >
                {project.title}
              </Link>
              {project.visibility === "proprietary" && (
                <Badge variant="secondary" className="gap-1 font-mono text-[11px]">
                  <Lock className="size-2.5" aria-hidden="true" />
                  Proprietary
                </Badge>
              )}
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {project.tagline}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-3 font-mono text-xs text-muted-foreground">
            {project.links.live && (
              <ExternalLink
                href={project.links.live}
                aria-label={`${project.title} live site`}
                className="inline-flex items-center gap-1 transition-colors duration-150 hover:text-foreground"
              >
                <Globe className="size-3.5" aria-hidden="true" />
                <span>Live</span>
              </ExternalLink>
            )}
            {project.links.github && (
              <ExternalLink
                href={project.links.github}
                aria-label={`${project.title} GitHub repo`}
                className="inline-flex items-center gap-1 transition-colors duration-150 hover:text-foreground"
              >
                <SiGithub size={13} color="currentColor" aria-hidden="true" />
                <span>Repo</span>
              </ExternalLink>
            )}
            <Link
              to={`/projects/${project.slug}`}
              className="group inline-flex items-center gap-1 text-foreground transition-colors duration-150 hover:text-accent-primary"
            >
              <span>Case study</span>
              <ArrowRight
                className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}
