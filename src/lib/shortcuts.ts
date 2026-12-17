import { useEffect, useRef } from "react";
import { useNavigate } from "react-router";

interface UseGlobalShortcutsOptions {
  onOpenHelp: () => void;
  onToggleTheme: () => void;
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName.toLowerCase();
  if (tag === "input" || tag === "textarea" || tag === "select") {
    return true;
  }
  return target.isContentEditable;
}

const GO_ROUTES: Record<string, string> = {
  h: "/",
  p: "/projects",
  b: "/blogs",
  u: "/uses",
};

export function useGlobalShortcuts({
  onOpenHelp,
  onToggleTheme,
}: UseGlobalShortcutsOptions): void {
  const navigate = useNavigate();
  const gPressedAtRef = useRef<number>(0);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }

      if (isEditableTarget(event.target)) {
        return;
      }

      const key = event.key.toLowerCase();
      const now = Date.now();

      if (gPressedAtRef.current && now - gPressedAtRef.current < 800) {
        const route = GO_ROUTES[key];
        gPressedAtRef.current = 0;
        if (route) {
          event.preventDefault();
          navigate(route);
        }
        return;
      }

      if (key === "g") {
        gPressedAtRef.current = now;
        return;
      }

      gPressedAtRef.current = 0;

      if (key === "t") {
        event.preventDefault();
        onToggleTheme();
        return;
      }

      if (event.key === "?") {
        event.preventDefault();
        onOpenHelp();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [navigate, onOpenHelp, onToggleTheme]);
}
