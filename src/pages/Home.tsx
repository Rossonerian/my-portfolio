import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { BlogList } from "@/components/BlogList";
import { CurrentlyBuilding } from "@/components/CurrentlyBuilding";
import { Hero } from "@/components/Hero";
import { HighlightsTimeline } from "@/components/HighlightsTimeline";
import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { PortfolioStats } from "@/components/PortfolioStats";
import { ProjectCard } from "@/components/ProjectCard";
import { Quote } from "@/components/Quote";
import { Reveal } from "@/components/Reveal";
import { SectionJumpNav } from "@/components/SectionJumpNav";
import { TechMarquee } from "@/components/TechMarquee";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { useDocumentTitle } from "@/lib/document-title";

const SHIPPED_FLAGSHIP_SLUGS = [
  "pearl",
  "paisaproof",
  "axiom",
  "glassmail",
] as const;

export default function Home() {
  useDocumentTitle(siteConfig.title, siteConfig.description);

  const shippedFlagships = SHIPPED_FLAGSHIP_SLUGS.map((slug) =>
    projects.find((p) => p.slug === slug),
  ).filter((p): p is (typeof projects)[number] => Boolean(p));

  return (
    <>
      <Container>
        <Section id="hero" className="pt-8 sm:pt-12 pb-8 md:pb-10">
          <Hero />
        </Section>

        <Section id="work" className="border-t border-border/60">
          <div className="space-y-6">
            <SectionHeader
              kicker="01 / Work & Builds"
              title="Selected Work"
              action={{ label: `All ${projects.length} Projects`, to: "/projects" }}
            />

            <Tabs defaultValue="building" className="space-y-5">
              <TabsList>
                <TabsTrigger value="building">Building Now</TabsTrigger>
                <TabsTrigger value="shipped">Shipped Flagships</TabsTrigger>
              </TabsList>

              <TabsContent value="building">
                <CurrentlyBuilding />
              </TabsContent>

              <TabsContent value="shipped">
                <Reveal>
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {shippedFlagships.map((project) => (
                      <ProjectCard key={project.slug} project={project} />
                    ))}
                  </div>
                </Reveal>
              </TabsContent>
            </Tabs>
          </div>
        </Section>

        <Section id="stack" className="border-t border-border/60">
          <TechMarquee />
        </Section>

        <Section id="experience" className="border-t border-border/60">
          <Reveal className="space-y-6">
            <SectionHeader
              kicker="03 / Experience & Writing"
              title="Background & Notes"
            />

            <Tabs defaultValue="highlights" className="space-y-5">
              <TabsList>
                <TabsTrigger value="highlights">
                  Experience &amp; Hackathons
                </TabsTrigger>
                <TabsTrigger value="writing">Technical Notes</TabsTrigger>
              </TabsList>

              <TabsContent value="highlights" className="space-y-4">
                <HighlightsTimeline limit={4} />
                <div className="flex justify-end">
                  <Link
                    to="/highlights"
                    className="group inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors duration-150 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                  >
                    <span>All highlights</span>
                    <ArrowRight
                      className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </TabsContent>

              <TabsContent value="writing" className="space-y-4">
                <BlogList limit={2} />
                <div className="flex justify-end">
                  <Link
                    to="/blogs"
                    className="group inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors duration-150 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                  >
                    <span>All writing</span>
                    <ArrowRight
                      className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </TabsContent>
            </Tabs>
          </Reveal>
        </Section>

        <Section id="metrics" className="border-t border-border/60">
          <div className="space-y-6">
            <SectionHeader
              kicker="04 / Metrics & Activity"
              title="Engineering Snapshot"
            />

            <PortfolioStats />
          </div>
        </Section>

        <Section className="pt-2 pb-14 md:pb-16">
          <Quote />
        </Section>
      </Container>

      <SectionJumpNav />
    </>
  );
}
