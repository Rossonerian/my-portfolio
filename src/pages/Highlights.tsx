import { HighlightsTimeline } from "@/components/HighlightsTimeline";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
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
        <PageHeader
          kicker="Highlights & Builds"
          title="Experience, Leadership & Hackathons"
          description="Startup product engineering, campus technical teams, workshops, and competitive builds."
        />

        <HighlightsTimeline />
      </Section>
    </Container>
  );
}
