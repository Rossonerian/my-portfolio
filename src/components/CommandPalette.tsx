import { useMemo, useState } from "react";
import { useNavigate } from "react-router";
import { useTheme } from "next-themes";
import {
  ArrowUpRight,
  Copy,
  FileText,
  FolderGit2,
  Home,
  Laptop,
  Mail,
  Moon,
  PenLine,
  Sun,
} from "lucide-react";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";
import { publishedBlogs } from "@/data/blogs";
import { profile } from "@/data/profile";
import { publicProjects } from "@/data/projects";
import { isFilled } from "@/lib/placeholders";

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const navigate = useNavigate();
  const { resolvedTheme, setTheme } = useTheme();
  const [statusMessage, setStatusMessage] = useState("");
  const isDark = resolvedTheme === "dark";

  const hasEmail = isFilled(profile.email);
  const hasResume = isFilled(profile.resumeUrl);

  const navItems = useMemo(
    () => [
      { label: "Home", path: "/", shortcut: "G H", icon: Home },
      { label: "Work", path: "/projects", shortcut: "G P", icon: FolderGit2 },
      { label: "Experience & Achievements", path: "/highlights", icon: ArrowUpRight },
      { label: "Writing", path: "/blogs", shortcut: "G B", icon: PenLine },
      { label: "Uses & Setup", path: "/uses", shortcut: "G U", icon: Laptop },
      { label: "Contact", path: "/contact", icon: Mail },
    ],
    [],
  );

  const runAndClose = (fn: () => void) => {
    onOpenChange(false);
    fn();
  };

  return (
    <CommandDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Command Palette"
      description="Navigate routes, work, writing, and quick actions."
    >
      <Command>
        <CommandInput placeholder="Type a command or search..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>

          <CommandGroup heading="Navigation">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <CommandItem
                  key={item.path}
                  value={`nav ${item.label} ${item.path}`}
                  onSelect={() => runAndClose(() => navigate(item.path))}
                >
                  <Icon className="size-4 text-muted-foreground" aria-hidden="true" />
                  <span>{item.label}</span>
                  {item.shortcut && (
                    <CommandShortcut>{item.shortcut}</CommandShortcut>
                  )}
                </CommandItem>
              );
            })}
          </CommandGroup>

          <CommandSeparator />

          <CommandGroup heading="Work">
            {publicProjects.map((project) => (
              <CommandItem
                key={project.slug}
                value={`project ${project.title} ${project.tagline} ${project.stack.join(" ")}`}
                onSelect={() =>
                  runAndClose(() => navigate(`/projects/${project.slug}`))
                }
              >
                <FolderGit2 className="size-4 text-muted-foreground" aria-hidden="true" />
                <span className="truncate">{project.title}</span>
              </CommandItem>
            ))}
          </CommandGroup>

          {publishedBlogs.length > 0 && (
            <>
              <CommandSeparator />
              <CommandGroup heading="Writing">
                {publishedBlogs.map((post) => (
                  <CommandItem
                    key={post.slug}
                    value={`blog ${post.title} ${post.tags.join(" ")}`}
                    onSelect={() =>
                      runAndClose(() => navigate(`/blogs/${post.slug}`))
                    }
                  >
                    <PenLine className="size-4 text-muted-foreground" aria-hidden="true" />
                    <span className="truncate">{post.title}</span>
                  </CommandItem>
                ))}
              </CommandGroup>
            </>
          )}

          <CommandSeparator />

          <CommandGroup heading="Actions">
            {hasEmail && profile.email && (
              <CommandItem
                value="copy email"
                onSelect={() =>
                  runAndClose(() => {
                    void navigator.clipboard
                      ?.writeText(profile.email!)
                      .then(() => {
                        setStatusMessage(`Copied ${profile.email} to clipboard.`);
                      })
                      .catch(() => {
                        setStatusMessage(`Copy failed. Email: ${profile.email}`);
                      });
                  })
                }
              >
                <Copy className="size-4 text-muted-foreground" aria-hidden="true" />
                <span>Copy email ({profile.email})</span>
              </CommandItem>
            )}
            <CommandItem
              value="toggle theme dark light"
              onSelect={() =>
                runAndClose(() => setTheme(isDark ? "light" : "dark"))
              }
            >
              {isDark ? (
                <Sun className="size-4 text-muted-foreground" aria-hidden="true" />
              ) : (
                <Moon className="size-4 text-muted-foreground" aria-hidden="true" />
              )}
              <span>Switch to {isDark ? "light" : "dark"} mode</span>
              <CommandShortcut>T</CommandShortcut>
            </CommandItem>
            <CommandItem
              value="open github profile"
              onSelect={() =>
                runAndClose(() => {
                  window.open(
                    profile.githubUrl,
                    "_blank",
                    "noopener,noreferrer",
                  );
                })
              }
            >
              <ArrowUpRight className="size-4 text-muted-foreground" aria-hidden="true" />
              <span>Open GitHub (@{profile.githubHandle})</span>
            </CommandItem>
            {hasResume && profile.resumeUrl && (
              <CommandItem
                value="open resume pdf"
                onSelect={() =>
                  runAndClose(() => {
                    window.open(
                      profile.resumeUrl!,
                      "_blank",
                      "noopener,noreferrer",
                    );
                  })
                }
              >
                <FileText className="size-4 text-muted-foreground" aria-hidden="true" />
                <span>Open Resume</span>
              </CommandItem>
            )}
          </CommandGroup>
        </CommandList>
      </Command>
      <span className="sr-only" aria-live="polite">
        {statusMessage}
      </span>
    </CommandDialog>
  );
}
