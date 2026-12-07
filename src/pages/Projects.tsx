import { useMemo, useState } from "react";
import { useSearchParams } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import DecryptedText from "@/components/bits/DecryptedText";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { ProjectCard } from "@/components/ProjectCard";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { useDocumentTitle } from "@/lib/document-title";
import { EASE_OUT, useReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

export default function Projects() {
  useDocumentTitle(
    `Projects — ${profile.name}`,
    "Shipped web, mobile, and AI systems projects by Hardhik Bhatia.",
  );

  const [searchParams, setSearchParams] = useSearchParams();
  const [showAllTags, setShowAllTags] = useState(false);
  const reducedMotion = useReducedMotion();
  const selectedTag = searchParams.get("tag");

  const allTags = useMemo(() => {
    const counts = new Map<string, number>();
    for (const project of projects) {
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
    if (!selectedTag) return projects;
    return projects.filter((project) =>
      project.stack.some(
        (tech) => tech.toLowerCase() === selectedTag.toLowerCase(),
      ),
    );
  }, [selectedTag]);

  const featuredProjects = useMemo(
    () => filteredProjects.filter((p) => p.featured),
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
        <header className="space-y-3">
          <div className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            <DecryptedText
              text="Projects"
              animateOn="hover"
              speed={35}
              maxIterations={8}
            />
          </div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
            Shipped Systems &amp; Builds
          </h1>
          <p className="max-w-2xl text-sm sm:text-[15px] leading-relaxed text-muted-foreground">
            End-to-end web platforms, mobile applications, and developer tools.
            Select any technology below to filter.
          </p>
        </header>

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
              onClick={() => selectTag(null)}
            />
            {visibleTags.map((tag) => (
              <FilterChip
                key={tag}
                label={tag}
                active={selectedTag?.toLowerCase() === tag.toLowerCase()}
                reducedMotion={reducedMotion}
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
                className="rounded-md border border-dashed border-border px-2.5 py-1 font-mono text-xs text-muted-foreground transition-colors duration-150 hover:border-foreground/30 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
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
          <div className="rounded-xl border border-border bg-surface p-8 text-center">
            <p className="text-sm text-muted-foreground">
              No projects match &ldquo;{selectedTag}&rdquo;.
            </p>
          </div>
        ) : !selectedTag ? (
          <div className="space-y-12">
            <div className="space-y-4">
              <h2 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                Featured
              </h2>
              <ProjectGrid items={featuredProjects} reducedMotion={reducedMotion} />
            </div>

            {moreProjects.length > 0 && (
              <div className="space-y-4 border-t border-border/60 pt-10">
                <h2 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  More builds
                </h2>
                <ProjectGrid items={moreProjects} reducedMotion={reducedMotion} />
              </div>
            )}
          </div>
        ) : (
          <ProjectGrid items={filteredProjects} reducedMotion={reducedMotion} />
        )}
      </Section>
    </Container>
  );
}

function ProjectGrid({
  items,
  reducedMotion,
}: {
  items: readonly (typeof projects)[number][];
  reducedMotion: boolean;
}) {
  if (reducedMotion) {
    return (
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {items.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    );
  }

  return (
    <motion.div layout className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <AnimatePresence mode="popLayout">
        {items.map((project) => (
          <motion.div
            key={project.slug}
            layout
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: EASE_OUT }}
            className="flex"
          >
            <ProjectCard project={project} />
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  );
}

function FilterChip({
  label,
  active,
  reducedMotion,
  onClick,
}: {
  label: string;
  active: boolean;
  reducedMotion: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "relative rounded-md border px-2.5 py-1 font-mono text-xs transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer",
        active
          ? "border-transparent text-background"
          : "border-border/70 bg-surface-subtle/60 text-muted-foreground hover:border-foreground/25 hover:text-foreground",
      )}
    >
      {active &&
        (reducedMotion ? (
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-md bg-foreground"
          />
        ) : (
          <motion.span
            layoutId="projects-tag-pill"
            aria-hidden="true"
            transition={{ type: "spring", stiffness: 380, damping: 32 }}
            className="absolute inset-0 rounded-md bg-foreground"
          />
        ))}
      <span className="relative z-10">{label}</span>
    </button>
  );
}
