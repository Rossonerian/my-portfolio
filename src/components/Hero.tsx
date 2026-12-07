import { useSyncExternalStore } from "react";
import { Link } from "react-router";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { SiGithub } from "@icons-pack/react-simple-icons";
import BlurText from "@/components/bits/BlurText";
import Magnet from "@/components/bits/Magnet";
import RotatingText from "@/components/bits/RotatingText";
import { ExternalLink } from "@/components/ExternalLink";
import { Reveal } from "@/components/Reveal";
import {
  AccentText,
  MarkerHighlight,
  UnderlineAccent,
} from "@/components/TextHighlights";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";
import { useIsTouch, useReducedMotion } from "@/lib/motion";
import { isFilled } from "@/lib/placeholders";
import { LinkedinIcon } from "@/lib/tech-icons";

function subscribeVisibility(callback: () => void): () => void {
  if (typeof document === "undefined") return () => {};
  document.addEventListener("visibilitychange", callback);
  return () => document.removeEventListener("visibilitychange", callback);
}

function getDocumentHidden(): boolean {
  if (typeof document === "undefined") return false;
  return document.hidden;
}

const longestRotatingRole = profile.rotatingRoles.reduce(
  (longest, role) => (role.length > longest.length ? role : longest),
  "",
);

export function Hero() {
  const reducedMotion = useReducedMotion();
  const isTouch = useIsTouch();
  const isHidden = useSyncExternalStore(
    subscribeVisibility,
    getDocumentHidden,
    () => false,
  );

  return (
    <Reveal className="space-y-6">
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
          {profile.availability ? (
            <>
              <span
                className="size-1.5 rounded-full bg-accent-status shrink-0"
                aria-hidden="true"
              />
              <span>{profile.availability}</span>
            </>
          ) : (
            <span>{profile.location}</span>
          )}
        </div>

        <div className="flex items-center gap-3.5 sm:gap-4">
          {profile.avatarUrl && (
            <img
              src={profile.avatarUrl}
              alt={profile.name}
              width={56}
              height={56}
              className="h-12 w-12 sm:h-14 sm:w-14 rounded-full border border-border object-cover shrink-0"
            />
          )}

          <div className="min-w-0 space-y-1">
            <BlurText
              as="h1"
              text={profile.name}
              trigger="load"
              animateBy="words"
              stepDuration={0.32}
              delay={60}
              blur={6}
              distance={14}
              className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground"
            />

            <div className="inline-grid max-w-full items-center">
              <span
                aria-hidden="true"
                className="invisible select-none col-start-1 row-start-1 text-sm sm:text-base font-mono whitespace-normal break-words"
              >
                {longestRotatingRole}
              </span>
              <div className="col-start-1 row-start-1 min-w-0">
                <RotatingText
                  texts={[...profile.rotatingRoles]}
                  rotationInterval={3000}
                  auto={!isHidden && !reducedMotion}
                  effect="blur"
                  splitBy="words"
                  mainClassName="text-sm sm:text-base font-mono text-muted-foreground"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-2.5">
        <p className="max-w-2xl text-sm sm:text-[15px] leading-relaxed text-muted-foreground">
          I build{" "}
          <MarkerHighlight tone="indigo">
            AI-native web and mobile products
          </MarkerHighlight>
          ,{" "}
          <UnderlineAccent tone="emerald">
            multi-agent developer workflows
          </UnderlineAccent>
          , and{" "}
          <AccentText tone="sky">fast full-stack systems</AccentText> with
          TypeScript, React, Python, and FastAPI—pairing engineering depth with
          sharp visual and product execution.
        </p>
        <p className="font-mono text-xs text-muted-foreground">
          {profile.education}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <Magnet
          disabled={isTouch || reducedMotion}
          maxOffset={5}
          padding={48}
          magnetStrength={3}
        >
          <Button asChild size="lg" className="group">
            <Link to="/contact">
              Get in Touch
              <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </Link>
          </Button>
        </Magnet>

        <Button asChild variant="ghost" size="lg" className="group">
          <Link to="/projects">
            View projects
            <ArrowRight
              className="size-4 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </Button>

        <Button asChild variant="outline" size="icon-lg">
          <ExternalLink
            href={profile.githubUrl}
            aria-label="GitHub profile"
            title={`GitHub (@${profile.githubHandle})`}
          >
            <SiGithub size={16} color="currentColor" aria-hidden="true" />
          </ExternalLink>
        </Button>

        {isFilled(profile.email) && (
          <Button asChild variant="outline" size="icon-lg">
            <a
              href={`mailto:${profile.email}`}
              aria-label="Send email"
              title={profile.email}
            >
              <Mail className="size-4" aria-hidden="true" />
            </a>
          </Button>
        )}

        {isFilled(profile.linkedin) && (
          <Button asChild variant="outline" size="icon-lg">
            <ExternalLink
              href={profile.linkedin}
              aria-label="LinkedIn profile"
              title="LinkedIn"
            >
              <LinkedinIcon className="size-4" />
            </ExternalLink>
          </Button>
        )}

        {profile.resumeUrl && (
          <Magnet
            disabled={isTouch || reducedMotion}
            maxOffset={5}
            padding={48}
            magnetStrength={3}
          >
            <Button asChild variant="outline" size="lg" className="group">
              <ExternalLink href={profile.resumeUrl}>
                Resume
                <ArrowUpRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
              </ExternalLink>
            </Button>
          </Magnet>
        )}
      </div>

      <nav
        aria-label="Jump to section"
        className="flex flex-wrap items-center gap-x-2 gap-y-1 pt-1 font-mono text-xs text-muted-foreground"
      >
        <span className="text-[11px] uppercase tracking-wider pr-1">Jump:</span>
        {[
          { id: "work", label: "Work & Builds" },
          { id: "stack", label: "Stack & Setup" },
          { id: "experience", label: "Experience & Notes" },
          { id: "metrics", label: "Metrics & Activity" },
        ].map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="inline-flex min-h-7 items-center rounded-sm px-1.5 py-1 transition-colors duration-150 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {item.label}
          </a>
        ))}
      </nav>
    </Reveal>
  );
}
