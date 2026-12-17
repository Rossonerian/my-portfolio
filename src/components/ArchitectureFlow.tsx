interface ArchitectureStep {
  readonly title: string;
  readonly detail: string;
}

export function ArchitectureFlow({
  steps,
}: {
  steps: readonly ArchitectureStep[];
}) {
  return (
    <ol className="relative space-y-4 border-l border-border pl-6">
      {steps.map((step, index) => {
        const number = String(index + 1).padStart(2, "0");
        return (
          <li key={step.title} className="relative">
            <span
              className="absolute -left-[13px] top-1 flex size-6 items-center justify-center rounded-full border border-border bg-surface font-mono text-[10px] font-medium tabular-nums text-foreground"
              aria-hidden="true"
            >
              {number}
            </span>
            <div className="rounded-lg border border-border bg-surface p-4 space-y-1">
              <h3 className="text-sm font-medium tracking-tight text-foreground">
                {step.title}
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-muted-foreground">
                {step.detail}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
