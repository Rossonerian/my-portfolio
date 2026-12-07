import type { AnchorHTMLAttributes } from "react";

export type ExternalLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
};

export function ExternalLink({
  href,
  rel = "noopener noreferrer",
  target = "_blank",
  children,
  ...rest
}: ExternalLinkProps) {
  return (
    <a href={href} target={target} rel={rel} {...rest}>
      {children}
    </a>
  );
}
