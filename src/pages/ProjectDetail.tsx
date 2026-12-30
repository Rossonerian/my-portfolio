import { Link, useParams } from "react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CREATURES } from "@/art/creatures";
import { ArchitectureFlow } from "@/components/ArchitectureFlow";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { PixelSprite } from "@/components/PixelSprite";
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
import { TerminalPreview } from "@/components/ui/terminal-preview";
import { profile } from "@/data/profile";
import { getPublicProjectBySlug, publicProjects } from "@/data/projects";
import { useDocumentTitle } from "@/lib/document-title";
import NotFound from "./NotFound";

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const project = getPublicProjectBySlug(slug);
  const index = project
    ? publicProjects.findIndex((p) => p.slug === project.slug)
    : -1;

  useDocumentTitle(
    project
      ? `${project.title} — ${profile.name}`
      : `Project Not Found — ${profile.name}`,
    project?.tagline,
  );

  if (!project) {
    return <NotFound />;
  }

  const prevProject = index > 0 ? publicProjects[index - 1] : null;
  const nextProject =
    index >= 0 && index < publicProjects.length - 1
      ? publicProjects[index + 1]
      : null;

  const creature =
    project && Object.hasOwn(CREATURES, project.slug)
      ? CREATURES[project.slug as keyof typeof CREATURES]
      : undefined;

  return (
    <>
      <ScrollProgress />
      <Container>
        <Section className="space-y-10 pb-20">
          <div className="space-y-6">
            <Link
              to="/projects"
              className="group inline-flex min-h-11 sm:min-h-0 items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors duration-150 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ArrowLeft
                className="size-3.5 transition-transform duration-150 group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              <span>All work</span>
            </Link>

            <header className="space-y-3">
              <div className="flex flex-wrap items-center gap-4">
                {creature && (
                  <div className="shrink-0">
                    <PixelSprite
                      sprite={creature}
                      scale={5}
                      solid={
                        project.visibility === "proprietary"
                          ? "var(--pixel-line)"
                          : undefined
                      }
                    />
                  </div>
                )}
                <div className="min-w-0 space-y-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <h1 className="font-pixel text-[2rem] sm:text-[2.75rem] leading-tight tracking-normal text-foreground">
                      {project.title}
                    </h1>
                  </div>
                  <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
                    {project.tagline}
                  </p>
                </div>
              </div>
            </header>

            <ProjectMeta project={project} />
          </div>

          {project.visibility === "public" && project.image && (
            <div className="aspect-[16/10] w-full overflow-hidden border-2 border-[var(--pixel-line)] bg-surface-subtle">
              <ProjectCover project={project} size="detail" />
            </div>
          )}

          <div className="space-y-10">
            {project.overview && (
              <section className="space-y-2.5">
                <h2 className="font-pixel text-2xl tracking-normal text-foreground">
                  Overview
                </h2>
                <p className="text-sm sm:text-[15px] leading-relaxed text-muted-foreground">
                  {project.overview}
                </p>
              </section>
            )}

            {project.problem && (
              <section className="space-y-2.5">
                <h2 className="font-pixel text-2xl tracking-normal text-foreground">
                  Problem
                </h2>
                <p className="text-sm sm:text-[15px] leading-relaxed text-muted-foreground">
                  {project.problem}
                </p>
              </section>
            )}

            <section className="space-y-2.5">
              <h2 className="font-pixel text-2xl tracking-normal text-foreground">
                Role &amp; Contribution
              </h2>
              <p className="text-sm sm:text-[15px] leading-relaxed text-muted-foreground">
                {project.contribution}
              </p>
            </section>

            {project.approach && (
              <section className="space-y-2.5">
                <h2 className="font-pixel text-2xl tracking-normal text-foreground">
                  Technical Approach
                </h2>
                <p className="text-sm sm:text-[15px] leading-relaxed text-muted-foreground">
                  {project.approach}
                </p>
              </section>
            )}

            <section className="space-y-4 border-t border-border pt-8">
              <h2 className="font-pixel text-2xl tracking-normal text-foreground">
                Architecture &amp; Visibility
              </h2>

              {project.visibility !== "public" ? (
                <RedactedNotice
                  visibility={project.visibility}
                  note={project.redactionNote}
                  projectTitle={project.title}
                  slug={project.slug}
                />
              ) : project.docs?.architectureSteps &&
                project.docs.architectureSteps.length > 0 ? (
                <ArchitectureFlow steps={project.docs.architectureSteps} />
              ) : (
                <p className="text-sm sm:text-[15px] leading-relaxed text-muted-foreground">
                  {project.approach ?? project.description}
                </p>
              )}
            </section>

            {project.visibility === "public" &&
              project.docs?.decisions &&
              project.docs.decisions.length > 0 && (
                <section className="space-y-4 border-t border-border pt-8">
                  <h2 className="font-pixel text-2xl tracking-normal text-foreground">
                    Key Engineering Decisions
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
                </section>
              )}

            {project.visibility === "public" &&
              project.screenshots &&
              project.screenshots.length > 1 && (
                <section className="space-y-4 border-t border-border pt-8">
                  <h2 className="font-pixel text-2xl tracking-normal text-foreground">
                    Screenshots
                  </h2>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {project.screenshots.map((shot) => (
                      <figure
                        key={shot.src}
                        className="pixel-panel overflow-hidden"
                      >
                        <div className="aspect-[16/10] w-full overflow-hidden bg-surface-subtle flex items-center justify-center">
                          <img
                            src={shot.src}
                            alt={shot.alt}
                            loading="lazy"
                            className={
                              project.slug === "glassmail"
                                ? "h-full w-auto object-contain py-2"
                                : "h-full w-full object-cover"
                            }
                          />
                        </div>
                        {shot.caption && (
                          <figcaption className="border-t border-border px-3.5 py-2.5 font-mono text-xs text-muted-foreground">
                            {shot.caption}
                          </figcaption>
                        )}
                      </figure>
                    ))}
                  </div>
                </section>
              )}

            {project.visibility === "public" &&
              project.docs?.quickstart &&
              project.docs.quickstart.length > 0 && (
                <section className="space-y-3 border-t border-border pt-8">
                  <h2 className="font-pixel text-2xl tracking-normal text-foreground">
                    Quickstart
                  </h2>
                  <TerminalPreview
                    title={project.slug}
                    commands={project.docs.quickstart}
                  />
                </section>
              )}

            {project.highlights.length > 0 && (
              <section className="space-y-3 border-t border-border pt-8">
                <h2 className="font-pixel text-2xl tracking-normal text-foreground">
                  Key Outcomes &amp; Capabilities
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
          </div>

          <div className="pixel-panel flex flex-wrap items-center justify-between gap-4 p-5">
            <p className="text-sm text-muted-foreground">
              Want to discuss the engineering behind{" "}
              <span className="font-medium text-foreground">{project.title}</span>?
            </p>
            <Link
              to="/contact"
              className="group inline-flex min-h-11 sm:min-h-0 items-center gap-1.5 font-mono text-xs font-medium text-accent-primary transition-colors duration-150 hover:text-accent-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
                    className="pixel-panel pixel-link-panel group flex flex-col gap-1 p-4"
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
                    className="pixel-panel pixel-link-panel group flex flex-col items-end gap-1 p-4 text-right"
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
    </>
  );
}
