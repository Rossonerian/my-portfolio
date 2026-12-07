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
    </Reveal>
  );
}
