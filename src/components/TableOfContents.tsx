import { useMemo, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[`*_~]/g, "")
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function extractHeadings(markdown: string): TocHeading[] {
  const stripped = markdown.replace(/```[\s\S]*?```/g, "");
  const headings: TocHeading[] = [];
  const counts = new Map<string, number>();

  for (const line of stripped.split("\n")) {
    const match = /^(#{2,3})\s+(.+?)\s*#*$/.exec(line);
    if (!match) continue;
    const level = match[1].length as 2 | 3;
    const rawText = match[2].replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").trim();
    if (!rawText) continue;

    const baseId = slugifyHeading(rawText);
    const seen = counts.get(baseId) ?? 0;
    counts.set(baseId, seen + 1);
    const id = seen === 0 ? baseId : `${baseId}-${seen}`;
    headings.push({ id, text: rawText, level });
  }

  return headings;
}

interface TableOfContentsProps {
  markdown: string;
  className?: string;
}

export function TableOfContents({ markdown, className }: TableOfContentsProps) {
  const headings = useMemo(() => extractHeadings(markdown), [markdown]);
  const [open, setOpen] = useState(false);

  if (headings.length === 0) {
    return null;
  }

  const list = (
    <ul className="space-y-0.5 text-xs">
      {headings.map((heading) => (
        <li key={heading.id}>
          <a
            href={`#${heading.id}`}
            className={cn(
              "block py-1 leading-snug text-muted-foreground transition-colors duration-150 hover:text-foreground",
              heading.level === 3 && "pl-3 text-[11px]",
            )}
          >
            {heading.text}
          </a>
        </li>
      ))}
    </ul>
  );

  return (
    <div className={className}>
      {/* Compact collapsible TOC on viewports where a side gutter doesn't fit */}
      <div className="mb-8 rounded-lg border border-border bg-surface/60 px-4 py-3 xl:hidden">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          className="flex w-full items-center justify-between font-mono text-xs text-muted-foreground hover:text-foreground cursor-pointer"
        >
          <span>On this page</span>
          <ChevronDown
            className={cn(
              "size-3.5 transition-transform duration-150",
              open && "rotate-180",
            )}
            aria-hidden="true"
          />
        </button>
        {open && <nav aria-label="Table of contents" className="mt-3 border-t border-border/60 pt-3">{list}</nav>}
      </div>

      {/* Wide-screen sticky right-gutter TOC without displacing max-w-3xl column */}
      <aside
        aria-label="Table of contents"
        className="hidden xl:block fixed top-24 left-[calc(50%+26rem)] w-52"
      >
        <p className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
          On this page
        </p>
        <nav className="border-l border-border/70 pl-3">{list}</nav>
      </aside>
    </div>
  );
}
