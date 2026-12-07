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
      className={cn("py-14 md:py-20", className)}
      {...rest}
    >
      {children}
    </section>
  );
}
