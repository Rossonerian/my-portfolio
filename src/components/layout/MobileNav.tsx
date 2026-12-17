import { useState } from "react";
import { Link, useLocation } from "react-router";
import { Menu, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const PRIMARY_MOBILE_LINKS = [
  { label: "Home", to: "/" },
  { label: "Work", to: "/projects" },
  { label: "About", to: "/#about" },
  { label: "Writing", to: "/blogs" },
  { label: "Contact", to: "/contact" },
] as const;

const MORE_MOBILE_LINKS = [
  { label: "Experience & Achievements", to: "/highlights" },
  { label: "Uses & Setup", to: "/uses" },
] as const;

interface MobileNavProps {
  onOpenCommand: () => void;
}

export function MobileNav({ onOpenCommand }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <div className="sm:hidden">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Open navigation menu"
            className="h-9 w-9 text-muted-foreground hover:text-foreground cursor-pointer"
          >
            <Menu className="size-4" aria-hidden="true" />
          </Button>
        </SheetTrigger>
        <SheetContent side="right" className="w-72 p-6">
          <SheetHeader className="p-0 text-left">
            <SheetTitle className="text-xs font-medium text-muted-foreground">
              Navigation
            </SheetTitle>
          </SheetHeader>
          <nav aria-label="Mobile navigation" className="mt-5 flex flex-col gap-1">
            {PRIMARY_MOBILE_LINKS.map((link) => {
              const active =
                link.to === "/"
                  ? pathname === "/"
                  : !link.to.startsWith("/#") && pathname.startsWith(link.to);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-md px-3 py-2 text-sm transition-colors duration-150",
                    active
                      ? "bg-surface-subtle font-medium text-foreground"
                      : "text-muted-foreground hover:bg-surface-subtle/60 hover:text-foreground",
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-5 border-t border-border pt-4">
            <p className="px-3 pb-1.5 text-xs font-medium text-muted-foreground">
              More
            </p>
            <div className="flex flex-col gap-1">
              {MORE_MOBILE_LINKS.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-md px-3 py-2 text-sm transition-colors duration-150",
                    pathname.startsWith(link.to)
                      ? "bg-surface-subtle font-medium text-foreground"
                      : "text-muted-foreground hover:bg-surface-subtle/60 hover:text-foreground",
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-5 border-t border-border pt-4">
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="w-full justify-start gap-2 font-mono text-xs text-muted-foreground cursor-pointer"
              onClick={() => {
                setOpen(false);
                onOpenCommand();
              }}
            >
              <Search className="size-3.5" aria-hidden="true" />
              <span>Command Palette</span>
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
