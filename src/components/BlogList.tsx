import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { Badge } from "@/components/ui/badge";
import { blogs, getBlogMarkdown } from "@/data/blogs";
import type { BlogMeta } from "@/data/types";
import { computeReadingTime } from "@/lib/reading-time";

function formatBlogDate(dateString: string): string {
  const date = new Date(`${dateString}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function BlogList({
  limit,
  items: sourceItems,
}: {
  limit?: number;
  items?: readonly BlogMeta[];
}) {
  const list = sourceItems ?? blogs;
  const items = limit ? list.slice(0, limit) : list;

  return (
    <div className="divide-y divide-border border-y border-border">
      {items.map((blog, index) => {
        const readTime = computeReadingTime(getBlogMarkdown(blog.slug));

        return (
          <Reveal key={blog.slug} delay={index * 0.04}>
            <article className="group relative py-5 transition-colors duration-150">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs tabular-nums text-muted-foreground">
                  <time dateTime={blog.date}>{formatBlogDate(blog.date)}</time>
                  <span aria-hidden="true">·</span>
                  <span>{readTime} min read</span>
                  {blog.draft && (
                    <Badge
                      variant="outline"
                      className="h-4 px-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground"
                    >
                      Draft
                    </Badge>
                  )}
                </div>

                <h3 className="text-base font-medium tracking-tight text-foreground">
                  <Link
                    to={`/blogs/${blog.slug}`}
                    className="inline-flex items-baseline gap-1.5 focus-visible:outline-none focus-visible:underline after:absolute after:inset-0 after:content-['']"
                  >
                    <span>{blog.title}</span>
                    <ArrowUpRight
                      className="size-3.5 shrink-0 translate-y-0.5 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 group-focus-within:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </h3>

                <p className="text-sm leading-relaxed text-muted-foreground">
                  {blog.excerpt}
                </p>

                {blog.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {blog.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-border/70 bg-surface-subtle/60 px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}
