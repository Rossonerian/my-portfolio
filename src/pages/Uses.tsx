import DecryptedText from "@/components/bits/DecryptedText";
import { Container } from "@/components/layout/Container";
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
        <header className="space-y-3">
          <div className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            <DecryptedText
              text="Uses"
              animateOn="hover"
              speed={35}
              maxIterations={8}
            />
          </div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
            Hardware, Stack &amp; Daily Tooling
          </h1>
          <p className="max-w-2xl text-sm sm:text-[15px] leading-relaxed text-muted-foreground">
            The machines, terminal environment, AI coding harnesses, and creative
            software I build with every day.
          </p>
        </header>

        <div className="space-y-10">
          {usesCategories.map((category, categoryIndex) => (
            <Reveal
              key={category.title}
              delay={categoryIndex * 0.04}
              className="space-y-4 border-t border-border/70 pt-8 first:border-t-0 first:pt-0"
            >
              <h2 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                {category.title}
              </h2>

              <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {category.items.map((item) => (
                  <div
                    key={item.name}
                    className="rounded-lg border border-border/80 bg-surface p-4 space-y-1.5"
                  >
                    <dt className="text-sm font-medium tracking-tight text-foreground">
                      {item.name}
                    </dt>
                    <dd className="text-xs sm:text-[13px] leading-relaxed text-muted-foreground">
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
