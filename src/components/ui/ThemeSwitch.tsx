import { ThemeToggle } from "grid-theme-reveal/react";
import { themeStore } from "../../lib/theme";

/** The invisible ::after makes the tap area 44px without a bigger box. */
const button = [
  "relative flex size-7 cursor-pointer touch-manipulation items-center justify-center",
  "border border-line-strong bg-canvas text-muted",
  "transition-colors duration-200 hover:border-fg/40 hover:text-fg",
  "after:absolute after:-inset-2",
].join(" ");

/** One button that toggles the theme. It shows the current theme's icon: a moon when dark, a sun when light. */
export function ThemeSwitch({ className = "" }: { className?: string }) {
  return <ThemeToggle store={themeStore} className={`${button} ${className}`} />;
}
