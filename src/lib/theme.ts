import { useEffect, useState } from "react";
import { revealInTiles, type Point } from "./themeReveal";

/**
 * Light / dark theme. Dark is the default. The choice is saved in localStorage and applied
 * as <html data-theme="light">. An inline script in index.html applies it before the first
 * paint, so a light-theme visitor never sees a flash of dark.
 *
 * THEME_TRANSITION below picks how a switch looks: box by box ("grid") or a colour fade ("smooth").
 * Without View Transitions "grid" falls back to the fade; with reduced motion the theme switches instantly.
 */
export type Theme = "dark" | "light";

/**
 * How the page changes theme:
 * - "grid": the new theme appears box by box (pattern and box style are set in themeReveal.ts)
 * - "smooth": all colours fade into the new theme
 */
export type ThemeTransition = "grid" | "smooth";
export const THEME_TRANSITION: ThemeTransition = "grid";

const STORAGE_KEY = "theme";
/** Browser UI colour (address bar on phones), matching --color-canvas for each theme. */
const BROWSER_COLOR: Record<Theme, string> = { dark: "#0b0d10", light: "#f6f7f9" };

export function currentTheme(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  if (theme === "light") root.dataset.theme = "light";
  else delete root.dataset.theme;

  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", BROWSER_COLOR[theme]);
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Private mode or storage disabled: the theme still applies for this visit.
  }
  window.dispatchEvent(new Event("themechange"));
}

/** The "smooth" transition, also the fallback without View Transitions: every colour fades over 0.3 s. */
function fadeToTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.add("theme-transition");
  window.setTimeout(() => root.classList.remove("theme-transition"), 350);
  applyTheme(theme);
}

/** Switches theme with the box-by-box reveal when the browser supports it. */
export function switchTheme(theme: Theme, origin?: Point, transition: ThemeTransition = THEME_TRANSITION) {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) return applyTheme(theme);
  if (transition === "smooth" || !("startViewTransition" in document)) return fadeToTheme(theme);
  revealInTiles(() => applyTheme(theme), origin ?? { x: window.innerWidth / 2, y: 0 });
}

/** The active theme and a function to switch it. Every caller stays in sync. */
export function useTheme(): [Theme, (theme: Theme, origin?: Point) => void] {
  const [theme, setThemeState] = useState<Theme>(currentTheme);

  useEffect(() => {
    const sync = () => setThemeState(currentTheme());
    window.addEventListener("themechange", sync);
    return () => window.removeEventListener("themechange", sync);
  }, []);

  return [theme, switchTheme];
}
