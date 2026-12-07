import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/Reveal";
import { profile } from "@/data/profile";
import { usesCategories } from "@/data/uses";
import { useDocumentTitle } from "@/lib/document-title";

export default function Uses() {
  useDocumentTitle(
    `Uses — ${profile.name}`,
    "Daily-driver hardware, Arch Linux setup, editor, AI agent stack, and creative tools.",
  );

  return (
    <Container>
      <Section className="space-y-12">
        <PageHeader
          kicker="Uses"
          title="Hardware, Stack & Daily Tooling"
          description="The machines, terminal environment, AI coding harnesses, and creative software I build with every day."
        />

        <div className="space-y-10">
          {usesCategories.map((category, categoryIndex) => (
            <Reveal
              key={category.title}
              delay={categoryIndex * 0.04}
              className="space-y-3"
            >
              <h2 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                {category.title}
              </h2>

              <dl className="divide-y divide-border/60 border-y border-border/60">
                {category.items.map((item) => (
                  <div
                    key={item.name}
                    className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-baseline sm:gap-6"
                  >
                    <dt className="sm:w-52 sm:shrink-0 text-sm font-medium tracking-tight text-foreground">
                      {item.name}
                    </dt>
                    <dd className="text-xs sm:text-sm leading-relaxed text-muted-foreground">
                      {item.detail}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          ))}
        </div>
      </Section>
    </Container>
  );
}
