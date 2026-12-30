import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

export function Section({
  id,
  className,
  children,
  ...rest
}: ComponentPropsWithoutRef<"section">) {
  return (
    <section
      id={id}
      className={cn("scroll-mt-20 py-10 md:py-14", className)}
      {...rest}
    >
      {children}
    </section>
  );
}
