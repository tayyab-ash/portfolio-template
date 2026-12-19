import type { ReactNode } from "react";

/**
 * A visible reminder for content that still needs real values.
 * Renders only in `npm run dev`; production builds output nothing.
 */
export function DevTodo({ children }: { children: ReactNode }) {
  if (!import.meta.env.DEV) return null;

  return (
    <span className="inline-flex items-center gap-2 border border-dashed border-amber-300/40 px-2 py-0.5 font-mono text-[0.6875rem] leading-5 text-amber-200/80">
      <span aria-hidden="true">TODO</span>
      <span>{children}</span>
    </span>
  );
}
