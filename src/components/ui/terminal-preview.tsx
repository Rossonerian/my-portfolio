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
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(commands.join("\n"));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <div
      className={cn(
        "overflow-hidden rounded-lg border border-border bg-surface-subtle/80 font-mono text-xs",
        className,
      )}
    >
      <div className="flex items-center justify-between border-b border-border/80 bg-surface px-3.5 py-2">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="size-2 rounded-full bg-border" />
            <span className="size-2 rounded-full bg-border" />
            <span className="size-2 rounded-full bg-border" />
          </div>
          <span className="text-[11px] text-muted-foreground">{title}</span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy commands"
          className="inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] text-muted-foreground transition-colors duration-150 hover:bg-surface-subtle hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="size-3 text-accent-emerald" aria-hidden="true" />
              <span>Copied</span>
            </>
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
            <span className="select-none text-accent-emerald" aria-hidden="true">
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
        {copied ? "Copied commands to clipboard" : ""}
      </span>
    </div>
  );
}
