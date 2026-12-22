import { useId } from "react";
import { useTheme } from "../../lib/theme";

/** The invisible ::after makes the tap area 44px without a bigger box. */
const button = [
  "theme-switch relative flex size-7 cursor-pointer touch-manipulation items-center justify-center",
  "border border-line-strong bg-canvas text-muted",
  "transition-colors duration-200 hover:border-fg/40 hover:text-fg",
  "after:absolute after:-inset-2",
].join(" ");

const RAYS = [0, 45, 90, 135, 180, 225, 270, 315];

/**
 * One shape that is either a moon or a sun. The disc is the moon's body with a second circle cutting a bite out
 * of it; for the sun the disc shrinks, the bite slides away and the rays grow, all while the icon spins once.
 * The movement is in index.css under "Theme icon".
 */
function ThemeIcon({ sun }: { sun: boolean }) {
  const maskId = useId();

  return (
    <svg
      viewBox="0 0 24 24"
      width={16}
      height={16}
      aria-hidden="true"
      data-sun={sun || undefined}
      className="theme-icon"
      fill="currentColor"
    >
      <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
        <rect width="24" height="24" fill="#fff" />
        <circle className="theme-icon-bite" cx="17.5" cy="6.5" r="8" fill="#000" />
      </mask>
      <g mask={`url(#${maskId})`}>
        <circle className="theme-icon-disc" cx="12" cy="12" r="9.5" />
      </g>
      <g className="theme-icon-rays" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        {RAYS.map((angle) => (
          <path key={angle} d="M12 1.5v2.5" transform={`rotate(${angle} 12 12)`} />
        ))}
      </g>
    </svg>
  );
}

/** One button that toggles the theme. It shows the current theme's icon: a moon when dark, a sun when light. */
export function ThemeSwitch({ className = "" }: { className?: string }) {
  const [theme, setTheme] = useTheme();
  const light = theme === "light";
  const label = light ? "Switch to dark theme" : "Switch to light theme";

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={(event) => {
        // Patterns that start at the switch spread out from the button itself.
        const box = event.currentTarget.getBoundingClientRect();
        setTheme(light ? "dark" : "light", { x: box.left + box.width / 2, y: box.top + box.height / 2 });
      }}
      className={`${button} ${className}`}
    >
      <ThemeIcon sun={light} />
    </button>
  );
}
