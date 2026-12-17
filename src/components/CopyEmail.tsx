import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface CopyEmailProps {
  email: string;
  variant?: "button" | "inline";
  className?: string;
}

export function CopyEmail({
  email,
  variant = "button",
  className,
}: CopyEmailProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    let nextStatus: "copied" | "error" = "copied";
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = email;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(textarea);
        if (!ok) nextStatus = "error";
      } catch {
        nextStatus = "error";
      }
    }

    setStatus(nextStatus);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setStatus("idle");
    }, 1800);
  };

  const announcement =
    status === "copied"
      ? `Copied ${email} to clipboard`
      : status === "error"
        ? `Could not copy automatically. Email is ${email}`
        : "";

  if (variant === "inline") {
    return (
      <button
        type="button"
        onClick={handleCopy}
        aria-label={`Copy email address ${email}`}
        className={cn(
          "inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors duration-150 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm cursor-pointer",
          className,
        )}
      >
        <span>{status === "error" ? `Copy failed (${email})` : email}</span>
        {status === "copied" ? (
          <Check className="size-3.5 text-accent-status" aria-hidden="true" />
        ) : (
          <Copy className="size-3.5" aria-hidden="true" />
        )}
        <span className="sr-only" aria-live="polite">
          {announcement}
        </span>
      </button>
    );
  }

  return (
    <Button
      type="button"
      variant="outline"
      size="default"
      onClick={handleCopy}
      aria-label={`Copy email address ${email}`}
      className={cn("min-h-11 sm:min-h-9 gap-2 font-mono text-xs cursor-pointer", className)}
    >
      {status === "copied" ? (
        <Check className="size-3.5 text-accent-status" aria-hidden="true" />
      ) : (
        <Copy className="size-3.5" aria-hidden="true" />
      )}
      <span>
        {status === "copied"
          ? "Copied"
          : status === "error"
            ? "Copy unavailable"
            : email}
      </span>
      <span className="sr-only" aria-live="polite">
        {announcement}
      </span>
    </Button>
  );
}
