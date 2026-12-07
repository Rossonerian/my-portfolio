import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import DecryptedText from "@/components/bits/DecryptedText";

interface PageHeaderProps {
  kicker: string;
  title: string;
  description?: string;
}

export function PageHeader({ kicker, title, description }: PageHeaderProps) {
  return (
    <header className="space-y-3">
      <div className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
        <DecryptedText
          text={kicker}
          animateOn="hover"
          speed={35}
          maxIterations={8}
        />
      </div>
      <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
        {title}
      </h1>
      {description && (
        <p className="max-w-2xl text-sm sm:text-[15px] leading-relaxed text-muted-foreground">
          {description}
        </p>
      )}
    </header>
  );
}

interface SectionHeaderProps {
  kicker: string;
  title: string;
  action?: {
    label: string;
    to: string;
  };
}

export function SectionHeader({ kicker, title, action }: SectionHeaderProps) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="space-y-1.5">
        <div className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
          <DecryptedText
            text={kicker}
            animateOn="hover"
            speed={35}
            maxIterations={8}
          />
        </div>
        <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-foreground">
          {title}
        </h2>
      </div>

      {action && (
        <Link
          to={action.to}
          className="group inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors duration-150 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
        >
          <span>{action.label}</span>
          <ArrowRight
            className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      )}
    </div>
  );
}
