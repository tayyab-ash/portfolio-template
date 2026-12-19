import type { ReactNode } from "react";
import { Crosshair } from "./Crosshair";

interface SectionProps {
  id?: string;
  children: ReactNode;
  className?: string;
  /** Accessible name when the section has no visible heading with an id. */
  labelledBy?: string;
  /** Draw the top divider with registration marks on the frame rails. */
  divider?: boolean;
}

export function Section({ id, children, className = "", labelledBy, divider = true }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`relative ${divider ? "border-t border-line" : ""} ${className}`}
    >
      {divider && (
        <>
          <Crosshair className="top-0 left-0 hidden xl:block" />
          <Crosshair className="top-0 left-full hidden xl:block" />
        </>
      )}
      <div className="px-5 sm:px-8 lg:px-12">{children}</div>
    </section>
  );
}

interface SectionHeaderProps {
  index: string;
  label: string;
  title: ReactNode;
  titleId: string;
  aside?: ReactNode;
  /** Use "h1" at the top of a page. */
  as?: "h1" | "h2";
  children?: ReactNode;
}

export function SectionHeader({
  index,
  label,
  title,
  titleId,
  aside,
  as: Heading = "h2",
  children,
}: SectionHeaderProps) {
  return (
    <header className="mb-12 md:mb-16">
      <div className="label-mono flex items-center justify-between gap-4 border-b border-dashed border-line pb-3 text-faint">
        <p>
          <span className="text-accent">§{index}</span>
          <span className="mx-2 text-line-strong">/</span>
          <span className="text-muted">{label}</span>
        </p>
        {aside && <div className="hidden sm:block">{aside}</div>}
      </div>
      <Heading
        id={titleId}
        className={`mt-8 max-w-3xl ${Heading === "h1" ? "display text-[2.75rem] sm:text-6xl lg:text-7xl" : "heading text-3xl sm:text-4xl lg:text-[2.75rem]"}`}
      >
        {title}
      </Heading>
      {children && <div className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{children}</div>}
    </header>
  );
}
