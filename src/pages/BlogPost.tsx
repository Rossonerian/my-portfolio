import {
  Children,
  isValidElement,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Link, useParams } from "react-router";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowLeft, Check, Copy } from "lucide-react";
import GradualBlur from "@/components/bits/GradualBlur";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { ScrollProgress } from "@/components/ScrollProgress";
import { slugifyHeading, TableOfContents } from "@/components/TableOfContents";
import { Badge } from "@/components/ui/badge";
import { blogs, getBlogMarkdown } from "@/data/blogs";
import { profile } from "@/data/profile";
import { useDocumentTitle } from "@/lib/document-title";
import { useIsTouch, useReducedMotion } from "@/lib/motion";
import { computeReadingTime } from "@/lib/reading-time";
import NotFound from "./NotFound";

function formatBlogDate(dateString: string): string {
  const date = new Date(`${dateString}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

function getNodeText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(getNodeText).join("");
  }
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return getNodeText(node.props.children);
  }
  return "";
}

function CodeBlock({
  language,
  code,
}: {
  language: string;
  code: string;
}) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // Clipboard unsupported
    }
    setCopied(true);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="my-6 overflow-hidden rounded-lg border border-border bg-surface">
      <div className="flex items-center justify-between border-b border-border/70 bg-surface-subtle/60 px-3.5 py-2">
        <span className="font-mono text-[11px] text-muted-foreground">
          {language || "text"}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy code block"
          className="inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground transition-colors duration-150 hover:text-foreground cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="size-3 text-accent-status" aria-hidden="true" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="size-3" aria-hidden="true" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-xs sm:text-[13px] leading-relaxed text-foreground">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = blogs.find((b) => b.slug === slug);
  const markdown = post ? getBlogMarkdown(post.slug) : "";

  const isTouch = useIsTouch();
  const reducedMotion = useReducedMotion();

  useDocumentTitle(
    post ? `${post.title} — ${profile.name}` : `Post Not Found — ${profile.name}`,
    post?.excerpt,
  );

  if (!post) {
    return <NotFound />;
  }

  const readTime = computeReadingTime(markdown);
  const headingCounts = new Map<string, number>();

  const makeHeadingId = (children: ReactNode): string => {
    const base = slugifyHeading(getNodeText(children));
    const seen = headingCounts.get(base) ?? 0;
    headingCounts.set(base, seen + 1);
    return seen === 0 ? base : `${base}-${seen}`;
  };

  return (
    <>
      <ScrollProgress />
      <Container>
        <Section className="space-y-8 pb-20">
          <div className="space-y-5">
            <Link
              to="/blogs"
              className="group inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors duration-150 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
            >
              <ArrowLeft
                className="size-3.5 transition-transform duration-150 group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              <span>All Writing</span>
            </Link>

            <header className="space-y-3 border-b border-border pb-6">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs tabular-nums text-muted-foreground">
                <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
                <span aria-hidden="true">·</span>
                <span>{readTime} min read</span>
                {post.draft && (
                  <Badge
                    variant="outline"
                    className="h-4 px-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground"
                  >
                    Draft
                  </Badge>
                )}
              </div>

              <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
                {post.title}
              </h1>

              {post.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-border/70 bg-surface-subtle/60 px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </header>
          </div>

          <TableOfContents markdown={markdown} />

          <article className="space-y-5 text-sm sm:text-[15px] leading-relaxed text-muted-foreground">
            <Markdown
              remarkPlugins={[remarkGfm]}
              components={{
                h1: ({ children }) => (
                  <h2 className="mt-10 mb-3 text-xl font-semibold tracking-tight text-foreground">
                    {children}
                  </h2>
                ),
                h2: ({ children }) => {
                  const id = makeHeadingId(children);
                  return (
                    <h2
                      id={id}
                      className="group scroll-mt-20 mt-10 mb-3 text-lg sm:text-xl font-semibold tracking-tight text-foreground"
                    >
                      <a
                        href={`#${id}`}
                        className="inline-flex items-baseline gap-2 hover:underline focus-visible:outline-none focus-visible:underline"
                      >
                        <span>{children}</span>
                        <span
                          aria-hidden="true"
                          className="font-mono text-sm text-muted-foreground opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                        >
                          #
                        </span>
                      </a>
                    </h2>
                  );
                },
                h3: ({ children }) => {
                  const id = makeHeadingId(children);
                  return (
                    <h3
                      id={id}
                      className="group scroll-mt-20 mt-7 mb-2 text-base font-medium tracking-tight text-foreground"
                    >
                      <a
                        href={`#${id}`}
                        className="inline-flex items-baseline gap-1.5 hover:underline focus-visible:outline-none focus-visible:underline"
                      >
                        <span>{children}</span>
                        <span
                          aria-hidden="true"
                          className="font-mono text-xs text-muted-foreground opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                        >
                          #
                        </span>
                      </a>
                    </h3>
                  );
                },
                p: ({ children }) => <p className="leading-relaxed">{children}</p>,
                ul: ({ children }) => (
                  <ul className="my-4 list-disc space-y-1.5 pl-5">{children}</ul>
                ),
                ol: ({ children }) => (
                  <ol className="my-4 list-decimal space-y-1.5 pl-5">
                    {children}
                  </ol>
                ),
                li: ({ children }) => <li className="leading-relaxed">{children}</li>,
                blockquote: ({ children }) => (
                  <blockquote className="my-5 border-l-2 border-border pl-4 italic text-foreground/85">
                    {children}
                  </blockquote>
                ),
                hr: () => <hr className="my-8 border-border" />,
                a: ({ href, children }) => {
                  const isExternal =
                    typeof href === "string" && /^https?:\/\//.test(href);
                  return (
                    <a
                      href={href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className="font-medium text-foreground underline decoration-border underline-offset-4 transition-colors duration-150 hover:decoration-foreground"
                    >
                      {children}
                    </a>
                  );
                },
                code: ({ className, children, ...props }) => {
                  const match = /language-([\w-]+)/.exec(className ?? "");
                  const isBlock = Boolean(match) || String(children).includes("\n");
                  if (isBlock) {
                    return (
                      <code className={className} {...props}>
                        {children}
                      </code>
                    );
                  }
                  return (
                    <code
                      className="rounded border border-border/60 bg-surface-subtle px-1.5 py-0.5 font-mono text-[0.85em] text-foreground"
                      {...props}
                    >
                      {children}
                    </code>
                  );
                },
                pre: ({ children }) => {
                  const childArray = Children.toArray(children);
                  const first = childArray[0];
                  let language = "";
                  let codeText: string;
                  if (
                    isValidElement<{ className?: string; children?: ReactNode }>(
                      first,
                    )
                  ) {
                    const match = /language-([\w-]+)/.exec(
                      first.props.className ?? "",
                    );
                    language = match?.[1] ?? "";
                    codeText = getNodeText(first.props.children).replace(/\n$/, "");
                  } else {
                    codeText = getNodeText(children).replace(/\n$/, "");
                  }
                  return <CodeBlock language={language} code={codeText} />;
                },
              }}
            >
              {markdown}
            </Markdown>
          </article>
        </Section>
      </Container>

      {!isTouch && !reducedMotion && (
        <GradualBlur
          target="page"
          position="bottom"
          autoHide
          height="3.5rem"
          strength={1.2}
          opacity={0.75}
          zIndex={30}
        />
      )}
    </>
  );
}
