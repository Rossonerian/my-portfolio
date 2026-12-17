import { Link } from "react-router";
import { SiGithub, SiX } from "@icons-pack/react-simple-icons";
import { Mail } from "lucide-react";
import { ExternalLink } from "@/components/ExternalLink";
import { LocalTime } from "@/components/LocalTime";
import { profile } from "@/data/profile";
import { isFilled } from "@/lib/placeholders";
import { LinkedinIcon } from "@/lib/tech-icons";
import { Container } from "./Container";

export function Footer() {
  const hasEmail = isFilled(profile.email);
  const hasLinkedin = isFilled(profile.linkedin);
  const hasX = isFilled(profile.x);

  return (
    <footer className="border-t border-border py-10">
      <Container className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1.5">
          <p className="text-xs text-muted-foreground">
            {profile.name} — {profile.location}
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
            <LocalTime />
            <Link to="/projects" className="hover:text-foreground transition-colors duration-150">
              Work
            </Link>
            <Link to="/highlights" className="hover:text-foreground transition-colors duration-150">
              Experience
            </Link>
            <Link to="/uses" className="hover:text-foreground transition-colors duration-150">
              Uses
            </Link>
            <Link to="/contact" className="hover:text-foreground transition-colors duration-150">
              Contact
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-2 text-muted-foreground">
          <ExternalLink
            href={profile.githubUrl}
            aria-label="GitHub profile"
            className="inline-flex size-11 sm:size-9 items-center justify-center rounded-md transition-colors duration-150 hover:bg-surface-subtle hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <SiGithub className="size-4" aria-hidden="true" />
          </ExternalLink>

          {hasEmail && profile.email && (
            <a
              href={`mailto:${profile.email}`}
              aria-label="Send email"
              className="inline-flex size-11 sm:size-9 items-center justify-center rounded-md transition-colors duration-150 hover:bg-surface-subtle hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Mail className="size-4" aria-hidden="true" />
            </a>
          )}

          {hasLinkedin && profile.linkedin && (
            <ExternalLink
              href={profile.linkedin}
              aria-label="LinkedIn profile"
              className="inline-flex size-11 sm:size-9 items-center justify-center rounded-md transition-colors duration-150 hover:bg-surface-subtle hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <LinkedinIcon className="size-4" />
            </ExternalLink>
          )}

          {hasX && profile.x && (
            <ExternalLink
              href={profile.x}
              aria-label="X profile"
              className="inline-flex size-11 sm:size-9 items-center justify-center rounded-md transition-colors duration-150 hover:bg-surface-subtle hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <SiX className="size-4" aria-hidden="true" />
            </ExternalLink>
          )}
        </div>
      </Container>
    </footer>
  );
}
