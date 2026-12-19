import type { ReactNode } from "react";

interface TagProps {
  children: ReactNode;
  tone?: "default" | "accent" | "faint";
}

const tones = {
  default: "border-line-strong text-muted transition-colors duration-200 hover:border-muted hover:text-fg",
  accent: "border-accent/50 text-accent",
  faint: "border-line border-dashed text-faint",
};

export function Tag({ children, tone = "default" }: TagProps) {
  return (
    <span
      className={`inline-flex items-center border px-2 py-0.5 font-mono text-[0.6875rem] leading-5 tracking-wide ${tones[tone]}`}
    >
      {children}
    </span>
  );
}
