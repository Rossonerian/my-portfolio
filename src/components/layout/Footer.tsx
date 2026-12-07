import { Link } from "react-router";
import { SiGithub, SiX } from "@icons-pack/react-simple-icons";
import { Mail } from "lucide-react";
import { ExternalLink } from "@/components/ExternalLink";
import { LocalTime } from "@/components/LocalTime";
import { VisitorCounter } from "@/components/VisitorCounter";
import { profile } from "@/data/profile";
import { isFilled } from "@/lib/placeholders";
import { Container } from "./Container";

export function Footer() {
  const hasEmail = isFilled(profile.email);
  const hasLinkedin = isFilled(profile.linkedin);
  const hasX = isFilled(profile.x);

  return (
    <footer className="border-t border-border/60 py-10">
      <Container className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1.5">
          <p className="text-xs text-muted-foreground">
            Designed &amp; Built by{" "}
            <span className="font-medium text-foreground">{profile.name}</span>
          </p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <LocalTime />
            <VisitorCounter />
          </div>
        </div>

        <div className="flex items-center gap-3 text-muted-foreground">
          <ExternalLink
            href={profile.githubUrl}
            aria-label="GitHub profile"
            className="transition-colors duration-150 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm p-1"
          >
            <SiGithub className="size-4" aria-hidden="true" />
          </ExternalLink>

          {hasEmail && profile.email && (
            <a
              href={`mailto:${profile.email}`}
              aria-label="Send email"
              className="transition-colors duration-150 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm p-1"
            >
              <Mail className="size-4" aria-hidden="true" />
            </a>
          )}

          {hasLinkedin && profile.linkedin && (
            <ExternalLink
              href={profile.linkedin}
              aria-label="LinkedIn profile"
              className="transition-colors duration-150 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm p-1"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-4"
                aria-hidden="true"
              >
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect width="4" height="12" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </ExternalLink>
          )}

          {hasX && profile.x && (
            <ExternalLink
              href={profile.x}
              aria-label="X profile"
              className="transition-colors duration-150 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm p-1"
            >
              <SiX className="size-4" aria-hidden="true" />
            </ExternalLink>
          )}

          <Link
            to="/contact"
            className="font-mono text-xs transition-colors duration-150 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm px-1.5 py-0.5"
          >
            Contact
          </Link>
        </div>
      </Container>
    </footer>
  );
}
