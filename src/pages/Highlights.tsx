import DecryptedText from "@/components/bits/DecryptedText";
import { HighlightsTimeline } from "@/components/HighlightsTimeline";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { profile } from "@/data/profile";
import { useDocumentTitle } from "@/lib/document-title";

export default function Highlights() {
  useDocumentTitle(
    `Highlights — ${profile.name}`,
    "Engineering experience, technical leadership, workshops, and hackathons.",
  );

  return (
    <Container>
      <Section className="space-y-10">
        <header className="space-y-3">
          <div className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            <DecryptedText
              text="Highlights & Builds"
              animateOn="hover"
              speed={35}
              maxIterations={8}
            />
          </div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
            Experience, Leadership &amp; Hackathons
          </h1>
          <p className="max-w-2xl text-sm sm:text-[15px] leading-relaxed text-muted-foreground">
            Startup product engineering, campus technical teams, workshops, and
            competitive builds.
          </p>
        </header>

        <HighlightsTimeline />
      </Section>
    </Container>
  );
}
