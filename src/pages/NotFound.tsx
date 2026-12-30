import { Link } from "react-router";
import { ArrowLeft } from "lucide-react";
import { SCENE_SPRITES } from "@/art/scene-sprites";
import { PixelSprite } from "@/components/PixelSprite";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";
import { useDocumentTitle } from "@/lib/document-title";

export default function NotFound() {
  useDocumentTitle(`404 — ${profile.name}`);

  return (
    <Container>
      <Section className="py-24 sm:py-32">
        <div className="space-y-5">
          <div className="flex items-center gap-4">
            <PixelSprite sprite={SCENE_SPRITES.ball} scale={6} />
            <p className="font-pixel text-sm text-muted-foreground">
              The ball went out of play.
            </p>
          </div>
          <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            404 · Not Found
          </p>
          <h1 className="font-pixel text-[2.25rem] sm:text-[3rem] leading-tight tracking-normal text-foreground">
            This page does not exist.
          </h1>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            The route you requested could not be found or may have moved.
          </p>
          <div className="pt-2">
            <Button
              asChild
              variant="outline"
              size="sm"
              className="group min-h-11 sm:min-h-7"
            >
              <Link to="/">
                <ArrowLeft
                  className="size-3.5 transition-transform duration-150 group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
                <span>Back to Home</span>
              </Link>
            </Button>
          </div>
        </div>
      </Section>
    </Container>
  );
}
