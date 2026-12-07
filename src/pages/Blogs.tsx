import { useMemo, useState } from "react";
import { BlogList } from "@/components/BlogList";
import { FilterChip } from "@/components/FilterChip";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { blogs } from "@/data/blogs";
import { profile } from "@/data/profile";
import { useDocumentTitle } from "@/lib/document-title";
import { useReducedMotion } from "@/lib/motion";

export default function Blogs() {
  useDocumentTitle(
    `Blogs — ${profile.name}`,
    "Technical notes on context engineering, agent harnesses, and Linux developer setups.",
  );

  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const reducedMotion = useReducedMotion();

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
        <PageHeader
          kicker="Writing"
          title="Technical Notes"
          description="Working notes on AI coding harnesses, context engineering, and minimal Linux developer tooling."
        />

        {blogs.length >= 4 && allTags.length > 0 && (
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
                onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
              />
            ))}
          </div>
        )}

        <BlogList items={filteredBlogs} />
      </Section>
    </Container>
  );
}
