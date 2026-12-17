import { siteConfig } from "@/data/site";

const IST_DATE = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Kolkata",
});

/** Index of today's quote; rolls over at midnight IST. */
function dailyQuoteIndex(now: Date, count: number): number {
  const [year, month, day] = IST_DATE.format(now).split("-").map(Number);
  const dayIndex = Math.floor(Date.UTC(year, month - 1, day) / 86_400_000);
  return ((dayIndex % count) + count) % count;
}

export function Quote() {
  const quote =
    siteConfig.quotes[dailyQuoteIndex(new Date(), siteConfig.quotes.length)];

  return (
    <figure className="border-t border-border/70 pt-10">
      <blockquote className="text-base sm:text-lg font-medium tracking-tight text-foreground/90">
        &ldquo;{quote.text}&rdquo;
      </blockquote>
      <figcaption className="mt-2 font-mono text-xs text-muted-foreground">
        — {quote.author}
      </figcaption>
    </figure>
  );
}
