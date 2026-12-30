import { Link } from "react-router";
import { ArrowRight } from "lucide-react";

interface PageHeaderProps {
  label?: string;
  title: string;
  description?: string;
}

export function PageHeader({ label, title, description }: PageHeaderProps) {
  return (
    <header className="space-y-3">
      {label && (
        <p className="font-pixel text-sm text-muted-foreground">
          {label}
        </p>
      )}
      <h1 className="font-pixel text-[2.25rem] sm:text-[3rem] leading-tight tracking-normal text-foreground">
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
  title: string;
  matchLabel?: string;
  description?: string;
  action?: {
    label: string;
    to: string;
  };
}

export function SectionHeader({
  title,
  matchLabel,
  description,
  action,
}: SectionHeaderProps) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="space-y-1">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1.5">
          <h2 className="font-pixel text-[1.75rem] sm:text-[2.25rem] leading-tight tracking-normal text-foreground">
            {title}
          </h2>
          {matchLabel && (
            <span className="inline-block border-2 border-[var(--pixel-line)] bg-surface-subtle px-2 py-0.5 font-pixel text-sm text-muted-foreground">
              {matchLabel}
            </span>
          )}
        </div>
        {description && (
          <p className="text-sm text-muted-foreground">{description}</p>
        )}
      </div>

      {action && (
        <Link
          to={action.to}
          className="group inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors duration-150 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
