import { useMemo } from "react";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import LogoLoop, { type LogoItem } from "@/components/bits/LogoLoop";
import { SectionHeader } from "@/components/layout/PageHeader";
import { Reveal } from "@/components/Reveal";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { projects } from "@/data/projects";
import { technologyRows } from "@/data/technologies";
import type { Project, TechnologyItem } from "@/data/types";
import { useIsTouch, useReducedMotion } from "@/lib/motion";
import { getTechIconByKey } from "@/lib/tech-icons";

function TechPillContent({ item }: { item: TechnologyItem }) {
  const icon = getTechIconByKey(item.iconKey, 13);
  return (
    <span className="inline-flex items-center gap-2 rounded-md border border-border/70 bg-surface-subtle/60 px-3 py-1.5 text-xs font-mono text-foreground/90 whitespace-nowrap transition-colors duration-150 hover:border-foreground/25">
      {icon}
      <span>{item.name}</span>
    </span>
  );
}

function TechPill({
  item,
  relatedProjects,
  isTouch,
}: {
  item: TechnologyItem;
  relatedProjects: readonly Project[];
  isTouch: boolean;
}) {
  if (isTouch || relatedProjects.length === 0) {
    return <TechPillContent item={item} />;
  }

  return (
    <HoverCard openDelay={160} closeDelay={80}>
      <HoverCardTrigger asChild>
        <span className="inline-flex cursor-default">
          <TechPillContent item={item} />
        </span>
      </HoverCardTrigger>
      <HoverCardContent align="start" className="w-60 p-3">
        <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground mb-1.5">
          Used in
        </p>
        <ul className="space-y-1">
          {relatedProjects.map((project) => (
            <li key={project.slug} className="text-xs text-foreground">
              <span className="font-medium">{project.title}</span>
            </li>
          ))}
        </ul>
      </HoverCardContent>
    </HoverCard>
  );
}

export function TechMarquee() {
  const reducedMotion = useReducedMotion();
  const isTouch = useIsTouch();

  const projectsByTech = useMemo(() => {
    const map = new Map<string, Project[]>();
    const featuredProjects = projects.filter((p) => p.featured);

    for (const row of technologyRows) {
      for (const item of row.items) {
        const key = item.name.toLowerCase();
        const matches = featuredProjects.filter((project) =>
          project.stack.some((tech) => tech.toLowerCase() === key),
        );
        map.set(key, matches);
      }
    }
    return map;
  }, []);

  return (
    <Reveal className="space-y-6">
      <SectionHeader
        kicker="02 / Stack & Setup"
        title="Technologies & Daily Tooling"
        action={{ label: "Full /uses setup", to: "/uses" }}
      />

      <div className="space-y-5">
        {technologyRows.map((row, rowIndex) => {
          const logos: LogoItem[] = row.items.map((item) => ({
            node: (
              <TechPill
                item={item}
                relatedProjects={
                  projectsByTech.get(item.name.toLowerCase()) ?? []
                }
                isTouch={isTouch}
              />
            ),
            title: item.name,
            ariaLabel: item.name,
          }));

          return (
            <div key={row.label} className="space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                {row.label}
              </p>

              {reducedMotion ? (
                <div className="flex flex-wrap gap-2">
                  {row.items.map((item) => (
                    <TechPill
                      key={item.name}
                      item={item}
                      relatedProjects={
                        projectsByTech.get(item.name.toLowerCase()) ?? []
                      }
                      isTouch={isTouch}
                    />
                  ))}
                </div>
              ) : (
                <LogoLoop
                  logos={logos}
                  speed={rowIndex === 1 ? 24 : 28}
                  direction={rowIndex % 2 === 1 ? "right" : "left"}
                  pauseOnHover
                  hoverSpeed={0}
                  fadeOut
                  fadeOutWidth={0.08}
                  gap={10}
                  logoHeight={30}
                  draggable={false}
                  intro={false}
                  ariaLabel={`${row.label} technologies`}
                  className="py-1"
                />
              )}
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border/70 bg-surface/70 px-4 py-3 text-xs">
        <p className="font-mono text-muted-foreground">
          <span className="text-foreground">Daily driver:</span> Arch Linux ·
          Zed · Ghostty · Lenovo LOQ · Pixel 9a
        </p>
        <Link
          to="/uses"
          className="group inline-flex items-center gap-1 font-mono text-foreground transition-opacity duration-150 hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
        >
          <span>Explore /uses</span>
          <ArrowRight
            className="size-3 transition-transform duration-150 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </Reveal>
  );
}
