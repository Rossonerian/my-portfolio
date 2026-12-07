import { Link, useParams } from "react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ArchitectureFlow } from "@/components/ArchitectureFlow";
import GradualBlur from "@/components/bits/GradualBlur";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { ProjectCover } from "@/components/ProjectCover";
import { ProjectMeta } from "@/components/ProjectMeta";
import { RedactedNotice } from "@/components/RedactedNotice";
import { ScrollProgress } from "@/components/ScrollProgress";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TerminalPreview } from "@/components/ui/terminal-preview";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import type { Project } from "@/data/types";
import { useDocumentTitle } from "@/lib/document-title";
import { useIsTouch, useReducedMotion } from "@/lib/motion";
import NotFound from "./NotFound";

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const index = projects.findIndex((p) => p.slug === slug);
  const project: Project | undefined = index >= 0 ? projects[index] : undefined;

  const isTouch = useIsTouch();
  const reducedMotion = useReducedMotion();

  useDocumentTitle(
    project
      ? `${project.title} — ${profile.name}`
      : `Project Not Found — ${profile.name}`,
    project?.tagline,
  );

  if (!project) {
    return <NotFound />;
  }

  const prevProject = index > 0 ? projects[index - 1] : null;
  const nextProject =
    index < projects.length - 1 ? projects[index + 1] : null;

  return (
    <>
      <ScrollProgress />
      <Container>
        <Section className="space-y-10 pb-20">
          <div className="space-y-6">
            <Link
              to="/projects"
              className="group inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors duration-150 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
            >
              <ArrowLeft
                className="size-3.5 transition-transform duration-150 group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              <span>All Projects</span>
            </Link>

            <header className="space-y-3">
              <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
                {project.title}
              </h1>
              <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
                {project.tagline}
              </p>
            </header>

            <ProjectMeta project={project} />
          </div>

          <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-border bg-surface-subtle">
            <ProjectCover project={project} size="detail" />
          </div>

          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="w-full justify-start overflow-x-auto">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="architecture">
                Architecture &amp; Specs
              </TabsTrigger>
              {project.docs?.decisions && project.docs.decisions.length > 0 && (
                <TabsTrigger value="decisions">Decisions</TabsTrigger>
              )}
              {project.docs?.roadmap && project.docs.roadmap.length > 0 && (
                <TabsTrigger value="roadmap">Roadmap</TabsTrigger>
              )}
            </TabsList>

            <TabsContent value="overview" className="space-y-8">
              {project.overview && (
                <section className="space-y-2.5">
                  <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-foreground">
                    Overview
                  </h2>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-muted-foreground">
                    {project.overview}
                  </p>
                </section>
              )}

              {project.problem && (
                <section className="space-y-2.5">
                  <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-foreground">
                    Problem
                  </h2>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-muted-foreground">
                    {project.problem}
                  </p>
                </section>
              )}

              {project.approach && (
                <section className="space-y-2.5">
                  <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-foreground">
                    {project.visibility === "public"
                      ? "Approach & Architecture"
                      : "Approach & Outcomes"}
                  </h2>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-muted-foreground">
                    {project.approach}
                  </p>
                </section>
              )}

              {project.highlights.length > 0 && (
                <section className="space-y-3">
                  <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-foreground">
                    Highlights
                  </h2>
                  <ul className="space-y-2 border-l border-border pl-4">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="text-sm sm:text-[15px] leading-relaxed text-muted-foreground"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </TabsContent>

            <TabsContent value="architecture" className="space-y-8">
              {project.visibility !== "public" ? (
                <RedactedNotice
                  visibility={project.visibility}
                  note={project.redactionNote}
                  projectTitle={project.title}
                />
              ) : (
                <>
                  {project.docs?.architectureSteps &&
                  project.docs.architectureSteps.length > 0 ? (
                    <section className="space-y-4">
                      <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-foreground">
                        System Flow
                      </h2>
                      <ArchitectureFlow
                        steps={project.docs.architectureSteps}
                      />
                    </section>
                  ) : (
                    project.approach && (
                      <section className="space-y-2.5">
                        <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-foreground">
                          Architecture Summary
                        </h2>
                        <p className="text-sm sm:text-[15px] leading-relaxed text-muted-foreground">
                          {project.approach}
                        </p>
                      </section>
                    )
                  )}

                  {project.docs?.quickstart &&
                    project.docs.quickstart.length > 0 && (
                      <section className="space-y-3">
                        <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-foreground">
                          Quickstart
                        </h2>
                        <TerminalPreview
                          title={project.slug}
                          commands={project.docs.quickstart}
                        />
                      </section>
                    )}

                  {project.stack.length > 0 && (
                    <section className="space-y-3">
                      <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-foreground">
                        Verified Stack
                      </h2>
                      <div className="flex flex-wrap gap-2">
                        {project.stack.map((tech) => (
                          <Badge
                            key={tech}
                            variant="secondary"
                            className="font-mono text-xs"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </section>
                  )}
                </>
              )}
            </TabsContent>

            {project.docs?.decisions && project.docs.decisions.length > 0 && (
              <TabsContent value="decisions" className="space-y-4">
                <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-foreground">
                  Engineering Decisions &amp; Trade-offs
                </h2>
                <Accordion type="single" collapsible className="w-full">
                  {project.docs.decisions.map((decision, idx) => (
                    <AccordionItem key={decision.title} value={`item-${idx}`}>
                      <AccordionTrigger className="text-left text-sm font-medium">
                        {decision.title}
                      </AccordionTrigger>
                      <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                        {decision.rationale}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </TabsContent>
            )}

            {project.docs?.roadmap && project.docs.roadmap.length > 0 && (
              <TabsContent value="roadmap" className="space-y-4">
                <div className="flex items-center gap-2">
                  <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-foreground">
                    Status &amp; Next Steps
                  </h2>
                  <Badge variant="outline" className="font-mono text-[11px]">
                    {project.status}
                  </Badge>
                </div>
                <ul className="space-y-2 border-l border-border pl-4">
                  {project.docs.roadmap.map((item) => (
                    <li
                      key={item}
                      className="text-sm sm:text-[15px] leading-relaxed text-muted-foreground"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </TabsContent>
            )}
          </Tabs>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-surface p-5">
            <p className="text-sm text-muted-foreground">
              Interested in how{" "}
              <span className="font-medium text-foreground">{project.title}</span>{" "}
              was built?
            </p>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-1.5 font-mono text-xs font-medium text-foreground transition-opacity duration-150 hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
            >
              <span>Get in Touch</span>
              <ArrowRight
                className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          {(prevProject || nextProject) && (
            <nav
              aria-label="Project navigation"
              className="grid grid-cols-1 gap-4 border-t border-border pt-8 sm:grid-cols-2"
            >
              <div>
                {prevProject && (
                  <Link
                    to={`/projects/${prevProject.slug}`}
                    className="group flex flex-col gap-1 rounded-lg border border-border/80 bg-surface p-4 transition-[border-color] duration-150 hover:border-foreground/25"
                  >
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground">
                      <ArrowLeft
                        className="size-3 transition-transform duration-150 group-hover:-translate-x-0.5"
                        aria-hidden="true"
                      />
                      <span>Previous</span>
                    </span>
                    <span className="text-sm font-medium text-foreground">
                      {prevProject.title}
                    </span>
                  </Link>
                )}
              </div>

              <div>
                {nextProject && (
                  <Link
                    to={`/projects/${nextProject.slug}`}
                    className="group flex flex-col items-end gap-1 rounded-lg border border-border/80 bg-surface p-4 text-right transition-[border-color] duration-150 hover:border-foreground/25"
                  >
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground">
                      <span>Next</span>
                      <ArrowRight
                        className="size-3 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="text-sm font-medium text-foreground">
                      {nextProject.title}
                    </span>
                  </Link>
                )}
              </div>
            </nav>
          )}
        </Section>
      </Container>

      {!isTouch && !reducedMotion && (
        <GradualBlur
          target="page"
          position="bottom"
          autoHide
          height="3.5rem"
          strength={1.2}
          opacity={0.75}
          zIndex={30}
        />
      )}
    </>
  );
}
