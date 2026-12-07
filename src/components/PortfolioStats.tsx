import { useMemo, useState } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import CountUp from "@/components/bits/CountUp";
import { GithubGraph } from "@/components/GithubGraph";
import { Reveal } from "@/components/Reveal";
import { InlineBadge } from "@/components/TextHighlights";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { highlights } from "@/data/highlights";
import { projects } from "@/data/projects";
import { githubSnapshot, languageBreakdown } from "@/data/stats";
import { technologyRows } from "@/data/technologies";
import { EASE_OUT, useReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

const BAR_ACCENTS = [
  "var(--accent-indigo)",
  "var(--accent-emerald)",
  "var(--accent-sky)",
  "var(--accent-amber)",
  "var(--accent-rose)",
  "var(--accent-indigo)",
] as const;

export function PortfolioStats() {
  const reducedMotion = useReducedMotion();
  const [hoveredLang, setHoveredLang] = useState<string | null>(null);

  const totalTechCount = useMemo(
    () => technologyRows.reduce((sum, row) => sum + row.items.length, 0),
    [],
  );

  const topProjectTechs = useMemo(() => {
    const counts = new Map<string, number>();
    for (const project of projects) {
      for (const tech of project.stack) {
        counts.set(tech, (counts.get(tech) ?? 0) + 1);
      }
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 6)
      .map(([name, count], index) => ({
        name,
        count,
        colorVar: BAR_ACCENTS[index % BAR_ACCENTS.length],
      }));
  }, []);

  const maxTechCount = topProjectTechs[0]?.count ?? 1;

  const kpis = [
    {
      label: "Shipped Projects",
      value: projects.length,
      note: `${projects.filter((p) => p.featured).length} featured builds`,
      dotClass: "bg-accent-indigo",
    },
    {
      label: "Stack & Tools",
      value: totalTechCount,
      note: `${technologyRows.length} domains`,
      dotClass: "bg-accent-emerald",
    },
    {
      label: "Highlights & Roles",
      value: highlights.length,
      note: "Leadership & hackathons",
      dotClass: "bg-accent-amber",
    },
    {
      label: "GitHub Contributions",
      value: githubSnapshot.contributions,
      note: `${githubSnapshot.activeDays} active days`,
      dotClass: "bg-accent-sky",
    },
  ] as const;

  return (
    <Reveal className="space-y-6">
      {/* KPI Stat Cards */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {kpis.map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-xl border border-border bg-surface p-4 space-y-1.5 transition-[border-color] duration-150 hover:border-foreground/25"
          >
            <div className="flex items-center gap-2">
              <span
                className={cn("size-1.5 rounded-full shrink-0", kpi.dotClass)}
                aria-hidden="true"
              />
              <span className="font-mono text-[11px] text-muted-foreground truncate">
                {kpi.label}
              </span>
            </div>
            <p className="font-mono text-2xl font-semibold tracking-tight tabular-nums text-foreground">
              {reducedMotion ? (
                kpi.value.toLocaleString()
              ) : (
                <CountUp to={kpi.value} separator="," duration={1.1} />
              )}
            </p>
            <p className="font-mono text-[11px] text-muted-foreground">
              {kpi.note}
            </p>
          </div>
        ))}
      </div>

      {/* Tabbed Visuals: Charts & Stack vs GitHub Activity */}
      <Tabs defaultValue="charts" className="space-y-4">
        <TabsList>
          <TabsTrigger value="charts">Charts &amp; Stack</TabsTrigger>
          <TabsTrigger value="github">GitHub Activity</TabsTrigger>
        </TabsList>

        <TabsContent value="charts">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {/* Language Breakdown */}
            <div className="rounded-xl border border-border bg-surface p-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-medium text-foreground">
                    GitHub Language Share
                  </h3>
                  <p className="font-mono text-[11px] text-muted-foreground">
                    {githubSnapshot.publicRepos} public repos · {githubSnapshot.followers} followers
                  </p>
                </div>
                <InlineBadge tone="indigo">Profile</InlineBadge>
              </div>

              <div
                className="flex h-3 w-full overflow-hidden rounded-full bg-surface-subtle p-0.5 gap-0.5"
                role="img"
                aria-label="GitHub language distribution bar chart"
              >
                {languageBreakdown.map((lang) => {
                  const dimmed =
                    hoveredLang !== null && hoveredLang !== lang.name;
                  return reducedMotion ? (
                    <div
                      key={lang.name}
                      className="h-full first:rounded-l-full last:rounded-r-full transition-opacity duration-150"
                      style={{
                        width: `${lang.percent}%`,
                        backgroundColor: lang.colorVar,
                        opacity: dimmed ? 0.35 : 1,
                      }}
                    />
                  ) : (
                    <motion.div
                      key={lang.name}
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.55, ease: EASE_OUT }}
                      className="h-full origin-left first:rounded-l-full last:rounded-r-full transition-opacity duration-150"
                      style={{
                        width: `${lang.percent}%`,
                        backgroundColor: lang.colorVar,
                        opacity: dimmed ? 0.35 : 1,
                      }}
                    />
                  );
                })}
              </div>

              <div className="grid grid-cols-2 gap-x-4 gap-y-2 pt-1">
                {languageBreakdown.map((lang) => (
                  <button
                    key={lang.name}
                    type="button"
                    onMouseEnter={() => setHoveredLang(lang.name)}
                    onMouseLeave={() => setHoveredLang(null)}
                    onFocus={() => setHoveredLang(lang.name)}
                    onBlur={() => setHoveredLang(null)}
                    className={cn(
                      "flex items-center justify-between gap-2 rounded border px-1.5 py-0.5 text-left text-xs transition-colors duration-150 hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer",
                      hoveredLang === lang.name
                        ? "border-border bg-surface-subtle"
                        : "border-transparent",
                    )}
                  >
                    <span className="inline-flex items-center gap-2 min-w-0">
                      <span
                        className="size-2 rounded-full shrink-0"
                        style={{ backgroundColor: lang.colorVar }}
                        aria-hidden="true"
                      />
                      <span className="truncate text-foreground">{lang.name}</span>
                    </span>
                    <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
                      {lang.percent}%
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Top Technologies Across Projects */}
            <div className="rounded-xl border border-border bg-surface p-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-medium text-foreground">
                    Stack Frequency in Builds
                  </h3>
                  <p className="font-mono text-[11px] text-muted-foreground">
                    Click any bar to filter projects
                  </p>
                </div>
                <InlineBadge tone="emerald">Interactive</InlineBadge>
              </div>

              <div className="space-y-2.5">
                {topProjectTechs.map((tech, index) => {
                  const widthPct = Math.round((tech.count / maxTechCount) * 100);
                  return (
                    <Link
                      key={tech.name}
                      to={`/projects?tag=${encodeURIComponent(tech.name)}`}
                      className="group block space-y-1 rounded-md px-1 py-0.5 transition-colors duration-150 hover:bg-surface-subtle/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-mono text-foreground group-hover:underline">
                          {tech.name}
                        </span>
                        <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
                          {tech.count} {tech.count === 1 ? "build" : "builds"}
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-surface-subtle">
                        {reducedMotion ? (
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${widthPct}%`,
                              backgroundColor: tech.colorVar,
                            }}
                          />
                        ) : (
                          <motion.div
                            initial={{ scaleX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true, amount: 0.4 }}
                            transition={{
                              duration: 0.5,
                              delay: index * 0.05,
                              ease: EASE_OUT,
                            }}
                            className="h-full origin-left rounded-full"
                            style={{
                              width: `${widthPct}%`,
                              backgroundColor: tech.colorVar,
                            }}
                          />
                        )}
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="github">
          <GithubGraph />
        </TabsContent>
      </Tabs>
    </Reveal>
  );
}
