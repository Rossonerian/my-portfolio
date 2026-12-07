import { useMemo, useState } from "react";
import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import DecryptedText from "@/components/bits/DecryptedText";
import { BlogList } from "@/components/BlogList";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Badge } from "@/components/ui/badge";
import { blogs, getBlogMarkdown } from "@/data/blogs";
import { profile } from "@/data/profile";
import { useDocumentTitle } from "@/lib/document-title";
import { computeReadingTime } from "@/lib/reading-time";
import { cn } from "@/lib/utils";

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

export default function Blogs() {
  useDocumentTitle(
    `Blogs — ${profile.name}`,
    "Technical notes on context engineering, agent harnesses, and Linux developer setups.",
  );

  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const allTags = useMemo(() => {
    const set = new Set<string>();
    for (const post of blogs) {
      for (const tag of post.tags) {
        set.add(tag);
      }
    }
    return Array.from(set);
  }, []);

  const filteredBlogs = useMemo(() => {
    if (!selectedTag) return blogs;
    return blogs.filter((post) =>
      post.tags.some((t) => t.toLowerCase() === selectedTag.toLowerCase()),
    );
  }, [selectedTag]);

  return (
    <Container>
      <Section className="space-y-8">
        <header className="space-y-3">
          <div className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            <DecryptedText
              text="Writing"
              animateOn="hover"
              speed={35}
              maxIterations={8}
            />
          </div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
            Technical Notes
          </h1>
          <p className="max-w-2xl text-sm sm:text-[15px] leading-relaxed text-muted-foreground">
            Working notes on AI coding harnesses, context engineering, and minimal
            Linux developer tooling.
          </p>
        </header>

        {allTags.length > 0 && (
          <div
            className="flex flex-wrap items-center gap-1.5"
            role="group"
            aria-label="Filter posts by topic"
          >
            <button
              type="button"
              onClick={() => setSelectedTag(null)}
              aria-pressed={!selectedTag}
              className={cn(
                "rounded-md border px-2.5 py-1 font-mono text-xs transition-colors duration-150 cursor-pointer",
                !selectedTag
                  ? "border-foreground bg-foreground text-background"
                  : "border-border/70 bg-surface-subtle/60 text-muted-foreground hover:border-foreground/25 hover:text-foreground",
              )}
            >
              All
            </button>
            {allTags.map((tag) => {
              const active = selectedTag === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSelectedTag(active ? null : tag)}
                  aria-pressed={active}
                  className={cn(
                    "rounded-md border px-2.5 py-1 font-mono text-xs transition-colors duration-150 cursor-pointer",
                    active
                      ? "border-foreground bg-foreground text-background"
                      : "border-border/70 bg-surface-subtle/60 text-muted-foreground hover:border-foreground/25 hover:text-foreground",
                  )}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        )}

        {!selectedTag ? (
          <BlogList />
        ) : (
          <div className="divide-y divide-border border-y border-border">
            {filteredBlogs.map((blog) => {
              const readTime = computeReadingTime(getBlogMarkdown(blog.slug));
              return (
                <article key={blog.slug} className="group relative py-5">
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
                    <h2 className="text-base font-medium tracking-tight text-foreground">
                      <Link
                        to={`/blogs/${blog.slug}`}
                        className="inline-flex items-baseline gap-1.5 focus-visible:outline-none focus-visible:underline after:absolute after:inset-0 after:content-['']"
                      >
                        <span>{blog.title}</span>
                        <ArrowUpRight
                          className="size-3.5 shrink-0 translate-y-0.5 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </h2>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {blog.excerpt}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </Section>
    </Container>
  );
}
