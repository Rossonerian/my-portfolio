import { ArrowUpRight, Mail } from "lucide-react";
import { SiGithub, SiX } from "@icons-pack/react-simple-icons";
import DecryptedText from "@/components/bits/DecryptedText";
import { CopyEmail } from "@/components/CopyEmail";
import { ExternalLink } from "@/components/ExternalLink";
import { LocalTime } from "@/components/LocalTime";
import { Container } from "@/components/layout/Container";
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
        <header className="space-y-3">
          <div className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            <DecryptedText
              text="Contact"
              animateOn="hover"
              speed={35}
              maxIterations={8}
            />
          </div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
            Get in Touch
          </h1>
          {isFilled(profile.contactNote) && (
            <p className="max-w-xl text-sm sm:text-[15px] leading-relaxed text-muted-foreground">
              {profile.contactNote}
            </p>
          )}
        </header>

        <div className="rounded-xl border border-border bg-surface p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/70 pb-4">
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
              <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                Direct Email
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <CopyEmail email={profile.email} />
                <Button asChild size="sm">
                  <a href={`mailto:${profile.email}`}>
                    <Mail className="size-3.5" aria-hidden="true" />
                    <span>Open Mail Client</span>
                  </a>
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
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
            <div className="space-y-3 border-t border-border/70 pt-5">
              <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                Elsewhere
              </p>
              <div className="flex flex-wrap gap-3">
                <ExternalLink
                  href={profile.githubUrl}
                  className="group inline-flex items-center gap-2 rounded-md border border-border/80 bg-surface-subtle/50 px-3 py-2 font-mono text-xs text-foreground transition-[border-color] duration-150 hover:border-foreground/25"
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
                    className="group inline-flex items-center gap-2 rounded-md border border-border/80 bg-surface-subtle/50 px-3 py-2 font-mono text-xs text-foreground transition-[border-color] duration-150 hover:border-foreground/25"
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
                    className="group inline-flex items-center gap-2 rounded-md border border-border/80 bg-surface-subtle/50 px-3 py-2 font-mono text-xs text-foreground transition-[border-color] duration-150 hover:border-foreground/25"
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
