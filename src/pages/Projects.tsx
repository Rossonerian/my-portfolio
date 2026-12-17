import { useMemo, useState } from "react";
import { useSearchParams } from "react-router";
import { FilterChip } from "@/components/FilterChip";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { ProjectCard } from "@/components/ProjectCard";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";
import { publicProjects } from "@/data/projects";
import { useDocumentTitle } from "@/lib/document-title";
import { useReducedMotion } from "@/lib/motion";

export default function Projects() {
  useDocumentTitle(
    `Work — ${profile.name}`,
    "Selected AI systems, developer tools, full-stack web apps, and native desktop and mobile projects by Hardhik Bhatia.",
  );

  const [searchParams, setSearchParams] = useSearchParams();
  const [showAllTags, setShowAllTags] = useState(false);
  const reducedMotion = useReducedMotion();
  const selectedTag = searchParams.get("tag");

  const allTags = useMemo(() => {
    const counts = new Map<string, number>();
    for (const project of publicProjects) {
      for (const tag of project.stack) {
        counts.set(tag, (counts.get(tag) ?? 0) + 1);
      }
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([tag]) => tag);
  }, []);

  const visibleTags = useMemo(() => {
    if (showAllTags || allTags.length <= 8) return allTags;
    const top = allTags.slice(0, 8);
    if (selectedTag) {
      const activeTag = allTags.find(
        (t) => t.toLowerCase() === selectedTag.toLowerCase(),
      );
      if (activeTag && !top.includes(activeTag)) {
        return [...top, activeTag];
      }
    }
    return top;
  }, [allTags, selectedTag, showAllTags]);

  const hiddenTagCount = Math.max(0, allTags.length - visibleTags.length);

  const filteredProjects = useMemo(() => {
    if (!selectedTag) return publicProjects;
    return publicProjects.filter((project) =>
      project.stack.some(
        (tech) => tech.toLowerCase() === selectedTag.toLowerCase(),
      ),
    );
  }, [selectedTag]);

  const featuredProjects = useMemo(
    () =>
      filteredProjects
        .filter((p) => p.featured)
        .sort((a, b) => (a.featuredRank ?? 99) - (b.featuredRank ?? 99)),
    [filteredProjects],
  );
  const moreProjects = useMemo(
    () => filteredProjects.filter((p) => !p.featured),
    [filteredProjects],
  );

  const selectTag = (tag: string | null) => {
    if (!tag) {
      setSearchParams({}, { replace: true });
    } else {
      setSearchParams({ tag }, { replace: true });
    }
  };

  return (
    <Container>
      <Section className="space-y-8">
        <PageHeader
          title="Work & Case Studies"
          description="Curated systems across AI orchestration, developer tooling, full-stack web infrastructure, and native desktop and mobile applications."
        />

        <div className="space-y-3">
          <div
            className="flex flex-wrap items-center gap-1.5"
            role="group"
            aria-label="Filter projects by technology"
          >
            <FilterChip
              label="All"
              active={!selectedTag}
              reducedMotion={reducedMotion}
              layoutId="projects-tag-pill"
              onClick={() => selectTag(null)}
            />
            {visibleTags.map((tag) => (
              <FilterChip
                key={tag}
                label={tag}
                active={selectedTag?.toLowerCase() === tag.toLowerCase()}
                reducedMotion={reducedMotion}
                layoutId="projects-tag-pill"
                onClick={() =>
                  selectTag(
                    selectedTag?.toLowerCase() === tag.toLowerCase() ? null : tag,
                  )
                }
              />
            ))}
            {allTags.length > 8 && (
              <button
                type="button"
                aria-expanded={showAllTags}
                onClick={() => setShowAllTags((prev) => !prev)}
                className="rounded-md border border-dashed border-border px-2.5 py-1 font-mono text-xs text-muted-foreground transition-colors duration-150 hover:border-border-strong hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
              >
                {showAllTags ? "Show less" : `+${hiddenTagCount} more`}
              </button>
            )}
          </div>

          <p
            aria-live="polite"
            className="font-mono text-xs tabular-nums text-muted-foreground"
          >
            {filteredProjects.length}{" "}
            {filteredProjects.length === 1 ? "project" : "projects"}
          </p>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="rounded-xl border border-border bg-surface p-8 text-center space-y-4">
            <p className="text-sm text-muted-foreground">
              No public projects match &ldquo;{selectedTag}&rdquo;.
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => selectTag(null)}
            >
              Reset filter
            </Button>
          </div>
        ) : !selectedTag ? (
          <div className="space-y-12">
            <div className="space-y-4">
              <h2 className="text-base font-medium text-foreground">
                Selected Work
              </h2>
              <div className="space-y-4">
                {featuredProjects.map((project) => (
                  <ProjectCard
                    key={project.slug}
                    project={project}
                    variant="featured"
                  />
                ))}
              </div>
            </div>

            {moreProjects.length > 0 && (
              <div className="space-y-4 border-t border-border pt-10">
                <h2 className="text-base font-medium text-foreground">
                  Additional Builds
                </h2>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {moreProjects.map((project) => (
                    <ProjectCard
                      key={project.slug}
                      project={project}
                      variant="compact"
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.slug}
                project={project}
                variant="compact"
              />
            ))}
          </div>
        )}
      </Section>
    </Container>
  );
}
