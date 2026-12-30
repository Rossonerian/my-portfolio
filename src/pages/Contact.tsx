import { ArrowUpRight, Mail } from "lucide-react";
import { SiGithub, SiX } from "@icons-pack/react-simple-icons";
import { CopyEmail } from "@/components/CopyEmail";
import { ExternalLink } from "@/components/ExternalLink";
import { LocalTime } from "@/components/LocalTime";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";
import { useDocumentTitle } from "@/lib/document-title";
import { isFilled } from "@/lib/placeholders";

export default function Contact() {
  useDocumentTitle(
    `Contact — ${profile.name}`,
    `Get in touch with ${profile.name} (${profile.location}).`,
  );

  const hasEmail = isFilled(profile.email);
  const hasLinkedin = isFilled(profile.linkedin);
  const hasX = isFilled(profile.x);

  return (
    <Container>
      <Section className="space-y-10">
        <PageHeader
          title="Contact"
          description={
            isFilled(profile.contactNote) ? profile.contactNote : undefined
          }
        />

        <div className="pixel-panel p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
            <div className="space-y-1">
              <p className="text-sm font-medium text-foreground">
                {profile.name}
              </p>
              <p className="text-xs text-muted-foreground">
                {profile.education}
              </p>
            </div>
            <LocalTime />
          </div>

          {hasEmail && profile.email ? (
            <div className="space-y-3">
              <p className="text-xs font-medium text-muted-foreground">
                Direct Email
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <CopyEmail email={profile.email} />
                <Button
                  asChild
                  size="sm"
                  className="min-h-11 sm:min-h-7 bg-accent-primary text-background hover:bg-accent-primary-hover"
                >
                  <a href={`mailto:${profile.email}`}>
                    <Mail className="size-3.5" aria-hidden="true" />
                    <span>Open Mail Client</span>
                  </a>
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-xs font-medium text-muted-foreground">
                Primary Channel
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Button asChild size="lg" className="group">
                  <ExternalLink href={profile.githubUrl}>
                    <SiGithub size={15} color="currentColor" aria-hidden="true" />
                    <span>GitHub (@{profile.githubHandle})</span>
                    <ArrowUpRight
                      className="size-4 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </ExternalLink>
                </Button>
              </div>
            </div>
          )}

          {(hasEmail || hasLinkedin || hasX) && (
            <div className="space-y-3 border-t border-border pt-5">
              <p className="text-xs font-medium text-muted-foreground">
                Elsewhere
              </p>
              <div className="flex flex-wrap gap-3">
                <ExternalLink
                  href={profile.githubUrl}
                  className="pixel-link-panel group inline-flex min-h-11 sm:min-h-0 items-center gap-2 border-2 border-[var(--pixel-line)] bg-surface-subtle px-3 py-2 font-mono text-xs text-foreground"
                >
                  <SiGithub size={14} color="currentColor" aria-hidden="true" />
                  <span>github.com/{profile.githubHandle}</span>
                  <ArrowUpRight
                    className="size-3.5 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </ExternalLink>

                {hasLinkedin && profile.linkedin && (
                  <ExternalLink
                    href={profile.linkedin}
                    className="pixel-link-panel group inline-flex min-h-11 sm:min-h-0 items-center gap-2 border-2 border-[var(--pixel-line)] bg-surface-subtle px-3 py-2 font-mono text-xs text-foreground"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight
                      className="size-3.5 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </ExternalLink>
                )}

                {hasX && profile.x && (
                  <ExternalLink
                    href={profile.x}
                    className="pixel-link-panel group inline-flex min-h-11 sm:min-h-0 items-center gap-2 border-2 border-[var(--pixel-line)] bg-surface-subtle px-3 py-2 font-mono text-xs text-foreground"
                  >
                    <SiX size={13} color="currentColor" aria-hidden="true" />
                    <span>X / Twitter</span>
                    <ArrowUpRight
                      className="size-3.5 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </ExternalLink>
                )}
              </div>
            </div>
          )}
        </div>
      </Section>
    </Container>
  );
}
