import { Link } from "react-router";
import { ArrowRight, Mail } from "lucide-react";
import { SiGithub } from "@icons-pack/react-simple-icons";
import { BlogList } from "@/components/BlogList";
import { CopyEmail } from "@/components/CopyEmail";
import { CurrentlyBuilding } from "@/components/CurrentlyBuilding";
import { ExternalLink } from "@/components/ExternalLink";
import { Hero } from "@/components/Hero";
import { HighlightsTimeline } from "@/components/HighlightsTimeline";
import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { ProjectCard } from "@/components/ProjectCard";
import { Quote } from "@/components/Quote";
import { Button } from "@/components/ui/button";
import { publishedBlogs } from "@/data/blogs";
import { profile } from "@/data/profile";
import { publicProjects, selectedWorkProjects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { technologyRows } from "@/data/technologies";
import { useDocumentTitle } from "@/lib/document-title";
import { isFilled } from "@/lib/placeholders";
import { getTechIconByKey, LinkedinIcon } from "@/lib/tech-icons";

export default function Home() {
  useDocumentTitle(siteConfig.title, siteConfig.description);

  const hasEmail = isFilled(profile.email);
  const hasLinkedin = isFilled(profile.linkedin);

  return (
    <Container>
      <Section id="hero" className="pt-10 sm:pt-14 pb-10 md:pb-14">
        <Hero />
      </Section>

      <Section id="work" className="border-t border-border">
        <div className="space-y-6">
          <SectionHeader
            title="Selected Work"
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

      <Section id="building" className="border-t border-border">
        <div className="space-y-6">
          <SectionHeader
            title="Currently Building"
            description="Active systems in ongoing development."
          />
          <CurrentlyBuilding />
        </div>
      </Section>

      <Section id="about" className="border-t border-border">
        <div className="space-y-6">
          <SectionHeader title="About" />

          <div className="space-y-4 text-sm sm:text-[15px] leading-relaxed text-muted-foreground">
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
              className="group inline-flex items-center gap-1.5 transition-colors duration-150 hover:text-foreground"
            >
              <span>Hardware &amp; daily setup (/uses)</span>
              <ArrowRight
                className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
            <Link
              to="/highlights"
              className="group inline-flex items-center gap-1.5 transition-colors duration-150 hover:text-foreground"
            >
              <span>Full experience timeline</span>
              <ArrowRight
                className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </Section>

      <Section id="stack" className="border-t border-border">
        <div className="space-y-6">
          <SectionHeader
            title="Technical Focus"
            description="Core technologies grouped by engineering domain."
            action={{ label: "Full /uses", to: "/uses" }}
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {technologyRows.map((group) => (
              <div
                key={group.label}
                className="rounded-xl border border-border bg-surface p-5 space-y-3"
              >
                <h3 className="text-sm font-medium text-foreground">
                  {group.label}
                </h3>
                <ul className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => {
                    const icon = getTechIconByKey(
                      "iconKey" in item ? item.iconKey : undefined,
                      13,
                    );
                    return (
                      <li
                        key={item.name}
                        className="inline-flex items-center gap-1.5 rounded-sm bg-surface-subtle/60 px-2 py-0.5 font-mono text-xs text-foreground/90"
                      >
                        {icon}
                        <span>{item.name}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section id="experience" className="border-t border-border">
        <div className="space-y-6">
          <SectionHeader
            title="Experience & Achievements"
            action={{ label: "All highlights", to: "/highlights" }}
          />
          <HighlightsTimeline limit={4} />
        </div>
      </Section>

      {publishedBlogs.length > 0 && (
        <Section id="writing" className="border-t border-border">
          <div className="space-y-6">
            <SectionHeader
              title="Writing"
              action={{ label: "All writing", to: "/blogs" }}
            />
            <BlogList limit={3} items={publishedBlogs} />
          </div>
        </Section>
      )}

      <Section id="contact" className="border-t border-border">
        <div className="space-y-5">
          <SectionHeader
            title="Contact"
            description={
              isFilled(profile.contactNote) ? profile.contactNote : undefined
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

            <Button asChild variant="outline" size="default" className="min-h-11 sm:min-h-9">
              <ExternalLink href={profile.githubUrl}>
                <SiGithub size={14} color="currentColor" aria-hidden="true" />
                <span>GitHub</span>
              </ExternalLink>
            </Button>

            {hasLinkedin && profile.linkedin && (
              <Button asChild variant="outline" size="default" className="min-h-11 sm:min-h-9">
                <ExternalLink href={profile.linkedin}>
                  <LinkedinIcon className="size-3.5" />
                  <span>LinkedIn</span>
                </ExternalLink>
              </Button>
            )}
          </div>
        </div>
      </Section>

      <Section className="pt-2 pb-14 md:pb-16">
        <Quote />
      </Section>
    </Container>
  );
}
