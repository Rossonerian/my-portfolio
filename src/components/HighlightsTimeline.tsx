import { ArrowUpRight } from "lucide-react";
import { ExternalLink } from "@/components/ExternalLink";
import { Reveal } from "@/components/Reveal";
import { highlights } from "@/data/highlights";

export function HighlightsTimeline({ limit }: { limit?: number }) {
  const items = limit ? highlights.slice(0, limit) : highlights;

  return (
    <div className="divide-y divide-border/60 border-y border-border/60">
      {items.map((item, index) => (
        <Reveal
          key={item.id}
          delay={index * 0.04}
          className="py-5 first:pt-4 last:pb-4"
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:gap-6">
            <div className="sm:w-28 sm:shrink-0 pt-0.5">
              {"date" in item && item.date ? (
                <span className="font-mono text-xs tabular-nums text-muted-foreground">
                  {item.date}
                </span>
              ) : (
                <span
                  className="font-mono text-xs text-muted-foreground"
                  aria-hidden="true"
                >
                  —
                </span>
              )}
            </div>

            <div className="min-w-0 flex-1 space-y-1.5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                  <h3 className="text-sm sm:text-base font-medium tracking-tight text-foreground">
                    {item.org}
                  </h3>
                  <span className="text-xs sm:text-sm text-muted-foreground">
                    {item.role}
                  </span>
                </div>

                {"url" in item && item.url && (
                  <ExternalLink
                    href={item.url}
                    aria-label={`${item.org} external link`}
                    className="mt-0.5 inline-flex shrink-0 items-center text-muted-foreground transition-colors duration-150 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                  >
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </ExternalLink>
                )}
              </div>

              <p className="text-sm leading-relaxed text-muted-foreground">
                {item.summary}
              </p>

              {item.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-border/70 bg-surface-subtle/60 px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
