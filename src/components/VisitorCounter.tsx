import { useEffect, useState } from "react";
import { fetchWithCache } from "@/lib/cache";

interface VisitorResponse {
  enabled: boolean;
  count?: number;
}

export function VisitorCounter() {
  const enabled = import.meta.env.VITE_ENABLE_VISITORS === "true";
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    if (!enabled) return undefined;
    let cancelled = false;

    fetchWithCache<VisitorResponse | null>(
      "visitor_count",
      async () => {
        const res = await fetch("/api/visitors", { method: "POST" });
        return res.ok ? ((await res.json()) as VisitorResponse) : null;
      },
      5 * 60 * 1000,
    )
      .then((data) => {
        if (!cancelled && data?.enabled && typeof data.count === "number") {
          setCount(data.count);
        }
      })
      .catch(() => {
        // Opt-in telemetry: silently ignore network/availability failures
      });

    return () => {
      cancelled = true;
    };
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
