import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import DecryptedText from "@/components/bits/DecryptedText";
import { BlogList } from "@/components/BlogList";
import { CurrentlyBuilding } from "@/components/CurrentlyBuilding";
import { GithubGraph } from "@/components/GithubGraph";
import { Hero } from "@/components/Hero";
import { HighlightsTimeline } from "@/components/HighlightsTimeline";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { PortfolioStats } from "@/components/PortfolioStats";
import { ProjectCard } from "@/components/ProjectCard";
import { Quote } from "@/components/Quote";
import { Reveal } from "@/components/Reveal";
import { TechMarquee } from "@/components/TechMarquee";
import { UsesPreview } from "@/components/UsesPreview";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { useDocumentTitle } from "@/lib/document-title";

export default function Home() {
  useDocumentTitle(siteConfig.title, siteConfig.description);

  const featuredProjects = projects.filter((p) => p.featured).slice(0, 6);

  return (
    <Container>
      <Section id="hero" className="pt-12 sm:pt-16">
        <Hero />
      </Section>

      <Section id="building" className="border-t border-border/60">
        <div className="space-y-6">
          <div className="space-y-1.5">
            <div className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              <DecryptedText
                text="01 / Building Now"
                animateOn="hover"
                speed={35}
                maxIterations={8}
              />
            </div>
            <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-foreground">
              Currently Building
            </h2>
          </div>

          <CurrentlyBuilding />
        </div>
      </Section>

      <Section id="technologies" className="border-t border-border/60">
        <TechMarquee />
      </Section>

      <Section id="projects" className="border-t border-border/60">
        <Reveal className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1.5">
              <div className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                <DecryptedText
                  text="03 / Projects"
                  animateOn="hover"
                  speed={35}
                  maxIterations={8}
                />
              </div>
              <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-foreground">
                Featured Work
              </h2>
            </div>

            <Link
              to="/projects"
              className="group inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors duration-150 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
            >
              <span>View all Projects</span>
              <ArrowRight
                className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </Reveal>
      </Section>

      <Section id="highlights" className="border-t border-border/60">
        <Reveal className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1.5">
              <div className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                <DecryptedText
                  text="04 / Highlights"
                  animateOn="hover"
                  speed={35}
                  maxIterations={8}
                />
              </div>
              <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-foreground">
                Experience &amp; Leadership
              </h2>
            </div>

            <Link
              to="/highlights"
              className="group inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors duration-150 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
            >
              <span>All Highlights</span>
              <ArrowRight
                className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <HighlightsTimeline limit={4} />
        </Reveal>
      </Section>

      <Section id="blogs" className="border-t border-border/60">
        <Reveal className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1.5">
              <div className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                <DecryptedText
                  text="05 / Writing"
                  animateOn="hover"
                  speed={35}
                  maxIterations={8}
                />
              </div>
              <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-foreground">
                Technical Notes
              </h2>
            </div>

            <Link
              to="/blogs"
              className="group inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors duration-150 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
            >
              <span>All Writing</span>
              <ArrowRight
                className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <BlogList limit={3} />
        </Reveal>
      </Section>

      <Section id="uses" className="border-t border-border/60">
        <Reveal className="space-y-6">
          <div className="space-y-1.5">
            <div className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              <DecryptedText
                text="06 / Uses"
                animateOn="hover"
                speed={35}
                maxIterations={8}
              />
            </div>
            <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-foreground">
              Setup &amp; Tooling
            </h2>
          </div>

          <UsesPreview />
        </Reveal>
      </Section>

      <Section id="stats" className="border-t border-border/60">
        <div className="space-y-6">
          <div className="space-y-1.5">
            <div className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              <DecryptedText
                text="07 / Metrics & Stats"
                animateOn="hover"
                speed={35}
                maxIterations={8}
              />
            </div>
            <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-foreground">
              Engineering Snapshot
            </h2>
          </div>

          <PortfolioStats />
        </div>
      </Section>

      <Section id="github" className="border-t border-border/60">
        <Reveal className="space-y-6">
          <div className="space-y-1.5">
            <div className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              <DecryptedText
                text="08 / Activity"
                animateOn="hover"
                speed={35}
                maxIterations={8}
              />
            </div>
            <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-foreground">
              GitHub Contributions
            </h2>
          </div>

          <GithubGraph />
        </Reveal>
      </Section>

      <Section className="pt-4 pb-16 md:pb-20">
        <Quote />
      </Section>
    </Container>
  );
}
