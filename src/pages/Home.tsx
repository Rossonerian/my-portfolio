import { Link } from "react-router";
import { ArrowRight, Mail } from "lucide-react";
import { SiGithub } from "@icons-pack/react-simple-icons";
import { SCENE_SPRITES } from "@/art/scene-sprites";
import { BlogList } from "@/components/BlogList";
import { CopyEmail } from "@/components/CopyEmail";
import { ExternalLink } from "@/components/ExternalLink";
import { FormationBoard } from "@/components/FormationBoard";
import { FullTimeNet } from "@/components/FullTimeNet";
import { Hero } from "@/components/Hero";
import { HighlightsTimeline } from "@/components/HighlightsTimeline";
import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { PixelSprite } from "@/components/PixelSprite";
import { ProjectCard } from "@/components/ProjectCard";
import { Quote } from "@/components/Quote";
import { TeaserCard } from "@/components/TeaserCard";
import { Button } from "@/components/ui/button";
import { publishedBlogs } from "@/data/blogs";
import { profile } from "@/data/profile";
import {
  publicProjects,
  secondaryProjects,
  selectedWorkProjects,
} from "@/data/projects";
import { siteConfig } from "@/data/site";
import { useDocumentTitle } from "@/lib/document-title";
import { isFilled } from "@/lib/placeholders";
import { LinkedinIcon } from "@/lib/tech-icons";

export default function Home() {
  useDocumentTitle(siteConfig.title, siteConfig.description);

  const hasEmail = isFilled(profile.email);
  const hasLinkedin = isFilled(profile.linkedin);

  return (
    <>
      <Hero />

      <Container className="max-w-5xl">
        <Section id="work">
          <div className="space-y-6">
            <SectionHeader
              title="Selected Work"
              matchLabel="Starting XI"
              description="Systems I designed, built, or maintain across AI tooling, native desktop/mobile, and full-stack web."
              action={{
                label: `All ${publicProjects.length} projects`,
                to: "/projects",
              }}
            />

            <div className="space-y-4">
              {selectedWorkProjects.map((project) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  variant="featured"
                />
              ))}
            </div>
          </div>
        </Section>

        <Section id="bench" className="border-t border-border">
          <div className="space-y-6">
            <SectionHeader
              title="More projects"
              matchLabel="The bench"
              action={{
                label: `All ${publicProjects.length} projects`,
                to: "/projects",
              }}
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {secondaryProjects.map((project) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  variant="compact"
                />
              ))}
              <TeaserCard />
            </div>
          </div>
        </Section>

        <Section id="stack" className="border-t border-border">
          <div className="space-y-6">
            <SectionHeader
              title="Strengths"
              matchLabel="Formation"
              description="Core technologies grouped by engineering domain."
              action={{ label: "Full /uses", to: "/uses" }}
            />

            <FormationBoard />
          </div>
        </Section>

        <Section id="experience" className="border-t border-border">
          <div className="space-y-6">
            <SectionHeader
              title="Experience"
              matchLabel="Match report"
              action={{ label: "All highlights", to: "/highlights" }}
            />
            <HighlightsTimeline limit={4} />
          </div>
        </Section>

        <Section id="about" className="border-t border-border">
          <div className="space-y-6">
            <SectionHeader title="About" matchLabel="Trainer card" />

            <div className="pixel-panel p-5 sm:p-6">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-4">
                  <div className="max-w-2xl space-y-4 text-sm sm:text-[15px] leading-relaxed text-muted-foreground">
                    {profile.about.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                    <p className="font-mono text-xs text-foreground/85">
                      {profile.education}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-5 pt-1 font-mono text-xs text-muted-foreground">
                    <Link
                      to="/uses"
                      className="group inline-flex items-center gap-1.5 transition-colors duration-150 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span>Hardware &amp; daily setup (/uses)</span>
                      <ArrowRight
                        className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                    <Link
                      to="/highlights"
                      className="group inline-flex items-center gap-1.5 transition-colors duration-150 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span>Full experience timeline</span>
                      <ArrowRight
                        className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>

                <div className="hidden shrink-0 sm:block" aria-hidden="true">
                  <PixelSprite sprite={SCENE_SPRITES.trainer} scale={3} />
                </div>
              </div>
            </div>
          </div>
        </Section>

        {publishedBlogs.length > 0 && (
          <Section id="writing" className="border-t border-border">
            <div className="space-y-6">
              <SectionHeader
                title="Writing"
                matchLabel="Programme notes"
                action={{ label: "All writing", to: "/blogs" }}
              />
              <BlogList limit={3} items={publishedBlogs} />
            </div>
          </Section>
        )}

        <Section id="contact" className="border-t border-border">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-5">
              <SectionHeader
                title="Contact"
                matchLabel="Full time"
                description={
                  isFilled(profile.contactNote)
                    ? profile.contactNote
                    : undefined
                }
              />

              <div className="flex flex-wrap items-center gap-3">
                {hasEmail && profile.email && (
                  <>
                    <Button
                      asChild
                      size="default"
                      className="min-h-11 sm:min-h-9 bg-accent-primary text-background hover:bg-accent-primary-hover"
                    >
                      <a href={`mailto:${profile.email}`}>
                        <Mail className="size-3.5" aria-hidden="true" />
                        <span>Email me</span>
                      </a>
                    </Button>
                    <CopyEmail email={profile.email} />
                  </>
                )}

                <Button
                  asChild
                  variant="outline"
                  size="default"
                  className="min-h-11 sm:min-h-9"
                >
                  <ExternalLink href={profile.githubUrl}>
                    <SiGithub size={14} color="currentColor" aria-hidden="true" />
                    <span>GitHub</span>
                  </ExternalLink>
                </Button>

                {hasLinkedin && profile.linkedin && (
                  <Button
                    asChild
                    variant="outline"
                    size="default"
                    className="min-h-11 sm:min-h-9"
                  >
                    <ExternalLink href={profile.linkedin}>
                      <LinkedinIcon className="size-3.5" />
                      <span>LinkedIn</span>
                    </ExternalLink>
                  </Button>
                )}
              </div>
            </div>

            <FullTimeNet />
          </div>
        </Section>

        <Section className="pt-2 pb-14 md:pb-16">
          <Quote />
        </Section>
      </Container>
    </>
  );
}
