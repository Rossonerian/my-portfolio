import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

interface TerminalPreviewProps {
  title?: string;
  commands: readonly string[];
  output?: readonly string[];
  className?: string;
}

export function TerminalPreview({
  title = "terminal",
  commands,
  output,
  className,
}: TerminalPreviewProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(commands.join("\n"));
      setStatus("copied");
    } catch {
      setStatus("error");
    }
    window.setTimeout(() => setStatus("idle"), 1600);
  };

  return (
    <div
      className={cn(
        "overflow-hidden rounded-lg border border-border bg-surface font-mono text-xs",
        className,
      )}
    >
      <div className="flex items-center justify-between border-b border-border bg-surface-subtle/60 px-3.5 py-2">
        <span className="text-[11px] text-muted-foreground">{title}</span>

        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy commands"
          className="pressable inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] text-muted-foreground hover:bg-surface hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
        >
          {status === "copied" ? (
            <>
              <Check className="size-3 text-accent-status" aria-hidden="true" />
              <span>Copied</span>
            </>
          ) : status === "error" ? (
            <span>Copy failed</span>
          ) : (
            <>
              <Copy className="size-3" aria-hidden="true" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      <div
        tabIndex={0}
        role="region"
        aria-label={`${title} commands`}
        className="space-y-1.5 overflow-x-auto p-3.5 leading-relaxed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {commands.map((cmd) => (
          <div key={cmd} className="flex items-start gap-2 text-foreground">
            <span className="select-none text-accent-primary" aria-hidden="true">
              $
            </span>
            <code className="whitespace-pre">{cmd}</code>
          </div>
        ))}
        {output && output.length > 0 && (
          <div className="mt-2 space-y-0.5 border-t border-border/60 pt-2 text-muted-foreground">
            {output.map((line) => (
              <div key={line} className="whitespace-pre">
                {line}
              </div>
            ))}
          </div>
        )}
      </div>

      <span className="sr-only" aria-live="polite">
        {status === "copied"
          ? "Copied commands to clipboard"
          : status === "error"
            ? "Could not copy commands to clipboard"
            : ""}
      </span>
    </div>
  );
}
