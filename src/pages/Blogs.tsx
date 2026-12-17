import { useMemo, useState } from "react";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { BlogList } from "@/components/BlogList";
import { FilterChip } from "@/components/FilterChip";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { publishedBlogs } from "@/data/blogs";
import { profile } from "@/data/profile";
import { useDocumentTitle } from "@/lib/document-title";
import { useReducedMotion } from "@/lib/motion";

export default function Blogs() {
  useDocumentTitle(
    `Writing — ${profile.name}`,
    "Published technical articles on AI systems, developer tooling, and engineering setups.",
  );

  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const reducedMotion = useReducedMotion();

  const allTags = useMemo(() => {
    const set = new Set<string>();
    for (const post of publishedBlogs) {
      for (const tag of post.tags) {
        set.add(tag);
      }
    }
    return Array.from(set);
  }, []);

  const filteredBlogs = useMemo(() => {
    if (!selectedTag) return publishedBlogs;
    return publishedBlogs.filter((post) =>
      post.tags.some((t) => t.toLowerCase() === selectedTag.toLowerCase()),
    );
  }, [selectedTag]);

  return (
    <Container>
      <Section className="space-y-8">
        <PageHeader
          title="Writing"
          description="Published technical notes on AI systems, developer tooling, and systems engineering."
        />

        {publishedBlogs.length === 0 ? (
          <div className="rounded-xl border border-border bg-surface p-8 space-y-4">
            <h2 className="text-base font-medium text-foreground">
              No published articles yet
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
              Technical write-ups are currently in editorial review and are not
              listed until verified and published.
            </p>
            <Link
              to="/projects"
              className="group inline-flex items-center gap-1.5 font-mono text-xs font-medium text-accent-primary transition-colors duration-150 hover:text-accent-primary-hover"
            >
              <span>Explore Selected Work</span>
              <ArrowRight
                className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        ) : (
          <>
            {publishedBlogs.length >= 4 && allTags.length > 0 && (
              <div
                className="flex flex-wrap items-center gap-1.5"
                role="group"
                aria-label="Filter posts by topic"
              >
                <FilterChip
                  label="All"
                  active={!selectedTag}
                  reducedMotion={reducedMotion}
                  layoutId="blog-tag-pill"
                  onClick={() => setSelectedTag(null)}
                />
                {allTags.map((tag) => (
                  <FilterChip
                    key={tag}
                    label={tag}
                    active={selectedTag === tag}
                    reducedMotion={reducedMotion}
                    layoutId="blog-tag-pill"
                    onClick={() =>
                      setSelectedTag(selectedTag === tag ? null : tag)
                    }
                  />
                ))}
              </div>
            )}

            <BlogList items={filteredBlogs} />
          </>
        )}
      </Section>
    </Container>
  );
}
