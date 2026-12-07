import { useEffect, useState } from "react";
import { profile } from "@/data/profile";

function formatISTTime(timezone: string): string {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: timezone,
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date());
  } catch {
    return "--:--";
  }
}

export function LocalTime() {
  const city = profile.location.split(",")[0]?.trim() || profile.location;
  const [time, setTime] = useState<string>(() => formatISTTime(profile.timezone));

  useEffect(() => {
    const update = () => setTime(formatISTTime(profile.timezone));
    const interval = window.setInterval(update, 30_000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground tabular-nums">
      <span
        className="size-1.5 rounded-full bg-accent-status shrink-0"
        aria-hidden="true"
      />
      <span>
        {city} · {time} IST
      </span>
    </span>
  );
}
