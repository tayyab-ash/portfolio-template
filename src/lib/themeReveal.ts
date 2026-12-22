/**
 * The box-by-box theme reveal: the new theme is clipped to a set of background-grid boxes,
 * redrawn each frame as a clip-path on ::view-transition-new(root).
 *
 * It has to be a clip-path, not an SVG mask image: Safari (every iPhone browser) loads images
 * in the background, so a new mask each frame is briefly empty and the old theme flashes through.
 *
 * Two independent choices shape it:
 * - a pattern: when each box appears
 * - a style: how each box appears
 * Either can be "surprise", which picks a different one on every switch.
 */

/** Order the boxes appear in. */
export type RevealPattern =
  | "switch" // a round wave from the theme switch
  | "center" // a round wave from the middle of the screen
  | "diamond" // a diamond-shaped wave from the switch, measured in grid steps
  | "diagonal" // a sweep from the top-left corner to the bottom-right
  | "scanline" // row by row from the top, left to right, like a printer
  | "rain" // each column fills top to bottom, starting at random moments
  | "spiral" // a square spiral winding out from the centre
  | "checkerboard" // every other box first, then the gaps
  | "clusters" // patches that spread from a few random points
  | "random"; // boxes pop in anywhere

/** How a single box appears. */
export type RevealStyle =
  | "grow" // grows from its centre
  | "corner" // grows from its top-left corner
  | "flip"; // widens from a thin line, like a card turning over

/** The pattern used when the visitor switches theme. */
export const REVEAL_PATTERN: RevealPattern | "surprise" = "center";
/** The style used when the visitor switches theme. */
export const REVEAL_STYLE: RevealStyle | "surprise" = "grow";

export const PATTERNS: RevealPattern[] = [
  "switch",
  "center",
  "diamond",
  "diagonal",
  "scanline",
  "rain",
  "spiral",
  "checkerboard",
  "clusters",
  "random",
];
export const STYLES: RevealStyle[] = ["grow", "corner", "flip"];

/** Size of a major background-grid box (--grid-major in index.css). */
export const TILE = 96;
/** Time for one box to finish appearing. */
const TILE_MS = 260;
/** Time from the first box starting to the last box finishing. index.css holds the transition 50 ms longer. */
const TOTAL_MS = 750;

export interface Point {
  x: number;
  y: number;
}

interface Tile {
  x: number;
  y: number;
  col: number;
  row: number;
  /** When it starts appearing, from 0 (first) to 1 (last). */
  order: number;
  /** Per-box randomness, used by the glitch style. */
  seed: number;
}

const easeOutCubic = (t: number) => 1 - (1 - t) ** 3;

/** Picks from `options`, avoiding the previous pick so "surprise" always looks different. */
const lastPick = new Map<string, string>();
function pick<T extends string>(key: string, options: readonly T[]): T {
  const choices = options.filter((option) => option !== lastPick.get(key));
  const choice = choices[Math.floor(Math.random() * choices.length)];
  lastPick.set(key, choice);
  return choice;
}

export function resolvePattern(pattern: RevealPattern | "surprise"): RevealPattern {
  return pattern === "surprise" ? pick("pattern", PATTERNS) : pattern;
}

export function resolveStyle(style: RevealStyle | "surprise"): RevealStyle {
  return style === "surprise" ? pick("style", STYLES) : style;
}

/** Start times (0 to 1) for each box, for a pattern. */
export function orderTiles(
  pattern: RevealPattern,
  tiles: Omit<Tile, "order">[],
  origin: Point,
  viewport: { width: number; height: number },
): Tile[] {
  const cols = Math.max(...tiles.map((t) => t.col)) + 1;
  const rows = Math.max(...tiles.map((t) => t.row)) + 1;
  const center = { x: viewport.width / 2, y: viewport.height / 2 };
  const centerOf = (t: { x: number; y: number }) => ({ x: t.x + TILE / 2, y: t.y + TILE / 2 });
  const tileAt = (p: Point) => ({
    col: tiles.reduce((best, t) => (Math.abs(centerOf(t).x - p.x) < Math.abs(centerOf(best).x - p.x) ? t : best)).col,
    row: tiles.reduce((best, t) => (Math.abs(centerOf(t).y - p.y) < Math.abs(centerOf(best).y - p.y) ? t : best)).row,
  });

  // Each pattern gives a raw value per box; they are scaled to 0–1 at the end.
  let raw: (t: Omit<Tile, "order">) => number;
  switch (pattern) {
    case "switch":
    case "center": {
      const from = pattern === "center" ? center : origin;
      raw = (t) => Math.hypot(centerOf(t).x - from.x, centerOf(t).y - from.y);
      break;
    }
    case "diamond": {
      const from = tileAt(origin);
      raw = (t) => Math.abs(t.col - from.col) + Math.abs(t.row - from.row);
      break;
    }
    case "diagonal":
      raw = (t) => t.col + t.row;
      break;
    case "scanline":
      raw = (t) => t.row * cols + t.col;
      break;
    case "rain": {
      const columnStart = Array.from({ length: cols }, () => Math.random() * rows);
      raw = (t) => columnStart[t.col] + t.row;
      break;
    }
    case "spiral": {
      const from = tileAt(center);
      raw = (t) => {
        const dc = t.col - from.col;
        const dr = t.row - from.row;
        const ring = Math.max(Math.abs(dc), Math.abs(dr));
        const turn = (Math.atan2(dr, dc) + Math.PI) / (2 * Math.PI);
        return ring + turn;
      };
      break;
    }
    case "checkerboard":
      raw = (t) => ((t.col + t.row) % 2) * 2 + Math.random() * 0.8;
      break;
    case "clusters": {
      const seeds = Array.from({ length: Math.max(4, Math.round((cols * rows) / 30)) }, () => ({
        col: Math.random() * cols,
        row: Math.random() * rows,
        start: Math.random() * 4,
      }));
      raw = (t) => Math.min(...seeds.map((s) => s.start + Math.hypot(t.col - s.col, t.row - s.row)));
      break;
    }
    case "random":
      raw = () => Math.random();
      break;
  }

  const values = tiles.map((t) => raw(t));
  const min = Math.min(...values);
  const range = Math.max(...values) - min || 1;
  return tiles.map((t, i) => ({ ...t, order: (values[i] - min) / range }));
}

/** The rectangle (x, y, width, height) a box covers at `progress` (0–1), or null when hidden. */
export function boxShape(style: RevealStyle, tile: Tile, progress: number): [number, number, number, number] | null {
  if (progress <= 0) return null;
  // Slightly oversized when done, so neighbouring boxes leave no hairline gaps.
  if (progress >= 1) return [tile.x - 0.5, tile.y - 0.5, TILE + 1, TILE + 1];
  const eased = easeOutCubic(progress);

  switch (style) {
    case "grow": {
      const size = TILE * eased;
      return [tile.x + (TILE - size) / 2, tile.y + (TILE - size) / 2, size, size];
    }
    case "corner": {
      const size = TILE * eased;
      return [tile.x, tile.y, size, size];
    }
    case "flip": {
      const width = TILE * eased;
      return [tile.x + (TILE - width) / 2, tile.y, width, TILE];
    }
  }
}

/** The boxes of the background grid that are on screen, lined up with the grid lines. */
function visibleTiles(): { tiles: Omit<Tile, "order">[]; width: number; height: number } {
  const width = window.innerWidth;
  // On phones the snapshot can be taller than the viewport, as it includes the area behind the address bar.
  const snapshot = parseFloat(getComputedStyle(document.documentElement, "::view-transition-new(root)").height);
  const height = Math.max(window.innerHeight, snapshot || 0);
  // Vertical lines sit at the page's centre ± whole boxes; horizontal lines move with the grid's parallax.
  const offsetX = (((width / 2) % TILE) + TILE) % TILE;
  const gridTop = document.querySelector(".tech-grid")?.getBoundingClientRect().top ?? 0;
  const offsetY = ((gridTop % TILE) + TILE) % TILE;

  const tiles: Omit<Tile, "order">[] = [];
  let col = 0;
  for (let x = offsetX - TILE; x < width; x += TILE, col++) {
    let row = 0;
    for (let y = offsetY - TILE; y < height; y += TILE, row++) {
      tiles.push({ x, y, col, row, seed: Math.random() });
    }
  }
  return { tiles, width, height };
}

/**
 * Runs `change` inside a view transition and reveals its result box by box.
 * index.css (:root.theme-tiles) turns off the default cross-fade while this runs.
 */
export function revealInTiles(
  change: () => void,
  origin: Point,
  pattern: RevealPattern | "surprise" = REVEAL_PATTERN,
  style: RevealStyle | "surprise" = REVEAL_STYLE,
) {
  const boxStyle = resolveStyle(style);
  const root = document.documentElement;

  // The new theme is shown only inside this clip. It starts fully clipped, so nothing changes until the boxes appear.
  const clip = document.createElement("style");
  const setClip = (shape: string) => {
    clip.textContent = `::view-transition-new(root){clip-path:${shape}}`;
  };
  setClip("inset(100%)");
  document.head.appendChild(clip);
  root.classList.add("theme-tiles");

  const transition = document.startViewTransition(change);

  transition.ready
    .then(() => {
      const { tiles: grid, width, height } = visibleTiles();
      const tiles = orderTiles(resolvePattern(pattern), grid, origin, { width, height });
      const start = performance.now();
      const spread = TOTAL_MS - TILE_MS;
      const frame = (now: number) => {
        const elapsed = now - start;
        if (elapsed >= TOTAL_MS) return setClip("none");
        let path = "";
        for (const tile of tiles) {
          const progress = Math.min(1, Math.max(0, (elapsed - tile.order * spread) / TILE_MS));
          const shape = boxShape(boxStyle, tile, progress);
          if (!shape) continue;
          const [x, y, w, h] = shape.map((n) => n.toFixed(1));
          path += `M${x} ${y}h${w}v${h}h-${w}z`;
        }
        if (path) setClip(`path("${path}")`);
        requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    })
    .catch(() => {
      // The browser skipped the transition (for example, the tab was hidden). The change is already applied.
    });

  transition.finished.finally(() => {
    clip.remove();
    root.classList.remove("theme-tiles");
  });
}
