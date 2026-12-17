import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import type { BlogMeta } from "@/data/types";
import { getBlogMarkdown, publishedBlogs } from "@/data/blogs";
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
  const list = sourceItems ?? publishedBlogs;
  const items = limit ? list.slice(0, limit) : list;

  return (
    <div className="divide-y divide-border border-y border-border">
      {items.map((blog) => {
        const readTime = computeReadingTime(getBlogMarkdown(blog.slug));

        return (
          <article
            key={blog.slug}
            className="group relative py-5 transition-colors duration-150"
          >
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs tabular-nums text-muted-foreground">
                <time dateTime={blog.date}>{formatBlogDate(blog.date)}</time>
                <span>{readTime} min read</span>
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
                      className="rounded border border-border bg-surface-subtle px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
