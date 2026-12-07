import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

export function Container({
  className,
  children,
  ...rest
}: ComponentPropsWithoutRef<"div">) {
  return (
    <div
      className={cn("mx-auto w-full max-w-3xl px-5 sm:px-6 md:px-8", className)}
      {...rest}
    >
      {children}
    </div>
  );
}
