import { Link } from "react-router";
import { ArrowRight, Lock } from "lucide-react";
import { CREATURES } from "@/art/creatures";
import { PixelSprite } from "@/components/PixelSprite";
import { Badge } from "@/components/ui/badge";

interface RedactedNoticeProps {
  visibility: "proprietary";
  note?: string;
  projectTitle: string;
  slug?: string;
}

export function RedactedNotice({
  visibility: _visibility,
  note,
  projectTitle,
  slug,
}: RedactedNoticeProps) {
  const creature =
    slug && Object.hasOwn(CREATURES, slug)
      ? CREATURES[slug as keyof typeof CREATURES]
      : undefined;

  return (
    <div className="pixel-panel p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          {creature && (
            <PixelSprite
              sprite={creature}
              scale={3}
              solid="var(--pixel-line)"
            />
          )}
          <div className="inline-flex items-center gap-2 font-pixel text-xl text-foreground">
            <Lock className="size-4 text-muted-foreground" aria-hidden="true" />
            <span>Scouting report sealed</span>
          </div>
        </div>
        <Badge variant="secondary" className="font-pixel text-sm">
          Sealed
        </Badge>
      </div>

      <p className="text-sm leading-relaxed text-muted-foreground">
        {note ??
          `Source code, internal architecture diagrams, and infrastructure details for ${projectTitle} are withheld to protect commercial licensing and privacy.`}
      </p>

      <div className="pt-1">
        <Link
          to="/contact"
          className="group inline-flex min-h-11 sm:min-h-0 items-center gap-1.5 font-mono text-xs text-foreground transition-opacity duration-150 hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span>Request a high-level walkthrough</span>
          <ArrowRight
            className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </div>
  );
}
