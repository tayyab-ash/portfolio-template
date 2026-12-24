import { createThemeStore, type RevealOptions } from "grid-theme-reveal";

/**
 * Light / dark theme, built on the grid-theme-reveal package. Dark is the default. The choice is saved in
 * localStorage and applied as <html data-theme="light">. An inline script in index.html applies it before
 * the first paint, so a light-theme visitor never sees a flash of dark.
 */

/**
 * How the page changes theme:
 * - "grid": the new theme appears box by box (see the two settings below)
 * - "fade": all colours fade smoothly into the new theme
 * With reduced motion the theme switches instantly either way.
 */
export const THEME_TRANSITION: RevealOptions["transition"] = "grid";

/**
 * Order the boxes appear in: "switch", "center", "diamond", "diagonal", "scanline", "rain", "spiral",
 * "checkerboard", "clusters", "random", or "surprise" for a different one on every switch.
 */
export const REVEAL_PATTERN: RevealOptions["pattern"] = "center";
/** How each box appears: "grow", "corner", "flip", or "surprise". */
export const REVEAL_STYLE: RevealOptions["style"] = "grow";

export const themeStore = createThemeStore({
  // Browser UI colour (address bar on phones), matching --color-canvas for each theme.
  colors: { dark: "#0b0d10", light: "#f6f7f9" },
  reveal: {
    transition: THEME_TRANSITION,
    pattern: REVEAL_PATTERN,
    style: REVEAL_STYLE,
    // The boxes line up with the background grid (--grid-major in index.css). It is centred,
    // and drifts with scroll, so its position is measured at each switch.
    tileSize: 96,
    gridOffset: () => ({
      x: window.innerWidth / 2,
      y: document.querySelector(".tech-grid")?.getBoundingClientRect().top ?? 0,
    }),
  },
});
