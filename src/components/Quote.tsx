import { siteConfig } from "@/data/site";

export function Quote() {
  return (
    <figure className="border-t border-border/70 pt-10">
      <blockquote className="text-base sm:text-lg font-medium tracking-tight text-foreground/90">
        &ldquo;{siteConfig.quote.text}&rdquo;
      </blockquote>
      <figcaption className="mt-2 font-mono text-xs text-muted-foreground">
        — {siteConfig.quote.author}
      </figcaption>
    </figure>
  );
}
