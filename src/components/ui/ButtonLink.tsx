import type { ReactNode } from "react";
import { Link } from "react-router";
import { ExternalLink } from "./ExternalLink";

type Variant = "primary" | "secondary";

const base =
  "group inline-flex min-h-11 items-center justify-center gap-3 px-5 font-mono text-[0.8125rem] tracking-wide transition-[color,background-color,border-color,transform] duration-200 active:scale-[0.98]";

const variants: Record<Variant, string> = {
  primary: "bg-fg text-canvas hover:bg-accent",
  secondary: "border border-line-strong text-fg hover:border-fg",
};

interface CommonProps {
  variant?: Variant;
  children: ReactNode;
  icon?: ReactNode;
  className?: string;
}

type ButtonLinkProps = CommonProps & ({ to: string; href?: never } | { href: string; to?: never });

export function ButtonLink({ variant = "primary", children, icon, className = "", ...target }: ButtonLinkProps) {
  const classes = `${base} ${variants[variant]} ${className}`;
  const content = (
    <>
      <span>{children}</span>
      {icon && (
        <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">
          {icon}
        </span>
      )}
    </>
  );

  if (target.to !== undefined) {
    return (
      <Link to={target.to} className={classes}>
        {content}
      </Link>
    );
  }

  if (target.href.startsWith("mailto:")) {
    return (
      <a href={target.href} className={classes}>
        {content}
      </a>
    );
  }

  return (
    <ExternalLink href={target.href} className={classes}>
      {content}
    </ExternalLink>
  );
}
