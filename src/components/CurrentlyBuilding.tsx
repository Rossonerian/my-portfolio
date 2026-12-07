import { Link } from "react-router";
import { ArrowRight, Globe, Lock } from "lucide-react";
import { SiGithub } from "@icons-pack/react-simple-icons";
import { ExternalLink } from "@/components/ExternalLink";
import { Reveal } from "@/components/Reveal";
import { InlineBadge } from "@/components/TextHighlights";
import { Badge } from "@/components/ui/badge";
import { BentoCard, BentoGrid } from "@/components/ui/bento-grid";
import { BorderBeam } from "@/components/ui/border-beam";
import { TerminalPreview } from "@/components/ui/terminal-preview";
import { projects } from "@/data/projects";
import type { Project } from "@/data/types";

function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function CurrentlyBuilding() {
  const karmi = getProject("karmi");
  const rosso = getProject("rosso-stack");
  const office = getProject("agent-office");
  const lclock = getProject("lclock");

  return (
    <Reveal>
      <BentoGrid>
        {karmi && (
          <BentoCard className="md:col-span-4 gap-4">
            <BorderBeam />
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <InlineBadge tone="emerald">Active</InlineBadge>
                  <Badge variant="secondary" className="gap-1 font-mono text-[11px]">
                    <Lock className="size-3" aria-hidden="true" />
                    Proprietary
                  </Badge>
                </div>

                {karmi.links.live && (
                  <ExternalLink
                    href={karmi.links.live}
                    aria-label="Open ai.karmi.app live deployment"
                    className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground transition-colors duration-150 hover:text-foreground"
                  >
                    <Globe className="size-3.5" aria-hidden="true" />
                    <span>ai.karmi.app</span>
                  </ExternalLink>
                )}
              </div>

              <div className="space-y-1.5">
                <h3 className="text-base sm:text-lg font-semibold tracking-tight text-foreground">
                  {karmi.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {karmi.description}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-border/60 pt-3">
              <span className="font-mono text-[11px] text-muted-foreground">
                {karmi.stack.join(" · ")}
              </span>
              <Link
                to={`/projects/${karmi.slug}`}
                className="group inline-flex shrink-0 items-center gap-1 font-mono text-xs text-foreground transition-opacity duration-150 hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
              >
                <span>Overview</span>
                <ArrowRight
                  className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </BentoCard>
        )}

        {rosso && (
          <BentoCard className="md:col-span-2 gap-4">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <InlineBadge tone="indigo">Active</InlineBadge>
                <Badge variant="secondary" className="gap-1 font-mono text-[11px]">
                  <Lock className="size-3" aria-hidden="true" />
                  Private
                </Badge>
              </div>

              <div className="space-y-1.5">
                <h3 className="text-base font-semibold tracking-tight text-foreground">
                  {rosso.title}
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-muted-foreground">
                  {rosso.tagline}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 border-t border-border/60 pt-3">
              <span className="font-mono text-[11px] text-muted-foreground">
                {rosso.stack.join(" · ")}
              </span>
              <Link
                to={`/projects/${rosso.slug}`}
                className="group inline-flex shrink-0 items-center gap-1 font-mono text-xs text-foreground transition-opacity duration-150 hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
              >
                <span>Notes</span>
                <ArrowRight
                  className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </BentoCard>
        )}

        {office && (
          <BentoCard className="md:col-span-4 gap-4">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <InlineBadge tone="emerald">Active</InlineBadge>
                  <Badge variant="outline" className="font-mono text-[11px]">
                    {office.license ?? "Open Source"}
                  </Badge>
                </div>

                {office.links.github && (
                  <ExternalLink
                    href={office.links.github}
                    aria-label="office_mode on GitHub"
                    className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground transition-colors duration-150 hover:text-foreground"
                  >
                    <SiGithub size={13} color="currentColor" aria-hidden="true" />
                    <span>GitHub</span>
                  </ExternalLink>
                )}
              </div>

              <div className="space-y-1">
                <h3 className="text-base sm:text-lg font-semibold tracking-tight text-foreground">
                  {office.title}
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-muted-foreground">
                  {office.tagline}
                </p>
              </div>

              {office.docs?.quickstart && (
                <TerminalPreview
                  title="homebrew"
                  commands={office.docs.quickstart}
                />
              )}
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-border/60 pt-3">
              <span className="font-mono text-[11px] text-muted-foreground">
                {office.stack.join(" · ")}
              </span>
              <Link
                to={`/projects/${office.slug}`}
                className="group inline-flex shrink-0 items-center gap-1 font-mono text-xs text-foreground transition-opacity duration-150 hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
              >
                <span>Read docs</span>
                <ArrowRight
                  className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </BentoCard>
        )}

        {lclock && (
          <BentoCard className="md:col-span-2 gap-4">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <InlineBadge tone="amber">Active</InlineBadge>
                {lclock.links.github && (
                  <ExternalLink
                    href={lclock.links.github}
                    aria-label="Lclock GitHub repository"
                    className="text-muted-foreground transition-colors duration-150 hover:text-foreground"
                  >
                    <SiGithub size={14} color="currentColor" aria-hidden="true" />
                  </ExternalLink>
                )}
              </div>

              <div className="space-y-1.5">
                <h3 className="text-base font-semibold tracking-tight text-foreground">
                  {lclock.title}
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-muted-foreground">
                  {lclock.description}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 border-t border-border/60 pt-3">
              <span className="font-mono text-[11px] text-muted-foreground truncate">
                {lclock.stack.slice(0, 2).join(" · ")}
              </span>
              <Link
                to={`/projects/${lclock.slug}`}
                className="group inline-flex shrink-0 items-center gap-1 font-mono text-xs text-foreground transition-opacity duration-150 hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
              >
                <span>Docs</span>
                <ArrowRight
                  className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </BentoCard>
        )}
      </BentoGrid>
    </Reveal>
  );
}
