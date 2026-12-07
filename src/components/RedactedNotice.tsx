import { Link } from "react-router";
import { ArrowRight, Lock } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface RedactedNoticeProps {
  visibility: "proprietary" | "private";
  note?: string;
  projectTitle: string;
}

export function RedactedNotice({
  visibility,
  note,
  projectTitle,
}: RedactedNoticeProps) {
  const label = visibility === "proprietary" ? "Proprietary" : "Private";

  return (
    <div className="rounded-xl border border-border bg-surface p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 text-sm font-medium text-foreground">
          <Lock className="size-4 text-muted-foreground" aria-hidden="true" />
          <span>Technical Internals Redacted</span>
        </div>
        <Badge variant="secondary" className="font-mono text-[11px]">
          {label}
        </Badge>
      </div>

      <p className="text-sm leading-relaxed text-muted-foreground">
        {note ??
          `Source code, internal architecture diagrams, and infrastructure details for ${projectTitle} are withheld to protect commercial licensing and privacy.`}
      </p>

      <div className="pt-1">
        <Link
          to="/contact"
          className="group inline-flex items-center gap-1.5 font-mono text-xs text-foreground transition-opacity duration-150 hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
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
