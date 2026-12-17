import { ArrowRight, Mail, MapPin } from "lucide-react";
import { SiGithub } from "@icons-pack/react-simple-icons";
import { ExternalLink } from "@/components/ExternalLink";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";
import { isFilled } from "@/lib/placeholders";
import { LinkedinIcon } from "@/lib/tech-icons";

export function Hero() {
  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="size-3.5 text-accent-primary" aria-hidden="true" />
            <span>{profile.location}</span>
          </span>
          {profile.availability && (
            <span className="text-foreground/80">{profile.availability}</span>
          )}
        </div>

        <div className="space-y-1.5">
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">
            {profile.name}
          </h1>
          <p className="font-mono text-sm sm:text-[15px] text-accent-primary">
            {profile.role}
          </p>
        </div>
      </div>

      <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
        {profile.bio}
      </p>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <Button
          asChild
          size="lg"
          className="group bg-accent-primary text-background hover:bg-accent-primary-hover"
        >
          <a href="#work">
            <span>Explore Selected Work</span>
            <ArrowRight
              className="size-4 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </Button>

        <div className="flex items-center gap-2">
          <Button asChild variant="outline" size="icon" className="size-11 sm:size-9">
            <ExternalLink
              href={profile.githubUrl}
              aria-label="GitHub profile"
              title={`GitHub (@${profile.githubHandle})`}
            >
              <SiGithub size={16} color="currentColor" aria-hidden="true" />
            </ExternalLink>
          </Button>

          {isFilled(profile.linkedin) && (
            <Button asChild variant="outline" size="icon" className="size-11 sm:size-9">
              <ExternalLink
                href={profile.linkedin}
                aria-label="LinkedIn profile"
                title="LinkedIn"
              >
                <LinkedinIcon className="size-4" />
              </ExternalLink>
            </Button>
          )}

          {isFilled(profile.email) && (
            <Button asChild variant="outline" size="icon" className="size-11 sm:size-9">
              <a
                href={`mailto:${profile.email}`}
                aria-label={`Email ${profile.email}`}
                title={profile.email}
              >
                <Mail className="size-4" aria-hidden="true" />
              </a>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
