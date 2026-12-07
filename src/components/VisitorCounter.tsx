import { useEffect, useState } from "react";

interface VisitorResponse {
  enabled: boolean;
  count?: number;
}

export function VisitorCounter() {
  const enabled = import.meta.env.VITE_ENABLE_VISITORS === "true";
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    if (!enabled) return undefined;
    const controller = new AbortController();

    fetch("/api/visitors", {
      method: "POST",
      signal: controller.signal,
    })
      .then((res) => (res.ok ? (res.json() as Promise<VisitorResponse>) : null))
      .then((data) => {
        if (data?.enabled && typeof data.count === "number") {
          setCount(data.count);
        }
      })
      .catch(() => {
        // Opt-in telemetry: silently ignore network/availability failures
      });

    return () => controller.abort();
  }, [enabled]);

  if (!enabled || count === null) {
    return null;
  }

  return (
    <span className="font-mono text-xs text-muted-foreground tabular-nums">
      Visitor #{count.toLocaleString()}
    </span>
  );
}
