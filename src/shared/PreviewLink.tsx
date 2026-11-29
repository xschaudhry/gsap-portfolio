import type { AnchorHTMLAttributes, ReactNode } from "react";

type PreviewLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  to: string;
  children: ReactNode;
};

export function Link({ to, children, ...props }: PreviewLinkProps) {
  return <a href={to} {...props}>{children}</a>;
}
