import { Fragment } from "react";
import { Link } from "react-router";
import { publicProjects } from "@/data/projects";
import { technologyRows } from "@/data/technologies";
import type { Project, TechnologyRow } from "@/data/types";
import { getTechIconByKey } from "@/lib/tech-icons";

const AI_PROVEN_SLUGS = ["agent-office", "pearl", "parakh"] as const;

function getProvenProjects(
  row: TechnologyRow,
  explicitSlugs?: readonly string[],
): readonly Project[] {
  if (explicitSlugs) {
    return explicitSlugs
      .map((slug) => publicProjects.find((p) => p.slug === slug))
      .filter((p): p is Project => p !== undefined)
      .slice(0, 3);
  }

  const toolNames = new Set(row.items.map((item) => item.name.toLowerCase()));
  return publicProjects
    .filter((project) =>
      project.stack.some((tech) => toolNames.has(tech.toLowerCase())),
    )
    .slice(0, 3);
}

interface PositionCardProps {
  title: string;
  row: TechnologyRow;
  explicitSlugs?: readonly string[];
}

function PositionCard({ title, row, explicitSlugs }: PositionCardProps) {
  const proven = getProvenProjects(row, explicitSlugs);

  return (
    <div className="relative z-10 border-[3px] border-[var(--pixel-line)] bg-surface p-4 sm:p-5 space-y-3">
      <h3 className="font-pixel text-xl tracking-normal text-foreground">
        {title}
      </h3>

      <ul className="flex flex-wrap gap-1.5">
        {row.items.map((item) => {
          const icon = getTechIconByKey(
            "iconKey" in item ? item.iconKey : undefined,
            13,
          );
          return (
            <li
              key={item.name}
              className="inline-flex items-center gap-1.5 bg-surface-subtle px-2 py-0.5 font-mono text-xs text-foreground"
            >
              {icon}
              <span>{item.name}</span>
            </li>
          );
        })}
      </ul>

      {proven.length > 0 && (
        <p className="font-mono text-xs text-muted-foreground">
          <span>Proven in: </span>
          {proven.map((project, index) => (
            <Fragment key={project.slug}>
              {index > 0 && <span aria-hidden="true">, </span>}
              <Link
                to={`/projects/${project.slug}`}
                className="text-accent-primary underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {project.title}
              </Link>
            </Fragment>
          ))}
        </p>
      )}
    </div>
  );
}

export function FormationBoard() {
  const aiRow = technologyRows.find(
    (r) => r.label === "AI Systems & Orchestration",
  );
  const backendRow = technologyRows.find(
    (r) => r.label === "Backend & Infrastructure",
  );
  const nativeRow = technologyRows.find(
    (r) => r.label === "Native Desktop & Mobile",
  );
  const webRow = technologyRows.find((r) => r.label === "Frontend & Web");

  return (
    <div
      className="pixel-panel relative overflow-hidden p-4 sm:p-6 md:p-8"
      style={{
        backgroundImage:
          "repeating-linear-gradient(180deg, var(--grass) 0 48px, var(--grass-alt) 48px 96px)",
      }}
    >
      {/* Pitch markings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 border-[3px] border-[#fffaf0]/65"
      >
        {/* Top penalty box */}
        <div className="mx-auto h-16 w-1/2 border-x-[3px] border-b-[3px] border-[#fffaf0]/65" />

        {/* Halfway line & centre circle */}
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 border-t-[3px] border-[#fffaf0]/65" />
        <div className="absolute left-1/2 top-1/2 size-24 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-[#fffaf0]/65" />

        {/* Bottom penalty box */}
        <div className="absolute bottom-0 left-1/2 h-16 w-1/2 -translate-x-1/2 border-x-[3px] border-t-[3px] border-[#fffaf0]/65" />
      </div>

      {/* Three formation rows: Attack -> Midfield -> Defence */}
      <div className="relative z-10 flex flex-col gap-5 sm:gap-6">
        {aiRow && (
          <div className="mx-auto w-full max-w-xl">
            <PositionCard
              title="AI systems"
              row={aiRow}
              explicitSlugs={AI_PROVEN_SLUGS}
            />
          </div>
        )}

        {backendRow && (
          <div className="mx-auto w-full max-w-xl">
            <PositionCard
              title="Backend and infrastructure"
              row={backendRow}
            />
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {nativeRow && (
            <PositionCard title="Native desktop and mobile" row={nativeRow} />
          )}
          {webRow && <PositionCard title="Web" row={webRow} />}
        </div>
      </div>
    </div>
  );
}
