import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Kbd, KbdGroup } from "@/components/ui/kbd";
import { modKey } from "@/lib/platform";

interface ShortcutsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const SHORTCUTS: { label: string; keys: string[] }[] = [
  { label: "Open command palette", keys: [modKey, "K"] },
  { label: "Toggle light / dark theme", keys: ["T"] },
  { label: "Show keyboard shortcuts", keys: ["?"] },
  { label: "Go to Home", keys: ["G", "H"] },
  { label: "Go to Projects", keys: ["G", "P"] },
  { label: "Go to Blogs", keys: ["G", "B"] },
  { label: "Go to Uses", keys: ["G", "U"] },
];

export function ShortcutsDialog({ open, onOpenChange }: ShortcutsDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Keyboard Shortcuts</DialogTitle>
          <DialogDescription>
            Quick navigation and utility bindings across the site.
          </DialogDescription>
        </DialogHeader>
        <div className="mt-2 divide-y divide-border/60">
          {SHORTCUTS.map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between py-2.5 text-sm"
            >
              <span className="text-muted-foreground">{item.label}</span>
              <KbdGroup>
                {item.keys.map((key) => (
                  <Kbd key={key} className="font-mono text-[11px]">
                    {key}
                  </Kbd>
                ))}
              </KbdGroup>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
