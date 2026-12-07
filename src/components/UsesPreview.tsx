import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { usesCategories } from "@/data/uses";

export function UsesPreview() {
  return (
    <Reveal>
      <div className="group relative rounded-xl border border-border bg-surface p-5 transition-[border-color] duration-200 hover:border-foreground/25">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {usesCategories.map((category) => (
            <div key={category.title} className="space-y-1">
              <h3 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                {category.title}
              </h3>
              <p className="text-sm text-foreground/90 leading-relaxed">
                {category.items.map((item) => item.name).join(" · ")}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-5 border-t border-border/70 pt-4">
          <Link
            to="/uses"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors duration-150 group-hover:text-foreground focus-visible:outline-none focus-visible:underline after:absolute after:inset-0 after:content-['']"
          >
            <span>Explore full /uses setup</span>
            <ArrowRight
              className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </Reveal>
  );
}
