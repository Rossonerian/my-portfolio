import { ArrowRight, Mail, MapPin } from "lucide-react";
import { SiGithub } from "@icons-pack/react-simple-icons";
import { SCENE_SPRITES } from "@/art/scene-sprites";
import { ExternalLink } from "@/components/ExternalLink";
import { PixelSprite } from "@/components/PixelSprite";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";
import { isFilled } from "@/lib/placeholders";
import { LinkedinIcon } from "@/lib/tech-icons";

export function Hero() {
  return (
    <section id="hero" className="relative w-full">
      {/* Desktop stadium backdrop */}
      <div
        aria-hidden="true"
        className="stadium-scene hidden lg:block absolute inset-0"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col px-5 pt-5 pb-5 sm:px-6 md:px-8 lg:min-h-[min(640px,78svh)] lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:py-10">
        <div className="pixel-panel w-full space-y-5 p-[1.75rem] lg:max-w-[34rem]">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <MapPin
                  className="size-3.5 text-accent-primary"
                  aria-hidden="true"
                />
                <span>{profile.location}</span>
              </span>
              {profile.availability && (
                <span className="text-foreground/85">
                  {profile.availability}
                </span>
              )}
            </div>

            <div className="space-y-1.5">
              <h1 className="font-pixel text-[clamp(3rem,6vw,4.75rem)] leading-[1.05] tracking-normal text-foreground">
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
                <span>See my work</span>
                <ArrowRight
                  className="size-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </Button>

            <div className="flex items-center gap-2">
              <Button
                asChild
                variant="outline"
                size="icon"
                className="size-11 sm:size-9"
              >
                <ExternalLink
                  href={profile.githubUrl}
                  aria-label="GitHub profile"
                  title={`GitHub (@${profile.githubHandle})`}
                >
                  <SiGithub size={16} color="currentColor" aria-hidden="true" />
                </ExternalLink>
              </Button>

              {isFilled(profile.linkedin) && (
                <Button
                  asChild
                  variant="outline"
                  size="icon"
                  className="size-11 sm:size-9"
                >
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
                <Button
                  asChild
                  variant="outline"
                  size="icon"
                  className="size-11 sm:size-9"
                >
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

        {/* Desktop pitch sprites */}
        <div
          aria-hidden="true"
          className="hidden shrink-0 items-end gap-3 self-end pb-[28px] lg:flex"
        >
          <PixelSprite sprite={SCENE_SPRITES.trainer} scale={6} />
          <PixelSprite sprite={SCENE_SPRITES.companion} scale={5} />
          <PixelSprite sprite={SCENE_SPRITES.ball} scale={4} />
        </div>
      </div>

      {/* Mobile stadium strip */}
      <div
        aria-hidden="true"
        className="stadium-scene relative h-[220px] w-full overflow-hidden lg:hidden"
      >
        <div className="flex h-full items-end justify-center gap-3 pb-4">
          <PixelSprite sprite={SCENE_SPRITES.trainer} scale={3} />
          <PixelSprite sprite={SCENE_SPRITES.companion} scale={3} />
          <PixelSprite sprite={SCENE_SPRITES.ball} scale={2} />
        </div>
      </div>

      <div className="pitch-divider" aria-hidden="true" />
    </section>
  );
}
