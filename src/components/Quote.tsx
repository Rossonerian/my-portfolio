import { siteConfig } from "@/data/site";

export function Quote() {
  return (
    <figure className="border-t border-border/60 pt-10 text-center">
      <blockquote className="font-serif italic text-xl sm:text-2xl text-foreground/90 tracking-tight">
        &ldquo;{siteConfig.quote.text}&rdquo;
      </blockquote>
      <figcaption className="mt-2 font-mono text-xs text-muted-foreground">
        &mdash; {siteConfig.quote.author}
      </figcaption>
    </figure>
  );
}
