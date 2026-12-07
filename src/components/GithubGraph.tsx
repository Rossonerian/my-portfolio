import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ChevronDown, GitFork, Star } from "lucide-react";
import CountUp from "@/components/bits/CountUp";
import { ExternalLink } from "@/components/ExternalLink";
import { Reveal } from "@/components/Reveal";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { profile } from "@/data/profile";
import { fetchWithCache } from "@/lib/cache";
import { EASE_OUT, useReducedMotion } from "@/lib/motion";

type ContributionLevel =
  | "NONE"
  | "FIRST_QUARTILE"
  | "SECOND_QUARTILE"
  | "THIRD_QUARTILE"
  | "FOURTH_QUARTILE";

interface ContributionDay {
  date: string;
  contributionCount: number;
  contributionLevel: ContributionLevel;
}

interface ContributionWeek {
  contributionDays: ContributionDay[];
}

interface TopRepo {
  name: string;
  description: string | null;
  url: string;
  stars: number;
  forks: number;
  language: string | null;
  languageColor: string | null;
}

interface GithubApiSuccess {
  available: true;
  total: number;
  weeks: ContributionWeek[];
  topRepos: TopRepo[];
}

type GithubApiResponse = GithubApiSuccess | { available: false };

const GRID_WEEKS = 53;
const GRID_DAYS = 7;

const EMPTY_WEEKS: ContributionWeek[] = Array.from(
  { length: GRID_WEEKS },
  () => ({
    contributionDays: Array.from({ length: GRID_DAYS }, () => ({
      date: "",
      contributionCount: 0,
      contributionLevel: "NONE" as const,
    })),
  }),
);

const LEVEL_CLASSES: Record<ContributionLevel, string> = {
  NONE: "bg-surface-subtle border border-border/60",
  FIRST_QUARTILE: "bg-accent-status/25 border border-accent-status/20",
  SECOND_QUARTILE: "bg-accent-status/50 border border-accent-status/30",
  THIRD_QUARTILE: "bg-accent-status/75 border border-accent-status/40",
  FOURTH_QUARTILE: "bg-accent-status border border-accent-status/50",
};

const LEGEND_LEVELS: readonly ContributionLevel[] = [
  "NONE",
  "FIRST_QUARTILE",
  "SECOND_QUARTILE",
  "THIRD_QUARTILE",
  "FOURTH_QUARTILE",
];

function formatDateLabel(dateStr: string): string {
  const date = new Date(`${dateStr}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

function getMonthLabels(weeks: ContributionWeek[]): { weekIndex: number; label: string }[] {
  const labels: { weekIndex: number; label: string }[] = [];
  let lastMonth = -1;

  weeks.forEach((week, index) => {
    const firstValidDay = week.contributionDays.find((d) => Boolean(d.date));
    if (!firstValidDay) return;
    const parsed = new Date(`${firstValidDay.date}T00:00:00Z`);
    if (Number.isNaN(parsed.getTime())) return;
    const month = parsed.getUTCMonth();
    if (month !== lastMonth) {
      labels.push({
        weekIndex: index,
        label: parsed.toLocaleDateString("en-US", {
          month: "short",
          timeZone: "UTC",
        }),
      });
      lastMonth = month;
    }
  });

  return labels;
}

export function GithubGraph() {
  const reducedMotion = useReducedMotion();
  const scrollRef = useRef<HTMLDivElement>(null);
  const cellRefs = useRef<(HTMLButtonElement | null)[][]>([]);
  const shouldFetchLive =
    import.meta.env.PROD || import.meta.env.VITE_GITHUB_LIVE === "true";

  const [data, setData] = useState<GithubApiSuccess | null>(null);
  const [loading, setLoading] = useState(shouldFetchLive);
  const [reposOpen, setReposOpen] = useState(false);
  const [activeCell, setActiveCell] = useState<{ week: number; day: number }>({
    week: 0,
    day: 0,
  });

  useEffect(() => {
    if (!shouldFetchLive) return;
    let cancelled = false;

    fetchWithCache<GithubApiResponse | null>(
      "github_contributions",
      async () => {
        const res = await fetch("/api/github");
        return res.ok ? ((await res.json()) as GithubApiResponse) : null;
      },
      15 * 60 * 1000,
    )
      .then((payload) => {
        if (cancelled) return;
        if (payload && payload.available) {
          setData(payload);
          const lastWeekIndex = Math.max(0, payload.weeks.length - 1);
          const lastDayIndex = Math.max(
            0,
            (payload.weeks[lastWeekIndex]?.contributionDays.length ?? 1) - 1,
          );
          setActiveCell({ week: lastWeekIndex, day: lastDayIndex });
        }
      })
      .catch(() => {
        // Silent fallback to neutral empty grid
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [shouldFetchLive]);

  const weeks = data ? data.weeks : EMPTY_WEEKS;
  const monthLabels = useMemo(
    () => (data ? getMonthLabels(data.weeks) : []),
    [data],
  );

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;
    container.scrollLeft = container.scrollWidth - container.clientWidth;
  }, [weeks.length]);

  const moveFocus = (nextWeek: number, nextDay: number) => {
    const clampedWeek = Math.max(0, Math.min(weeks.length - 1, nextWeek));
    const daysInWeek = weeks[clampedWeek]?.contributionDays.length ?? GRID_DAYS;
    const clampedDay = Math.max(0, Math.min(daysInWeek - 1, nextDay));
    setActiveCell({ week: clampedWeek, day: clampedDay });
    cellRefs.current[clampedWeek]?.[clampedDay]?.focus();
  };

  const handleCellKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    weekIndex: number,
    dayIndex: number,
  ) => {
    switch (e.key) {
      case "ArrowRight":
        e.preventDefault();
        moveFocus(weekIndex + 1, dayIndex);
        break;
      case "ArrowLeft":
        e.preventDefault();
        moveFocus(weekIndex - 1, dayIndex);
        break;
      case "ArrowDown":
        e.preventDefault();
        moveFocus(weekIndex, dayIndex + 1);
        break;
      case "ArrowUp":
        e.preventDefault();
        moveFocus(weekIndex, dayIndex - 1);
        break;
      default:
        break;
    }
  };

  return (
    <Reveal>
      <div className="rounded-xl border border-border bg-surface p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-baseline gap-2 text-sm">
            {loading ? (
              <Skeleton className="h-4 w-44" />
            ) : data ? (
              <>
                <span className="inline-block min-w-[4ch] font-mono font-medium tabular-nums text-foreground">
                  <CountUp to={data.total} duration={0.8} separator="," />
                </span>
                <span className="text-muted-foreground">
                  contributions in the last year
                </span>
              </>
            ) : (
              <span className="font-mono text-xs text-muted-foreground">
                @{profile.githubHandle} · GitHub activity
              </span>
            )}
          </div>

          <ExternalLink
            href={profile.githubUrl}
            className="group inline-flex items-center gap-1 font-mono text-xs text-muted-foreground transition-colors duration-150 hover:text-foreground"
          >
            <span>View on GitHub</span>
            <ArrowUpRight
              className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </ExternalLink>
        </div>

        <TooltipProvider delayDuration={120}>
          <div
            ref={scrollRef}
            className="overflow-x-auto pb-1"
          >
            <div className="inline-block min-w-max">
              {monthLabels.length > 0 && (
                <div
                  className="relative mb-1.5 h-3.5 font-mono text-[10px] text-muted-foreground"
                  aria-hidden="true"
                >
                  {monthLabels.map(({ weekIndex, label }) => (
                    <span
                      key={`${label}-${weekIndex}`}
                      className="absolute top-0"
                      style={{ left: `${weekIndex * 14}px` }}
                    >
                      {label}
                    </span>
                  ))}
                </div>
              )}

              <div
                className="flex gap-[3px]"
                role={data ? "grid" : undefined}
                aria-label={data ? "GitHub contribution activity" : undefined}
                aria-hidden={!data || undefined}
              >
                {weeks.map((week, weekIndex) => (
                  <div
                    key={weekIndex}
                    className="flex flex-col gap-[3px]"
                    role={data ? "row" : undefined}
                  >
                    {week.contributionDays.map((day, dayIndex) => {
                      const levelClass = LEVEL_CLASSES[day.contributionLevel];

                      if (!data || !day.date) {
                        return (
                          <span
                            key={`${weekIndex}-${dayIndex}`}
                            className={`size-[11px] rounded-[2px] ${LEVEL_CLASSES.NONE}`}
                            aria-hidden="true"
                          />
                        );
                      }

                      const isSelected =
                        activeCell.week === weekIndex &&
                        activeCell.day === dayIndex;
                      const label = `${day.contributionCount} contribution${
                        day.contributionCount === 1 ? "" : "s"
                      } on ${formatDateLabel(day.date)}`;

                      return (
                        <Tooltip key={day.date}>
                          <TooltipTrigger asChild>
                            <button
                              ref={(node) => {
                                if (!cellRefs.current[weekIndex]) {
                                  cellRefs.current[weekIndex] = [];
                                }
                                cellRefs.current[weekIndex][dayIndex] = node;
                              }}
                              type="button"
                              role="gridcell"
                              tabIndex={isSelected ? 0 : -1}
                              aria-label={label}
                              onFocus={() =>
                                setActiveCell({ week: weekIndex, day: dayIndex })
                              }
                              onKeyDown={(e) =>
                                handleCellKeyDown(e, weekIndex, dayIndex)
                              }
                              className={`size-[11px] rounded-[2px] ${levelClass} focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring`}
                            />
                          </TooltipTrigger>
                          <TooltipContent className="font-mono text-xs tabular-nums">
                            {label}
                          </TooltipContent>
                        </Tooltip>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </TooltipProvider>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          {data && data.topRepos.length > 0 ? (
            <button
              type="button"
              onClick={() => setReposOpen((prev) => !prev)}
              aria-expanded={reposOpen}
              className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors duration-150 hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring rounded"
            >
              <span>Top repositories ({data.topRepos.length})</span>
              <ChevronDown
                className={`size-3.5 transition-transform duration-150 ${
                  reposOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>
          ) : (
            <span className="font-mono text-[11px] text-muted-foreground">
              {shouldFetchLive
                ? "Contribution graph unavailable — visit GitHub profile"
                : "Live activity enabled in production"}
            </span>
          )}

          <div
            className="flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground"
            aria-label="Contribution intensity legend"
          >
            <span>Less</span>
            <div className="flex items-center gap-[3px]">
              {LEGEND_LEVELS.map((level) => (
                <span
                  key={level}
                  className={`size-[10px] rounded-[2px] ${LEVEL_CLASSES[level]}`}
                  aria-hidden="true"
                />
              ))}
            </div>
            <span>More</span>
          </div>
        </div>

        {data && data.topRepos.length > 0 && (
          reducedMotion ? (
            reposOpen ? (
              <div className="grid grid-cols-1 gap-2.5 border-t border-border pt-4 sm:grid-cols-2">
                {data.topRepos.map((repo) => (
                  <TopRepoItem key={repo.name} repo={repo} />
                ))}
              </div>
            ) : null
          ) : (
            <AnimatePresence initial={false}>
              {reposOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22, ease: EASE_OUT }}
                  className="overflow-hidden"
                >
                  <div className="grid grid-cols-1 gap-2.5 border-t border-border pt-4 sm:grid-cols-2">
                    {data.topRepos.map((repo) => (
                      <TopRepoItem key={repo.name} repo={repo} />
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          )
        )}
      </div>
    </Reveal>
  );
}

function TopRepoItem({ repo }: { repo: TopRepo }) {
  return (
    <ExternalLink
      href={repo.url}
      className="group flex flex-col justify-between gap-2 rounded-lg border border-border/80 bg-background/50 p-3 transition-[border-color] duration-150 hover:border-foreground/25"
    >
      <div className="space-y-1">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate font-mono text-xs font-medium text-foreground">
            {repo.name}
          </span>
          <ArrowUpRight
            className="size-3.5 shrink-0 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </div>
        {repo.description && (
          <p className="line-clamp-1 text-xs text-muted-foreground">
            {repo.description}
          </p>
        )}
      </div>

      <div className="flex items-center gap-3 font-mono text-[11px] tabular-nums text-muted-foreground">
        {repo.language && (
          <span className="inline-flex items-center gap-1.5">
            <span
              className="size-2 rounded-full bg-muted-foreground/60"
              style={
                repo.languageColor
                  ? { backgroundColor: repo.languageColor }
                  : undefined
              }
              aria-hidden="true"
            />
            <span>{repo.language}</span>
          </span>
        )}
        <span className="inline-flex items-center gap-1">
          <Star className="size-3" aria-hidden="true" />
          <span>{repo.stars}</span>
        </span>
        <span className="inline-flex items-center gap-1">
          <GitFork className="size-3" aria-hidden="true" />
          <span>{repo.forks}</span>
        </span>
      </div>
    </ExternalLink>
  );
}
